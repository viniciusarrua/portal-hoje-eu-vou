import React, { useState } from 'react';
import { Play, ExternalLink, Sparkles, CheckCircle2, Eye, Clock, Video } from 'lucide-react';
import { YoutubeIcon } from './SocialIcons';
import { YOUTUBE_CHANNEL, FEATURED_VIDEOS, VIDEO_CATEGORIES } from '../data/videos';

export const YouTubeReel = ({ onPlayVideo }) => {
  const [activeTab, setActiveTab] = useState('todos');

  const filteredVideos = activeTab === 'todos' 
    ? FEATURED_VIDEOS 
    : FEATURED_VIDEOS.filter((v) => v.categoryFilter === activeTab);

  const heroVideo = FEATURED_VIDEOS.find((v) => v.featured) || FEATURED_VIDEOS[0];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-slate-50 to-[#F8FAFC] border-y border-slate-200/80 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. Channel Header & Official Subscription Callout */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <YoutubeIcon className="w-3.5 h-3.5 fill-current" />
                {YOUTUBE_CHANNEL.channelName} • YouTube Oficial
              </span>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                {YOUTUBE_CHANNEL.handle}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Vídeos, Roteiros &amp; <span className="font-sans font-light tracking-wide text-red-600">Coberturas</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              Assista a matérias exclusivas pelo Lago Dourado, dicas de cinema, roteiro cultural de Vera Cruz, os bastidores da 39ª Oktoberfest e as melhores cervejarias da região.
            </p>
          </div>

          {/* YouTube Channel Stats & Subscribe Pill */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="p-3 px-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <YoutubeIcon className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
                  <span>{YOUTUBE_CHANNEL.channelName}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500/10" />
                </div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  {YOUTUBE_CHANNEL.subscribers}
                </span>
              </div>
            </div>

            <a
              href={YOUTUBE_CHANNEL.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-98 text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
              title="Inscrever-se no canal oficial Hoje Eu Vou no YouTube"
            >
              <YoutubeIcon className="w-4 h-4 fill-current text-white" />
              <span>Inscrever-se no Canal</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5 text-white/80 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* 2. Interactive Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6">
          {VIDEO_CATEGORIES.map((cat) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. Featured Hero Video Spotlight (When "Todos" is selected) */}
        {activeTab === 'todos' && heroVideo && (
          <div className="mb-10 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl text-white relative group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              
              {/* Left Video Thumbnail with Big Play Button (7 cols) */}
              <div
                onClick={() => onPlayVideo(heroVideo.youtubeEmbedId, heroVideo.title)}
                className="lg:col-span-7 relative aspect-video w-full overflow-hidden cursor-pointer bg-slate-900"
              >
                <img
                  src={heroVideo.thumbnail}
                  alt={heroVideo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                
                {/* Center Pulsing Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-red-500 transition-all">
                    <Play className="w-7 sm:w-8 h-7 sm:h-8 fill-current ml-1" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-4 right-4 px-3 py-1 rounded-lg bg-black/85 backdrop-blur-md text-white font-mono text-xs font-semibold">
                  {heroVideo.duration}
                </span>

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                  ★ Vídeo Destaque da Semana
                </span>
              </div>

              {/* Right Content Meta (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs text-red-400 font-bold uppercase tracking-wider">
                  <Video className="w-4 h-4 text-red-400" />
                  <span>{heroVideo.category}</span>
                </div>

                <h3
                  onClick={() => onPlayVideo(heroVideo.youtubeEmbedId, heroVideo.title)}
                  className="text-xl sm:text-2xl font-bold text-white hover:text-red-400 cursor-pointer transition-colors leading-snug"
                >
                  {heroVideo.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {heroVideo.summary}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span className="flex items-center gap-1 font-semibold text-slate-300">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    {heroVideo.views}
                  </span>
                  <span>•</span>
                  <span>{heroVideo.date}</span>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onPlayVideo(heroVideo.youtubeEmbedId, heroVideo.title)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md hover:scale-102"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Assistir Agora no Portal</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. Grid of Recent Channel Videos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => onPlayVideo(video.youtubeEmbedId, video.title)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Big Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-red-500 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-white font-mono text-[11px] font-semibold">
                  {video.duration}
                </span>

                {/* Category Badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                  {video.category}
                </span>

                {/* Status Badge */}
                {video.badge && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[9px] font-bold uppercase tracking-wider shadow-xs">
                    {video.badge}
                  </span>
                )}
              </div>

              {/* Video Info */}
              <div className="p-5 flex flex-col flex-1 justify-between bg-white space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                  {video.summary && (
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {video.summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                  <span className="truncate max-w-[150px] font-medium">{video.author}</span>
                  <span className="font-semibold text-slate-600 shrink-0">{video.views}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 5. Channel Footer Direct Link */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
              <YoutubeIcon className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Gostou dos conteúdos? Inscreva-se no Canal Hoje Eu Vou!
              </h4>
              <p className="text-xs text-slate-400">
                Ative o sininho para receber as notificações de novos vídeos, roteiros e podcasts toda semana.
              </p>
            </div>
          </div>

          <a
            href={YOUTUBE_CHANNEL.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-sm hover:shadow flex items-center gap-1.5 shrink-0"
          >
            <span>Acessar YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
