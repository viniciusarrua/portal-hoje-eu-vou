import React from 'react';
import { X, Play } from 'lucide-react';

export const VideoModal = ({ isOpen, onClose, videoId, videoTitle }) => {
  if (!isOpen || !videoId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60">
        {/* Header */}
        <div className="p-4 px-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#0D6838] text-white flex items-center justify-center shadow-xs">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                Tour Audiovisual • Santa Cruz do Sul
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                {videoTitle || 'Apresentação em Vídeo'}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Fechar vídeo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={videoTitle || 'Vídeo'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        {/* Footer info */}
        <div className="p-3 px-6 bg-slate-950 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
          <span>Transmissão em alta definição • Curadoria Respira Comunicação</span>
          <span className="font-semibold text-slate-300">Santa Cruz do Sul - RS</span>
        </div>
      </div>
    </div>
  );
};
