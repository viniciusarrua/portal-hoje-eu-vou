import React, { useState } from 'react';
import { Play, Share2, Check, Sparkles, Video, Volume2, Users, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { getYouTubeId } from '../utils/youtube';

export const VideoConviteSection = ({
  videoUrl,
  videoId,
  title,
  subtitle,
  inviterName,
  eventDate,
  eventVenue,
  shareUrl,
  onPlayVideo,
  theme = 'dark' // 'dark' | 'light'
}) => {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Extract YouTube ID if present
  const resolvedVideoId = videoId || (videoUrl ? getYouTubeId(videoUrl) : null);

  const finalShareUrl = shareUrl || window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(finalShareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleShareWhatsApp = () => {
    const message = `*Assista ao Vídeo Convite Oficial!*\n\n${inviterName ? `*${inviterName}*` : 'A produção'} gravou um recado especial convidando Santa Cruz do Sul e região para *${title || 'este evento'}*!\n\nData: ${eventDate || 'Confira a data'}\nLocal: ${eventVenue || 'Santa Cruz do Sul'}\n\nAssista agora e garanta seu lugar: ${finalShareUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank');
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`w-full rounded-3xl overflow-hidden border shadow-xl transition-all ${
        isDark
          ? 'bg-gradient-to-b from-[#111827] via-slate-900 to-[#0B0F19] border-slate-800 text-white'
          : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      {/* Top Header Strip */}
      <div className={`p-5 sm:p-6 pb-4 border-b flex flex-wrap items-center justify-between gap-3 ${
        isDark ? 'border-slate-800/80 bg-slate-950/40' : 'border-slate-100 bg-slate-50/70'
      }`}>
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6D00] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF6D00]"></span>
          </span>
          <span className="px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-[#FF6D00] text-[10px] sm:text-xs font-black uppercase tracking-wider">
            Vídeo Convite Oficial
          </span>
          <span className={`text-xs hidden sm:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Exclusivo Portal Hoje Eu Vou
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            type="button"
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              copiedLink
                ? 'bg-emerald-600 text-white'
                : isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-white" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Copiar Link Direto'}</span>
          </button>

          <button
            onClick={handleShareWhatsApp}
            type="button"
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm hover:scale-105 cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Convidar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-8 space-y-6">
        {/* Title and personalized message */}
        <div className="space-y-2">
          <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {inviterName ? `Chamada Especial de ${inviterName}` : 'Chamada Especial para Santa Cruz do Sul'}
          </h3>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle || 'Assista à gravação em vídeo convidando o público de Santa Cruz do Sul, Vera Cruz e todo o Vale do Rio Pardo para este momento imperdível!'}
          </p>
        </div>

        {/* Video Player Display Area */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-750 group">
          {isPlayingInline && resolvedVideoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${resolvedVideoId}?autoplay=1&rel=0&modestbranding=1`}
              title={title || 'Vídeo Convite'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div
              onClick={() => {
                if (resolvedVideoId) {
                  setIsPlayingInline(true);
                } else if (onPlayVideo) {
                  onPlayVideo(resolvedVideoId || 'dQw4w9WgXcQ', title || 'Vídeo Convite Oficial');
                }
              }}
              className="relative w-full h-full cursor-pointer overflow-hidden flex items-center justify-center"
            >
              {/* Thumbnail backdrop */}
              <img
                src={
                  resolvedVideoId
                    ? `https://img.youtube.com/vi/${resolvedVideoId}/hqdefault.jpg`
                    : 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop'
                }
                alt="Miniatura do Vídeo Convite"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

              {/* Pulsing Big Play Button */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#FF6D00] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#E65100] transition-all">
                  <Play className="w-8 sm:w-10 h-8 sm:h-10 fill-current ml-1" />
                </div>
                <div className="text-center px-4">
                  <span className="inline-block text-xs sm:text-sm font-extrabold text-white tracking-wide uppercase drop-shadow-md bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    Clique para Assistir ao Convite
                  </span>
                </div>
              </div>

              {/* Corner Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs text-amber-300 font-bold">
                <Video className="w-3.5 h-3.5" />
                <span>Vídeo Chamada Regional</span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className={`p-3.5 px-4 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs ${
          isDark ? 'bg-slate-950/50 border border-slate-800 text-slate-400' : 'bg-slate-50 border border-slate-200 text-slate-500'
        }`}>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Vídeo gravado e validado pela curadoria do Portal Hoje Eu Vou.</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>Link único direto:</span>
            <span className="text-[#FF6D00] font-bold truncate max-w-[220px]">
              {finalShareUrl.replace(/^https?:\/\//, '')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
