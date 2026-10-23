import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSocialActions } from '../context/SocialActionsContext';
import { VideoConviteSection } from '../components/VideoConviteSection';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Heart, 
  Sparkles, 
  Share2, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  Users, 
  Building2, 
  Copy, 
  Check, 
  AlertCircle, 
  Phone, 
  Mail, 
  Gift
} from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from '../components/SocialIcons';

export const SocialActionDetailPage = ({ onPlayVideo, forcedId }) => {
  const params = useParams();
  const id = forcedId || params.id || params.slug;
  const navigate = useNavigate();
  const { socialActions, getSocialActionById } = useSocialActions();

  const action = getSocialActionById(id) || socialActions.find(a => a.id === id || a.slug === id) || socialActions[0];

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  if (!action) {
    return (
      <div className="w-full min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Campanha Social não encontrada</h2>
        <p className="text-slate-400 mb-6 text-sm">A ação comunitária que você procura não está ativa ou foi concluída.</p>
        <Link to="/agenda?cat=acoes-sociais" className="px-5 py-2.5 rounded-xl bg-[#FF6D00] text-white font-bold text-sm">
          Ver Ações Sociais &amp; Solidariedade
        </Link>
      </div>
    );
  }

  // Friendly direct URL: https://hjeuvou.com.br/slug
  const directSlugUrl = `${window.location.origin}/${action.slug || action.id}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${action.title} - ${action.organization}`,
        text: `Participe desta causa em Santa Cruz do Sul: ${action.title}. Veja como apoiar:`,
        url: directSlugUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(directSlugUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleCopyPix = () => {
    if (action.pixKey) {
      navigator.clipboard.writeText(action.pixKey);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 3000);
    }
  };

  const orgWhatsappUrl = action.contact?.whatsapp
    ? `https://api.whatsapp.com/send?phone=${action.contact.whatsapp.replace(/\D/g, '')}&text=${encodeURIComponent(`Olá! Vi a campanha "${action.title}" no Portal Hoje Eu Vou e gostaria de informações sobre como doar e ajudar.`)}`
    : null;

  return (
    <div className="w-full bg-[#0B0F19] text-white min-h-screen selection:bg-[#FF6D00] selection:text-white pb-24">
      
      {/* 1. Breadcrumb Bar */}
      <div className="border-b border-slate-800/80 py-3.5 px-4 sm:px-6 lg:px-8 bg-slate-950/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-400 font-medium">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-[#FF6D00] transition-colors font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar</span>
            </button>
            <span className="text-slate-600">/</span>
            <Link to="/agenda?cat=acoes-sociais" className="hover:text-[#FF6D00] transition-colors">
              Ações Sociais &amp; Solidariedade
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300 truncate max-w-[200px] sm:max-w-xs">{action.shortTitle || action.title}</span>
          </div>

          <button
            onClick={handleShare}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1.5 font-bold cursor-pointer border border-slate-700"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Compartilhar Causa'}</span>
          </button>
        </div>
      </div>

      {/* 2. Hero Header with Urgency & Cause Details */}
      <div className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-rose-950/40 via-[#0B0F19] to-[#0B0F19] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Action Cover Photo */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-750 bg-slate-950 group">
                <img
                  src={action.coverImage}
                  alt={action.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                  <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>Causa Solidária</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950/85 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-400/30">
                    {action.urgencyLevel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Organization, Title, Synopsis, Highlights */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-400">
                  <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 font-bold uppercase tracking-wider">
                    {action.cause}
                  </span>
                  <span>•</span>
                  <span className="text-slate-300 font-semibold">{action.city}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest block">
                    {action.organization}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  {action.title}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal pt-1">
                  {action.synopsis}
                </p>
              </div>

              {/* Action: Quick Contacts & Participation CTAs */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 block font-bold">
                    Atendimento &amp; Apoio
                  </span>
                  <span className="text-base sm:text-lg font-black text-white block">
                    {action.dateLabel}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Sua participação é fundamental para salvar vidas e amparar famílias.
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  {orgWhatsappUrl && (
                    <a
                      href={orgWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      <span>Falar com a Entidade</span>
                    </a>
                  )}

                  <button
                    onClick={handleShare}
                    className="flex-1 sm:flex-none px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold border border-slate-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Divulgar Campanha</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* 3. Main Content: Video Convite, Requirements, How to Help, Locations, Pix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column (8 cols): Video Convite, Requirements, Description, How to Help */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 3.1 Universal Vídeo Convite Section */}
            <VideoConviteSection
              videoUrl={action.videoConviteUrl}
              videoId={action.videoConviteId}
              title={action.title}
              subtitle={action.videoConviteNote}
              inviterName={action.organization}
              eventDate={action.dateLabel}
              eventVenue={action.city}
              shareUrl={directSlugUrl}
              onPlayVideo={onPlayVideo}
              theme="dark"
            />

            {/* 3.2 Como Doar / Requisitos Fundamentais */}
            {Array.isArray(action.requirements) && action.requirements.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-rose-400 block">
                  Critérios &amp; Necessidades
                </span>
                <h2 className="text-2xl font-black text-white">
                  Requisitos &amp; O que você precisa saber
                </h2>

                <div className="space-y-3 pt-1">
                  {action.requirements.map((req, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3.5">
                      <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-200 leading-relaxed">
                        {req}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3.3 Descrição Completa da Ação Social */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                História &amp; Impacto Social
              </span>
              <h3 className="text-2xl font-black text-white">
                Sobre a Entidade &amp; A Causa
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                {action.description}
              </p>
            </div>

            {/* 3.4 Como Participar e Ajudar */}
            {Array.isArray(action.howToHelp) && action.howToHelp.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 block">
                  Formas de Ajudar
                </span>
                <h3 className="text-2xl font-black text-white">
                  Passo a Passo Solidário
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  {action.howToHelp.map((step, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column (4 cols): Postos de Coleta/Doação, Pix Solidário, Contatos */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* PIX Solidário Card */}
            {action.pixKey && (
              <div className="bg-gradient-to-br from-emerald-950/60 to-slate-900 rounded-3xl border border-emerald-500/30 p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Doação Direta via PIX
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Contribua com qualquer valor para a manutenção das atividades da entidade em Santa Cruz do Sul.
                </p>

                <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-emerald-500/20 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Chave PIX Oficial</span>
                  <span className="font-mono text-sm text-emerald-300 font-bold break-all block">{action.pixKey}</span>
                </div>

                <button
                  onClick={handleCopyPix}
                  type="button"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {copiedPix ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedPix ? 'Chave PIX Copiada!' : 'Copiar Chave PIX'}</span>
                </button>
              </div>
            )}

            {/* Locais de Doação / Atendimento */}
            {Array.isArray(action.donationLocations) && action.donationLocations.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                  Onde Comparecer
                </span>
                <h4 className="text-lg font-bold text-white">Postos de Coleta &amp; Atendimento</h4>

                <div className="space-y-4 pt-1">
                  {action.donationLocations.map((loc, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-start gap-2">
                        <Building2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span className="font-bold text-white text-sm">{loc.place}</span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{loc.schedule}</span>
                      </div>
                      {loc.phone && (
                        <div className="flex items-center gap-2 text-slate-300 pt-1">
                          <Phone className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{loc.phone}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Slug Share Link */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl text-xs text-slate-300">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Link Único para Compartilhar
              </span>
              <p className="text-slate-400">
                Divulgue em seus grupos para multiplicar o número de doadores:
              </p>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                <span className="font-mono text-amber-300 truncate">{directSlugUrl.replace(/^https?:\/\//, '')}</span>
                <button
                  onClick={handleShare}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                  title="Copiar link"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
