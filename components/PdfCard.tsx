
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
    <div className="group bg-black/40 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden hover:border-yellow-400/40 transition-all duration-500 flex flex-col h-full shadow-2xl relative">
      {/* Decorative Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400/10 group-hover:bg-yellow-400 transition-colors duration-500"></div>
      
      {/* Card Visual Header */}
      <div className="h-40 bg-white/[0.02] flex items-center justify-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <svg className="w-16 h-16 text-zinc-800 group-hover:text-yellow-400/20 transition-all duration-700 transform group-hover:-translate-y-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>

        <div className="absolute bottom-4 right-4 bg-black/80 text-[8px] px-3 py-1 rounded-full text-yellow-400 font-mono tracking-widest uppercase border border-yellow-400/20 backdrop-blur-md">
          {item.category}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.4em] mb-3 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/40 animate-pulse"></div>
            Archive_Data_{item.id.substring(0, 4)}
          </div>
          <h3 className="mono text-xl font-bold text-zinc-100 mb-4 leading-tight group-hover:text-yellow-400 transition-colors line-clamp-2 uppercase tracking-tighter">
            {item.curatorTitle}
          </h3>
          <p className="text-zinc-500 text-xs mb-8 line-clamp-3 leading-relaxed font-light italic">
            "{item.curatorNote}"
          </p>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <div className="flex items-center justify-between text-[9px] text-zinc-500 mono mb-6 uppercase tracking-widest font-bold">
            <span className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formattedDate}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              {formattedSize}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => onView(item)}
              className="flex-1 bg-white/5 text-white border border-white/10 py-3 px-4 rounded-xl font-bold text-[10px] hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-[0.2em] shadow-lg active:scale-95"
            >
              Open Segments
            </button>
            <a
              href={item.dataUrl}
              download={item.name}
              className="p-3 bg-yellow-400/10 text-yellow-400 rounded-xl hover:bg-yellow-400 hover:text-black transition-all border border-yellow-400/20 shadow-lg shadow-yellow-400/5 flex items-center justify-center active:scale-95"
              title="Public Download"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
            {isAdmin && (
              <button
                onClick={() => onDelete(item.id)}
                className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-500/20 active:scale-95"
                title="Admin: Purge"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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
