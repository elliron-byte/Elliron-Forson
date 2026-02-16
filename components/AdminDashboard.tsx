
import React, { useRef } from 'react';
import { ShowroomItem } from '../types';

interface AdminDashboardProps {
  items: ShowroomItem[];
  onUpload: (file: File) => void;
  onDelete: (id: string) => void;
  isUploading: boolean;
  hasSearch: boolean;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ items, onUpload, onDelete, isUploading, hasSearch }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="mono text-3xl font-black text-white uppercase tracking-tighter mb-2">Inventory Control</h2>
          <p className="text-zinc-500 text-xs mono uppercase tracking-widest">Administrator Terminal // Archive Management</p>
        </div>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className={`px-8 py-4 bg-yellow-400 text-black rounded font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-yellow-400/10 hover:bg-yellow-300 transition-all flex items-center gap-3 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isUploading ? (
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
          {isUploading ? 'Processing Ingest...' : 'Add New Record'}
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf" className="hidden" />
      </div>

      <div className="bg-black/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left mono text-[11px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-8 py-5 text-zinc-400 uppercase tracking-[0.2em] font-bold">Entry Title</th>
                <th className="px-8 py-5 text-zinc-400 uppercase tracking-[0.2em] font-bold hidden sm:table-cell">Modality</th>
                <th className="px-8 py-5 text-zinc-400 uppercase tracking-[0.2em] font-bold hidden md:table-cell">Segment Size</th>
                <th className="px-8 py-5 text-zinc-400 uppercase tracking-[0.2em] font-bold">Terminal Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-zinc-600 italic uppercase tracking-widest">
                    {hasSearch ? 'No matching records found in data stream.' : 'Current repository is dormant. Awaiting digital ingest.'}
                  </td>
                </tr>
              ) : (
                items.map(item => (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="text-white font-bold group-hover:text-yellow-400 transition-colors uppercase tracking-tight">{item.curatorTitle}</div>
                      <div className="text-[9px] text-zinc-600 mt-1">{item.name}</div>
                    </td>
                    <td className="px-8 py-6 hidden sm:table-cell">
                      <span className="px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700 text-zinc-400 uppercase text-[9px] tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 hidden md:table-cell text-zinc-500">
                      {(item.size / (1024 * 1024)).toFixed(2)} MB
                    </td>
                    <td className="px-8 py-6">
                      <button 
                        onClick={() => onDelete(item.id)}
                        className="p-3 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
