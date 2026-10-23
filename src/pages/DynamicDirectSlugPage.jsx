import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAdvertisers } from '../context/AdvertisersContext';
import { useLectures } from '../context/LecturesContext';
import { useSocialActions } from '../context/SocialActionsContext';
import { useTheater } from '../context/TheaterContext';
import { useEvents } from '../context/EventsContext';
import { useStays } from '../context/StaysContext';

// Target Pages
import { AdvertiserDetailPage } from './AdvertiserDetailPage';
import { LectureDetailPage } from './LectureDetailPage';
import { SocialActionDetailPage } from './SocialActionDetailPage';
import { TheaterDetailPage } from './TheaterDetailPage';
import { EventDetailPage } from './EventDetailPage';
import { StayDetailPage } from './StayDetailPage';

import { Search, Home, Calendar, UtensilsCrossed, Theater as TheaterIcon, ArrowRight } from 'lucide-react';

// Helper to slugify a string
const slugify = (text = '') => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

export const DynamicDirectSlugPage = ({ onPlayVideo }) => {
  const { slug } = useParams();
  const rawSlug = (slug || '').toLowerCase().trim();

  const { advertisers } = useAdvertisers();
  const { lectures } = useLectures();
  const { socialActions } = useSocialActions();
  const { theaterShows } = useTheater();
  const { events } = useEvents();
  const { stays } = useStays();

  // 1. Check Advertisers (e.g. /hotel-charrua, /heilige-pocket, /restaurante-centenario)
  const matchedAdvertiser = (advertisers || []).find(a => 
    a.id?.toLowerCase() === rawSlug ||
    a.slug?.toLowerCase() === rawSlug ||
    slugify(a.name) === rawSlug
  );
  if (matchedAdvertiser) {
    return <AdvertiserDetailPage onPlayVideo={onPlayVideo} forcedId={matchedAdvertiser.id} />;
  }

  // 2. Check Lectures & Workshops (e.g. /marcos-piangers-palestra, /marcos-piangers, /camila-farani)
  const matchedLecture = (lectures || []).find(l => 
    l.id?.toLowerCase() === rawSlug ||
    l.slug?.toLowerCase() === rawSlug ||
    l.speakerSlug?.toLowerCase() === rawSlug ||
    slugify(l.speakerName) === rawSlug ||
    slugify(l.title) === rawSlug
  );
  if (matchedLecture) {
    return <LectureDetailPage onPlayVideo={onPlayVideo} forcedId={matchedLecture.id} />;
  }

  // 3. Check Social Actions (e.g. /doacao-de-sangue-hemovida, /copame-santa-cruz)
  const matchedSocial = (socialActions || []).find(s => 
    s.id?.toLowerCase() === rawSlug ||
    s.slug?.toLowerCase() === rawSlug ||
    slugify(s.shortTitle) === rawSlug ||
    slugify(s.title) === rawSlug ||
    slugify(s.organization) === rawSlug
  );
  if (matchedSocial) {
    return <SocialActionDetailPage onPlayVideo={onPlayVideo} forcedId={matchedSocial.id} />;
  }

  // 4. Check Theater Shows (e.g. /guri-de-uruguaiana, /o-vendedor-de-sonhos)
  const matchedTheater = (theaterShows || []).find(t => 
    t.id?.toLowerCase() === rawSlug ||
    t.slug?.toLowerCase() === rawSlug ||
    slugify(t.title) === rawSlug ||
    slugify(t.shortTitle) === rawSlug
  );
  if (matchedTheater) {
    return <TheaterDetailPage onPlayVideo={onPlayVideo} forcedId={matchedTheater.id} />;
  }

  // 5. Check Stays / Hospedagens (e.g. /charrua-hotel, /hotel-aguas-claras)
  const matchedStay = (stays || []).find(st => 
    st.id?.toLowerCase() === rawSlug ||
    st.slug?.toLowerCase() === rawSlug ||
    slugify(st.name) === rawSlug
  );
  if (matchedStay) {
    return <StayDetailPage forcedId={matchedStay.id} />;
  }

  // 6. Check Events (e.g. /oktoberfest-2026, /show-armandinho)
  const matchedEvent = (events || []).find(e => 
    e.id?.toLowerCase() === rawSlug ||
    e.slug?.toLowerCase() === rawSlug ||
    slugify(e.title) === rawSlug
  );
  if (matchedEvent) {
    return <EventDetailPage onPlayVideo={onPlayVideo} forcedId={matchedEvent.id} />;
  }

  // 7. Not Found State with search fallback
  return (
    <div className="w-full min-h-[70vh] bg-slate-950 text-white flex flex-col items-center justify-center px-4 py-16 text-center selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 text-[#FF6D00] flex items-center justify-center mx-auto shadow-xl">
          <Search className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6D00]">
            Link Direto não Encontrado
          </span>
          <h1 className="text-3xl font-black text-white">
            Página ou Conteúdo Não Disponível
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            O link <code className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono text-xs">/{rawSlug}</code> não corresponde a um cliente, evento ou atração ativa no momento.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
          <span className="text-xs font-bold text-slate-300 block">Navegue pelas principais áreas:</span>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link to="/agenda" className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center gap-2 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-[#FF6D00]" />
              <span>Agenda Completa</span>
            </Link>
            <Link to="/estabelecimentos" className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center gap-2 transition-colors">
              <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
              <span>Gastronomia</span>
            </Link>
            <Link to="/teatro" className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center gap-2 transition-colors">
              <TheaterIcon className="w-3.5 h-3.5 text-purple-400" />
              <span>Teatro</span>
            </Link>
            <Link to="/" className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 flex items-center gap-2 transition-colors">
              <Home className="w-3.5 h-3.5 text-emerald-400" />
              <span>Página Inicial</span>
            </Link>
          </div>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold tracking-wide uppercase transition-all shadow-lg hover:scale-105"
        >
          <Home className="w-4 h-4" />
          <span>Voltar para o Portal Hoje Eu Vou</span>
        </Link>
      </div>
    </div>
  );
};
