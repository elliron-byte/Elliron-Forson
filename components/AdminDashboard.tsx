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
    <div className="max-w-6xl mx-auto px-4 py-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h2 className="display text-3xl md:text-4xl font-black text-white mb-3">INVENTORY CONTROL</h2>
          <p className="text-zinc-500 text-xs mono tracking-[0.3em] font-bold opacity-80 uppercase">Administrator Terminal // Secure Archive Access</p>
        </div>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className={`px-10 py-5 bg-yellow-400 text-black rounded-xl font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl shadow-yellow-400/20 hover:bg-yellow-300 transition-all flex items-center gap-4 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isUploading ? (
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          )}
          {isUploading ? 'SYNCHRONIZING...' : 'UPLOAD NEW RECORD'}
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf" className="hidden" />
      </div>

      <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left mono text-[12px] font-bold">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="px-10 py-7 text-zinc-400 font-black tracking-widest uppercase">Document Title</th>
                <th className="px-10 py-7 text-zinc-400 font-black tracking-widest uppercase hidden sm:table-cell">Modality</th>
                <th className="px-10 py-7 text-zinc-400 font-black tracking-widest uppercase hidden md:table-cell">Size</th>
                <th className="px-10 py-7 text-zinc-400 font-black tracking-widest uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-10 py-32 text-center text-zinc-600 font-black uppercase tracking-[0.3em]">
                    {hasSearch ? "WE DON'T HAVE THAT YET" : 'ARCHIVE IS CURRENTLY DORMANT'}
                  </td>
                </tr>
              ) : (
                items.map(item => (
                  <tr key={item.id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="px-10 py-8">
                      <div className="text-white font-black group-hover:text-yellow-400 transition-colors uppercase text-sm tracking-tight">{item.curatorTitle}</div>
                      <div className="text-[10px] text-zinc-600 mt-2 mono font-bold">{item.name}</div>
                    </td>
                    <td className="px-10 py-8 hidden sm:table-cell">
                      <span className="px-4 py-1.5 bg-zinc-900 rounded-lg border border-white/5 text-yellow-400/70 uppercase text-[10px] tracking-widest font-black">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-10 py-8 hidden md:table-cell text-zinc-500 font-black">
                      {(item.size / (1024 * 1024)).toFixed(2)} MB
                    </td>
                    <td className="px-10 py-8">
                      <button 
                        onClick={() => onDelete(item.id)}
                        className="p-4 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-500/20"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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