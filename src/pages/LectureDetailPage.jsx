import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLectures } from '../context/LecturesContext';
import { VideoConviteSection } from '../components/VideoConviteSection';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Ticket, 
  Award, 
  Sparkles, 
  Share2, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  User, 
  Users, 
  Building2, 
  ChevronRight, 
  Copy, 
  Check, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Globe, 
  CheckCircle
} from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from '../components/SocialIcons';

export const LectureDetailPage = ({ onPlayVideo, forcedId }) => {
  const params = useParams();
  const id = forcedId || params.id || params.slug;
  const navigate = useNavigate();
  const { lectures, getLectureById } = useLectures();

  const lecture = getLectureById(id) || lectures.find(l => l.id === id || l.slug === id || l.speakerSlug === id) || lectures[0];

  const [copiedLink, setCopiedLink] = useState(false);

  if (!lecture) {
    return (
      <div className="w-full min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Palestra não encontrada</h2>
        <p className="text-slate-400 mb-6 text-sm">O evento corporativo ou palestrante que você procura não está disponível ou foi alterado.</p>
        <Link to="/agenda?cat=palestras" className="px-5 py-2.5 rounded-xl bg-[#FF6D00] text-white font-bold text-sm">
          Ver Agenda de Palestras &amp; Workshops
        </Link>
      </div>
    );
  }

  // Friendly direct URL: https://hjeuvou.com.br/slug
  const directSlugUrl = `${window.location.origin}/${lecture.slug || lecture.id}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${lecture.title} com ${lecture.speakerName}`,
        text: `Palestra magna em Santa Cruz do Sul: ${lecture.title}. Confira detalhes e garanta sua vaga:`,
        url: directSlugUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(directSlugUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const speakerWhatsappUrl = lecture.speakerContact?.whatsapp
    ? `https://api.whatsapp.com/send?phone=${lecture.speakerContact.whatsapp.replace(/\D/g, '')}&text=${encodeURIComponent(`Olá! Vi o perfil do palestrante ${lecture.speakerName} no Portal Hoje Eu Vou e gostaria de informações para contratação.`)}`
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
            <Link to="/agenda?cat=palestras" className="hover:text-[#FF6D00] transition-colors">
              Palestras &amp; Workshops
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300 truncate max-w-[200px] sm:max-w-xs">{lecture.speakerName}</span>
          </div>

          <button
            onClick={handleShare}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1.5 font-bold cursor-pointer border border-slate-700"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Compartilhar Link'}</span>
          </button>
        </div>
      </div>

      {/* 2. Hero Header with Speaker & Event Highlights */}
      <div className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900 via-[#0B0F19] to-[#0B0F19] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Speaker Professional Photo Aspect 3:4 */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-slate-750 bg-slate-950 group">
                <img
                  src={lecture.speakerPhoto}
                  alt={lecture.speakerName}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                  <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-xs font-black uppercase tracking-wider shadow-md">
                    Palestrante Confirmado
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950/85 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-400/30">
                    {lecture.badge}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Speaker Name, Title, Theme, Venue, Tickets */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-400">
                  <span className="px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-[#FF6D00] font-bold uppercase tracking-wider">
                    {lecture.theme}
                  </span>
                  <span>•</span>
                  <span className="text-slate-300 font-semibold">{lecture.city}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest block">
                    {lecture.speakerRole}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-amber-400">
                    {lecture.speakerName}
                  </h2>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white tracking-tight leading-tight pt-1">
                  {lecture.title}
                </h1>

                {lecture.isRespiraCase && (
                  <div className="pt-2 flex justify-center lg:justify-start">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500/25 to-amber-500/25 border border-orange-500/50 text-orange-300 text-xs font-black uppercase tracking-wider shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Case Oficial • Produção Exclusiva Agência Respira Comunicação</span>
                    </div>
                  </div>
                )}

                {lecture.organizer && (
                  <div className="flex items-center justify-center lg:justify-start gap-2 pt-1">
                    <span className="text-xs text-slate-400 font-medium">
                      Realização &amp; Curadoria: <strong className="text-white font-semibold">{lecture.organizer}</strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Date & Location Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 text-left">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-[#FF6D00] shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Data &amp; Horário</span>
                    <span className="text-sm sm:text-base font-bold text-white block leading-tight">{lecture.date}</span>
                    <span className="text-xs text-amber-400 font-semibold">Credenciamento às {lecture.time}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 text-left">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Local da Palestra</span>
                    <span className="text-sm sm:text-base font-bold text-white block leading-tight">{lecture.venue}</span>
                    <span className="text-xs text-slate-400 truncate block max-w-[220px]">{lecture.address}</span>
                  </div>
                </div>
              </div>

              {/* Action: Ticket Pricing & Buying */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Investimento / Ingressos
                  </span>
                  <span className="text-lg sm:text-xl font-black text-amber-400 block">
                    {lecture.ticketPrice}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {lecture.certificate}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  {lecture.ticketUrl ? (
                    <a
                      href={lecture.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5500] to-[#FF6D00] hover:from-[#E65100] hover:to-[#FF5500] text-white text-xs sm:text-sm font-black shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>Garantir Ingresso Online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      onClick={handleShare}
                      className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-black shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <span>Inscrições em Breve</span>
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* 3. Main Content: Synopsis, Topics, Speaker Bio & Credentials, Video Convite */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column (8 cols): Video Convite, Synopsis, Topics Outline */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 3.1 Universal Vídeo Convite Section */}
            <VideoConviteSection
              videoUrl={lecture.videoConviteUrl}
              videoId={lecture.videoConviteId}
              title={lecture.title}
              subtitle={lecture.videoConviteNote}
              inviterName={lecture.speakerName}
              eventDate={lecture.date}
              eventVenue={lecture.venue}
              shareUrl={directSlugUrl}
              onPlayVideo={onPlayVideo}
              theme="dark"
            />

            {/* 3.2 Sinopse e Objetivos da Palestra */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Conteúdo Programático
              </span>
              <h2 className="text-2xl font-black text-white">
                Sobre a Palestra &amp; Tema
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                {lecture.synopsis}
              </p>
            </div>

            {/* 3.3 Tópicos Abordados */}
            {Array.isArray(lecture.topics) && lecture.topics.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                  Grade de Aprendizado
                </span>
                <h3 className="text-2xl font-black text-white">
                  Tópicos em Destaque
                </h3>

                <div className="space-y-3 pt-1">
                  {lecture.topics.map((topic, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3.5">
                      <div className="w-6 h-6 rounded-full bg-[#FF6D00]/20 text-[#FF6D00] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="text-sm font-semibold text-slate-200 leading-relaxed">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3.4 Biografia Completa do Palestrante */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Quem é o Palestrante
              </span>
              <h3 className="text-2xl font-black text-white">
                Biografia &amp; Trajetória
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                {lecture.speakerBio}
              </p>

              {/* Credenciais e Reconhecimentos */}
              {Array.isArray(lecture.speakerCredentials) && lecture.speakerCredentials.length > 0 && (
                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>Credenciais &amp; Conquistas</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {lecture.speakerCredentials.map((cred, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column (4 cols): Contratação do Palestrante, Informações Práticas */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Speaker Booking Card (Contratação para Empresas) */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-5 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                  Contratações Abertas
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white">Leve {lecture.speakerName} para sua Empresa</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lecture.speakerContact?.bookingInfo || 'Disponível para convenções de vendas, semanas acadêmicas, SIPATs e eventos corporativos no Rio Grande do Sul.'}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-800 text-xs text-slate-300">
                {lecture.speakerContact?.email && (
                  <div className="flex items-center gap-2 truncate">
                    <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="truncate">{lecture.speakerContact.email}</span>
                  </div>
                )}
                {lecture.speakerContact?.website && (
                  <div className="flex items-center gap-2 truncate">
                    <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                    <a href={lecture.speakerContact.website} target="_blank" rel="noopener noreferrer" className="hover:underline truncate">
                      {lecture.speakerContact.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
                {lecture.speakerContact?.instagram && (
                  <div className="flex items-center gap-2">
                    <InstagramIcon className="w-4 h-4 text-pink-400 shrink-0" />
                    <span>{lecture.speakerContact.instagram}</span>
                  </div>
                )}
              </div>

              {speakerWhatsappUrl && (
                <a
                  href={speakerWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-102"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Falar sobre Contratação</span>
                </a>
              )}
            </div>

            {/* Practical Info Card */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl text-xs text-slate-300">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Informações Úteis
              </span>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Público-Alvo</span>
                  <span className="text-white font-semibold">{lecture.targetAudience}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Certificação</span>
                  <span className="text-white font-semibold">{lecture.certificate}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Link Direto para Compartilhar</span>
                  <div className="flex items-center justify-between gap-2 pt-1">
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
      </div>

    </div>
  );
};
