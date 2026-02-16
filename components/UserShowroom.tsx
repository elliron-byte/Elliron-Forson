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
    <div className="max-w-7xl mx-auto w-full px-4 py-24 animate-in fade-in duration-1000">
      {totalItems === 0 ? (
        <div className="flex flex-col items-center justify-center py-48 text-center">
          <div className="w-32 h-32 border-2 border-dashed border-zinc-700 rounded-3xl flex items-center justify-center mb-10 bg-white/[0.03]">
            <svg className="w-14 h-14 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="display text-3xl sm:text-4xl font-black text-white/90 drop-shadow-2xl mb-4">
            NO DOCUMENTS AVAILABLE
          </h3>
          <p className="mono text-zinc-500 text-xs sm:text-sm tracking-[0.5em] font-bold">
            REPOSITORY IS CURRENTLY DORMANT
          </p>
        </div>
      ) : items.length === 0 && hasSearch ? (
        <div className="text-center py-48">
          <h3 className="display text-3xl font-bold text-yellow-400 mb-6 animate-pulse">WE DON'T HAVE THAT YET</h3>
          <p className="mono text-zinc-500 text-sm tracking-[0.4em] font-bold">ADJUST YOUR SEARCH PARAMETERS</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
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

      {/* PDF Viewer Modal */}
      {viewingItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-12">
          <div
            className="absolute inset-0 bg-black/98 backdrop-blur-3xl"
            onClick={() => setViewingItem(null)}
          />
          <div className="relative bg-zinc-950 w-full max-w-7xl h-full rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col border border-white/10 animate-in zoom-in-95 duration-500">
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/80">
              <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center text-yellow-400 border border-white/10 shadow-2xl overflow-hidden">
                   <img src="https://iili.io/qdBXNmF.png" alt="Logo" className="w-full h-full object-cover" />
                 </div>
                 <div className="min-w-0">
                    <h4 className="display font-bold text-sm sm:text-lg text-white truncate max-w-xs sm:max-w-xl">{viewingItem.curatorTitle}</h4>
                    <p className="text-[10px] mono text-yellow-400/60 tracking-[0.4em] mt-1.5 font-bold">NODE: {viewingItem.id.substring(0,12)}</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={viewingItem.dataUrl}
                  download={viewingItem.name}
                  className="hidden sm:flex px-8 py-3.5 bg-yellow-400 text-black rounded-xl text-[11px] font-black tracking-[0.2em] hover:bg-yellow-300 transition-all items-center gap-3 active:scale-95 shadow-xl"
                >
                  DOWNLOAD
                </a>
                <button
                  onClick={() => setViewingItem(null)}
                  className="p-4 text-zinc-400 hover:text-white transition-all bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10"
                >
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-grow bg-[#0a0a0a]">
              <iframe
                src={`${viewingItem.dataUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                className="w-full h-full border-none"
                title={viewingItem.name}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserShowroom;