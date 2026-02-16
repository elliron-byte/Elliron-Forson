import React from 'react';
import { ShowroomItem } from '../types';

interface PdfCardProps {
  item: ShowroomItem;
  onDelete: (id: string) => void;
  onView: (item: ShowroomItem) => void;
  isAdmin?: boolean;
}

const PdfCard: React.FC<PdfCardProps> = ({ item, onDelete, onView, isAdmin = true }) => {
  const formattedDate = new Date(item.timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const formattedSize = (item.size / (1024 * 1024)).toFixed(2) + ' MB';

  return (
    <div className="group bg-black/60 backdrop-blur-3xl border-2 border-white/5 rounded-3xl overflow-hidden hover:border-yellow-400/50 transition-all duration-700 flex flex-col h-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] relative">
      {/* Dynamic Top Bar Accent */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-yellow-400/10 group-hover:bg-yellow-400 transition-colors duration-500"></div>
      
      {/* Icon Area */}
      <div className="h-44 bg-white/[0.04] flex items-center justify-center border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        <svg className="w-20 h-20 text-zinc-900 group-hover:text-yellow-400/15 transition-all duration-700 transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>

        <div className="absolute bottom-5 right-5 bg-black/90 px-4 py-2 rounded-xl text-yellow-400 font-black tracking-widest uppercase border border-yellow-400/30 text-[10px] backdrop-blur-xl">
          {item.category}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-10 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="text-[10px] mono text-yellow-400/60 tracking-[0.4em] mb-6 flex items-center gap-3 font-black">
            <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_10px_#fbbf24] animate-pulse"></div>
            SEGMENT_{item.id.substring(0, 4)}
          </div>
          <h3 className="display text-2xl font-black text-white mb-6 leading-tight group-hover:text-yellow-400 transition-colors line-clamp-2 uppercase tracking-tight">
            {item.curatorTitle}
          </h3>
          <p className="text-zinc-400 text-sm mb-10 line-clamp-3 leading-relaxed font-normal italic opacity-90 border-l-2 border-yellow-400/20 pl-5">
            "{item.curatorNote}"
          </p>
        </div>

        {/* Action Row */}
        <div className="mt-auto pt-8 border-t border-white/10">
          <div className="flex items-center justify-between text-[11px] text-zinc-500 mono mb-8 tracking-[0.2em] font-black uppercase">
            <span className="flex items-center gap-3">
              <svg className="w-4 h-4 text-yellow-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formattedDate}
            </span>
            <span className="flex items-center gap-3">
              <svg className="w-4 h-4 text-yellow-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              {formattedSize}
            </span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => onView(item)}
              className="flex-1 bg-white/[0.08] text-white border-2 border-white/10 py-4.5 px-4 rounded-2xl font-black text-[11px] hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-500 flex items-center justify-center gap-3 active:scale-95 shadow-xl uppercase tracking-widest"
            >
              OPEN FILE
            </button>
            <a
              href={item.dataUrl}
              download={item.name}
              className="p-4.5 bg-yellow-400/10 text-yellow-400 rounded-2xl hover:bg-yellow-400 hover:text-black transition-all border-2 border-yellow-400/30 flex items-center justify-center active:scale-95 shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
            {isAdmin && (
              <button
                onClick={() => onDelete(item.id)}
                className="p-4.5 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all border-2 border-red-500/10 active:scale-95 shadow-xl"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PdfCard;