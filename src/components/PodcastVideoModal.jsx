import React from 'react';
import { usePodcast } from '../context/PodcastContext';
import { X, Tv, Headphones, ExternalLink } from 'lucide-react';
import { getYouTubeId, getYouTubeEmbedUrl } from '../utils/youtube';

export const PodcastVideoModal = () => {
  const { showVideoModal, videoModalEpisode, closeVideoModal } = usePodcast();

  if (!showVideoModal || !videoModalEpisode) return null;

  const ytId = getYouTubeId(videoModalEpisode.youtubeUrl || '');
  const embedUrl = ytId
    ? getYouTubeEmbedUrl(ytId, {
        autoplay: 1,
        mute: 0,
        controls: 1,
        enablejsapi: 1
      })
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      
      {/* Click outside to close */}
      <div 
        className="absolute inset-0" 
        onClick={closeVideoModal}
      />

      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col">
        
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-full bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-mono font-extrabold uppercase tracking-wider flex items-center gap-1 shrink-0">
              <Tv className="w-3 h-3 text-red-500" />
              Videocast Oficial
            </span>
            <span className="text-xs font-bold text-white truncate">
              EP {videoModalEpisode.number}: {videoModalEpisode.title}
            </span>
          </div>

          <button
            onClick={closeVideoModal}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors shrink-0"
            title="Fechar videocast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Player Frame */}
        <div className="w-full aspect-video bg-black relative flex items-center justify-center">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={videoModalEpisode.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (videoModalEpisode.videoUrl || (videoModalEpisode.audioUrl && (videoModalEpisode.audioUrl.endsWith('.mp4') || videoModalEpisode.audioUrl.startsWith('data:video/')))) ? (
            <video
              src={videoModalEpisode.videoUrl || videoModalEpisode.audioUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            >
              Seu navegador não suporta a reprodução deste arquivo de vídeo MP4.
            </video>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center space-y-2">
              <Tv className="w-12 h-12 text-slate-600" />
              <p className="text-sm font-semibold">Vídeo indisponível para este episódio.</p>
              <p className="text-xs text-slate-500">Ouça o episódio em áudio diretamente no player oficial.</p>
            </div>
          )}
        </div>

        {/* Footer info & links */}
        <div className="p-4 bg-slate-950 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="text-slate-400">
            {videoModalEpisode.guests && (
              <span>
                <strong className="text-slate-300">Convidados:</strong> {videoModalEpisode.guests}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {videoModalEpisode.youtubeUrl && (
              <a
                href={videoModalEpisode.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
              >
                <span>Assistir no YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {videoModalEpisode.spotifyUrl && (
              <a
                href={videoModalEpisode.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-emerald-500/30"
              >
                <Headphones className="w-3 h-3 text-emerald-400" />
                <span>Spotify</span>
              </a>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
