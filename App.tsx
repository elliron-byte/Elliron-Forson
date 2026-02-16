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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('path') === 'admin') {
      setIsAdmin(true);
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
    const query = searchQuery.toLowerCase().trim();
    if (!query) return items;
    return items.filter(item => 
      item.curatorTitle.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.curatorNote.toLowerCase().includes(query)
    );
  }, [items, searchQuery]);

  return (
    <div className="flex-grow flex flex-col w-full">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full bg-black/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5 shrink-0">
            <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center overflow-hidden shadow-[0_0_25px_rgba(251,191,36,0.4)]">
              <img src="https://iili.io/qdBXNmF.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <h1 className="display text-base md:text-lg font-bold tracking-widest leading-none text-white">
                CAPE COAST <span className="text-yellow-400">TECHNICAL</span>
              </h1>
              <p className="mono text-[10px] text-zinc-400 tracking-[0.4em] mt-2 font-bold opacity-70">
                {isAdmin ? 'ADMINISTRATIVE CONSOLE' : 'DIGITAL ARCHIVE'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-8 flex-grow justify-end max-w-4xl">
            {/* High Visibility Search */}
            <div className="relative group w-full max-w-[200px] sm:max-w-md">
              <input
                type="text"
                placeholder="SEARCH ARCHIVE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/[0.05] border border-white/20 rounded-xl py-3.5 pl-12 pr-4 text-[11px] mono font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400/30 focus:border-yellow-400/50 transition-all placeholder:text-zinc-600 tracking-widest"
              />
              <div className="absolute left-4 top-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <span className="display text-yellow-400 font-bold text-xl md:text-2xl tracking-widest shrink-0 vibrant-text drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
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

      {/* High Contrast Footer */}
      <footer className="bg-black/70 backdrop-blur-md border-t border-white/10 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <span className="display text-xs font-bold text-white">CAPE COAST TECHNICAL INSTITUTE</span>
            <span className="mono text-[10px] text-zinc-500 tracking-[0.4em] font-bold">MECHANICAL ENGINEERING DIVISION</span>
          </div>
          
          <div className="flex flex-col items-center">
            <p className="text-zinc-100 text-[11px] mono tracking-[0.2em] font-black border-2 border-yellow-400/20 px-8 py-3 rounded-full bg-white/[0.02] shadow-inner">
              &copy; ELLIRON'S INVENTORY
            </p>
          </div>

          <div className="flex gap-8 text-[10px] mono text-zinc-400 font-bold">
            <a href="#" className="hover:text-yellow-400 transition-all hover:tracking-[0.4em]">PROTOCOL</a>
            <a href="#" className="hover:text-yellow-400 transition-all hover:tracking-[0.4em]">SAFETY</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;