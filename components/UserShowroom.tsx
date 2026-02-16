
import React, { useState } from 'react';
import { ShowroomItem } from '../types';
import PdfCard from './PdfCard';

interface UserShowroomProps {
  items: ShowroomItem[];
  hasSearch: boolean;
  totalItems: number;
}

const UserShowroom: React.FC<UserShowroomProps> = ({ items, hasSearch, totalItems }) => {
  const [viewingItem, setViewingItem] = useState<ShowroomItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-16 animate-in fade-in duration-700">
      {totalItems === 0 ? (
        <div className="flex flex-col items-center justify-center py-40 text-center">
          <div className="w-24 h-24 border border-dashed border-zinc-800 rounded-full flex items-center justify-center mb-8 bg-white/[0.02]">
            <svg className="w-10 h-10 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="mono text-2xl font-black uppercase tracking-[0.4em] text-zinc-700">No documents available</h3>
          <p className="text-zinc-800 text-[10px] mt-4 uppercase tracking-[0.2em] font-bold">The repository is currently empty</p>
        </div>
      ) : items.length === 0 && hasSearch ? (
        <div className="text-center py-40 opacity-50">
          <h3 className="mono text-xl font-bold uppercase tracking-widest text-zinc-500">Zero matches found</h3>
          <p className="text-zinc-600 text-[10px] mt-2 uppercase tracking-[0.2em]">Try a different search query</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map(item => (
            <PdfCard
              key={item.id}
              item={item}
              onDelete={() => {}} 
              onView={setViewingItem}
              isAdmin={false}
            />
          ))}
        </div>
      )}

      {/* Modern PDF Viewer Modal */}
      {viewingItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-10">
          <div
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            onClick={() => setViewingItem(null)}
          />
          <div className="relative bg-zinc-950 w-full max-w-6xl h-full rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-white/10 animate-in zoom-in-95 duration-300">
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-zinc-900/40">
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-yellow-400 border border-white/10 overflow-hidden shadow-inner">
                   <img src="https://iili.io/qdBXNmF.png" alt="Logo" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h4 className="mono font-bold text-sm sm:text-base text-white truncate max-w-xs sm:max-w-md uppercase tracking-tight">{viewingItem.curatorTitle}</h4>
                    <p className="text-[9px] mono text-zinc-500 uppercase tracking-widest mt-1">Institutional Node: {viewingItem.id.substring(0,8)}</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={viewingItem.dataUrl}
                  download={viewingItem.name}
                  className="hidden sm:flex px-6 py-2.5 bg-yellow-400 text-black rounded-lg text-[10px] font-black uppercase tracking-[0.2em] hover:bg-yellow-300 transition-all items-center gap-2 active:scale-95 shadow-lg shadow-yellow-400/10"
                >
                  Download Segment
                </a>
                <button
                  onClick={() => setViewingItem(null)}
                  className="p-3 text-zinc-500 hover:text-white transition-colors hover:bg-white/5 rounded-xl border border-transparent hover:border-white/10"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-grow bg-[#1a1a1a]">
              <iframe
                src={`${viewingItem.dataUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                className="w-full h-full border-none"
                title={viewingItem.name}
              />
            </div>
            <div className="sm:hidden p-4 bg-zinc-900 border-t border-white/5">
                <a
                  href={viewingItem.dataUrl}
                  download={viewingItem.name}
                  className="w-full py-4 bg-yellow-400 text-black rounded-xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                >
                  Download Free
                </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserShowroom;
