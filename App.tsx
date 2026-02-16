
import React, { useState, useEffect, useMemo } from 'react';
import { ShowroomItem } from './types';
import AdminDashboard from './components/AdminDashboard';
import UserShowroom from './components/UserShowroom';
import { getAllPdfs, deletePdf, savePdf } from './services/storageService';
import { getCuratorMetadata } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<ShowroomItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for admin path in URL: ?path=admin
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('path') === 'admin') {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const storedItems = await getAllPdfs();
      setItems(storedItems.sort((a, b) => b.timestamp - a.timestamp));
    } catch (err) {
      console.error("Failed to load repository", err);
    }
  };

  const handleFileUpload = async (file: File) => {
    if (file.type !== 'application/pdf') {
      alert("Please upload a PDF document.");
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string;
        const metadata = await getCuratorMetadata(file.name);

        const newItem: ShowroomItem = {
          id: crypto.randomUUID(),
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl: dataUrl,
          curatorTitle: metadata.title,
          curatorNote: metadata.note,
          category: metadata.category,
          timestamp: Date.now(),
        };

        await savePdf(newItem);
        setItems(prev => [newItem, ...prev]);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Upload failed", error);
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Permanently remove this document from the archive?")) {
      await deletePdf(id);
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const query = searchQuery.toLowerCase();
    return items.filter(item => 
      item.curatorTitle.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.curatorNote.toLowerCase().includes(query)
    );
  }, [items, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-white selection:bg-yellow-400 selection:text-black">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full bg-black/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(251,191,36,0.3)]">
              <img src="https://iili.io/qdBXNmF.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <h1 className="mono text-lg font-bold tracking-tighter uppercase leading-none">
                Cape Coast <span className="text-yellow-400">Technical Institute</span>
              </h1>
              <p className="mono text-[9px] text-zinc-500 tracking-[0.3em] uppercase mt-1">
                {isAdmin ? 'Management Interface' : 'Digital Archive'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6 flex-grow justify-end max-w-3xl">
            {/* Search Button/Input Interface - Located before MECH 2A */}
            <div className="relative group w-full max-w-[200px] sm:max-w-xs transition-all duration-300">
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-[11px] mono focus:outline-none focus:ring-1 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all placeholder:text-zinc-600 uppercase"
              />
              <button 
                className="absolute left-3 top-2.5 text-zinc-500 group-focus-within:text-yellow-400 transition-colors"
                aria-label="Search"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* MECH 2A Branding at the end */}
            <span className="mono text-yellow-400 font-bold text-lg md:text-xl tracking-widest uppercase shrink-0 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]">
              MECH 2A
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {isAdmin ? (
          <AdminDashboard 
            items={filteredItems} 
            onUpload={handleFileUpload} 
            onDelete={handleDelete} 
            isUploading={isUploading} 
            hasSearch={searchQuery !== ''}
          />
        ) : (
          <UserShowroom 
            items={filteredItems} 
            hasSearch={searchQuery !== ''}
            totalItems={items.length}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-sm border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left opacity-70 hover:opacity-100 transition-opacity">
          <div className="flex flex-col gap-1">
            <span className="mono text-xs font-bold tracking-tight text-white uppercase">Cape Coast Technical Institute</span>
            <span className="mono text-[9px] text-zinc-500 uppercase tracking-widest">Mechanical Engineering Dept</span>
          </div>
          
          <div className="flex flex-col items-center">
            <p className="text-zinc-300 text-[10px] mono uppercase tracking-widest font-bold border border-white/10 px-6 py-2 rounded-full">
              &copy; ELLIRON'S INVENTORY
            </p>
          </div>

          <div className="flex gap-6 text-[9px] mono text-zinc-500 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-yellow-400 transition-colors">Protocol</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Safety</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
