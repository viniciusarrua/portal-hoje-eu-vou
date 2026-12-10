import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBranding } from '../context/BrandingContext';
import { useAdvertisers } from '../context/AdvertisersContext';
import { useBanners } from '../context/BannersContext';
import { useEvents } from '../context/EventsContext';
import { useStays } from '../context/StaysContext';
import { useTouristSpots } from '../context/TouristSpotsContext';
import { useTheater } from '../context/TheaterContext';
import { useLectures } from '../context/LecturesContext';
import { useSocialActions } from '../context/SocialActionsContext';
import { EVENTS } from '../data/events';
import { ADVERTISEMENTS } from '../data/advertisements';
import { 
  Building2, 
  Plus, 
  ExternalLink, 
  Eye, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  Trash2, 
  Video, 
  Image, 
  MapPin, 
  Phone, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Calendar, 
  TrendingUp, 
  ArrowRight,
  Layers,
  Award,
  Check,
  Search,
  Filter,
  Upload,
  FileImage,
  Sparkles,
  Sliders,
  Megaphone,
  ToggleLeft,
  ToggleRight,
  Play,
  Tv,
  FileText,
  Type,
  Home,
  Star,
  Tag,
  Ticket,
  Radio,
  Mic,
  Headphones,
  Disc3,
  Trees,
  Utensils,
  Compass,
  Presentation,
  HeartHandshake,
  User,
  GraduationCap,
  Copy,
  Gift,
  Heart,
  Info
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';
import { getYouTubeId, getYouTubeThumbnail, getYouTubeStartTime } from '../utils/youtube';
import { usePodcast } from '../context/PodcastContext';

export const AdminDashboardPage = () => {
  const { activeBrand, setIsBrandModalOpen } = useBranding();
  const { 
    advertisers, 
    stats, 
    addAdvertiser, 
    updateAdvertiser, 
    deleteAdvertiser, 
    resetToDefaultAdvertisers 
  } = useAdvertisers();

  const [activeTab, setActiveTab] = useState('advertisers'); // 'advertisers' | 'events' | 'banners'
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdvId, setEditingAdvId] = useState(null);
  const [successToast, setSuccessToast] = useState('');

  // Banners & Publicidade Management Context Hook
  const {
    heroSlides,
    inFeedAds,
    boxAds,
    topBillboard,
    midBanner,
    siteTexts,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    addInFeedAd,
    updateInFeedAd,
    deleteInFeedAd,
    addBoxAd,
    updateBoxAd,
    deleteBoxAd,
    updateTopBillboard,
    updateMidBanner,
    updateSiteTexts,
    agendaTopBanner,
    updateAgendaTopBanner,
    palestrasTopBanner,
    updatePalestrasTopBanner,
    resetBannersToDefaults
  } = useBanners();

  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    toggleSponsoredEvent
  } = useEvents();

  const {
    stays,
    addStay,
    updateStay,
    deleteStay,
    togglePaidStay
  } = useStays();

  // Podcast Management State
  const {
    episodes,
    addEpisode,
    updateEpisode,
    deleteEpisode,
    playEpisode,
    isPlaying,
    currentEpisode,
    resetToDefaults: resetPodcastToDefaults
  } = usePodcast();

  const [isEpisodeModalOpen, setIsEpisodeModalOpen] = useState(false);
  const [editingEpisodeId, setEditingEpisodeId] = useState(null);
  const [episodeMediaSource, setEpisodeMediaSource] = useState('url'); // 'upload' | 'url'
  const [episodeMediaType, setEpisodeMediaType] = useState('audio'); // 'audio' | 'video'
  const [episodeMediaFileName, setEpisodeMediaFileName] = useState('');
  const [episodeCoverSource, setEpisodeCoverSource] = useState('url'); // 'upload' | 'url'
  const [episodeCoverFileName, setEpisodeCoverFileName] = useState('');

  const emptyEpisode = {
    number: '',
    title: '',
    summary: '',
    date: '',
    duration: '45 min',
    guests: '',
    city: 'Santa Cruz do Sul',
    category: 'Oktoberfest & Shows',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    videoUrl: '',
    mediaType: 'audio',
    mediaFormat: 'mp3',
    youtubeUrl: '',
    spotifyUrl: 'https://open.spotify.com',
    topics: '',
    isFeatured: false
  };

  const [episodeFormData, setEpisodeFormData] = useState(emptyEpisode);

  const handlePodcastMediaFileUpload = (file) => {
    if (!file) return;
    const isVideo = file.name.toLowerCase().endsWith('.mp4') || file.type.startsWith('video/');
    const isAudio = file.name.toLowerCase().endsWith('.mp3') || file.name.toLowerCase().endsWith('.wav') || file.type.startsWith('audio/');

    if (!isVideo && !isAudio) {
      alert('Por favor, selecione um arquivo de mídia válido em formato MP3 (.mp3) ou MP4 (.mp4).');
      return;
    }

    setEpisodeMediaFileName(file.name);
    const mediaBlobUrl = URL.createObjectURL(file);
    const format = isVideo ? 'mp4' : 'mp3';
    const type = isVideo ? 'video' : 'audio';

    setEpisodeMediaType(type);

    if (file.size < 12 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEpisodeFormData(prev => ({
          ...prev,
          mediaType: type,
          mediaFormat: format,
          audioUrl: isAudio ? e.target.result : (prev.audioUrl || mediaBlobUrl),
          videoUrl: isVideo ? e.target.result : (prev.videoUrl || ''),
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setEpisodeFormData(prev => ({
        ...prev,
        mediaType: type,
        mediaFormat: format,
        audioUrl: isAudio ? mediaBlobUrl : (prev.audioUrl || mediaBlobUrl),
        videoUrl: isVideo ? mediaBlobUrl : (prev.videoUrl || ''),
      }));
    }
  };

  const handlePodcastCoverFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, JPG, WebP).');
      return;
    }
    setEpisodeCoverFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setEpisodeFormData(prev => ({
        ...prev,
        coverImage: e.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleOpenCreateEpisode = () => {
    setEditingEpisodeId(null);
    setEpisodeMediaSource('url');
    setEpisodeMediaType('audio');
    setEpisodeMediaFileName('');
    setEpisodeCoverSource('url');
    setEpisodeCoverFileName('');
    setEpisodeFormData({
      ...emptyEpisode,
      number: String(episodes.length + 1).padStart(2, '0')
    });
    setIsEpisodeModalOpen(true);
  };

  const handleEditEpisode = (ep) => {
    setEditingEpisodeId(ep.id);
    const hasVideo = ep.mediaType === 'video' || ep.videoUrl || (ep.audioUrl && ep.audioUrl.endsWith('.mp4'));
    setEpisodeMediaType(hasVideo ? 'video' : 'audio');
    const isBlobOrBase64Media = (ep.audioUrl && (ep.audioUrl.startsWith('blob:') || ep.audioUrl.startsWith('data:'))) ||
      (ep.videoUrl && (ep.videoUrl.startsWith('blob:') || ep.videoUrl.startsWith('data:')));
    setEpisodeMediaSource(isBlobOrBase64Media ? 'upload' : 'url');
    setEpisodeMediaFileName(isBlobOrBase64Media ? 'arquivo-salvo' : '');
    
    const isBase64Cover = ep.coverImage && ep.coverImage.startsWith('data:');
    setEpisodeCoverSource(isBase64Cover ? 'upload' : 'url');
    setEpisodeCoverFileName(isBase64Cover ? 'capa-salva.png' : '');

    setEpisodeFormData({
      number: ep.number || '',
      title: ep.title || '',
      summary: ep.summary || '',
      date: ep.date || '',
      duration: ep.duration || '45 min',
      guests: ep.guests || '',
      city: ep.city || 'Santa Cruz do Sul',
      category: ep.category || 'Oktoberfest & Shows',
      coverImage: ep.coverImage || '',
      audioUrl: ep.audioUrl || '',
      videoUrl: ep.videoUrl || '',
      mediaType: ep.mediaType || (hasVideo ? 'video' : 'audio'),
      mediaFormat: ep.mediaFormat || (hasVideo ? 'mp4' : 'mp3'),
      youtubeUrl: ep.youtubeUrl || '',
      spotifyUrl: ep.spotifyUrl || '',
      topics: Array.isArray(ep.topics) ? ep.topics.join('\n') : (ep.topics || ''),
      isFeatured: Boolean(ep.isFeatured)
    });
    setIsEpisodeModalOpen(true);
  };

  const handleSaveEpisode = (e) => {
    e.preventDefault();
    const topicsArray = typeof episodeFormData.topics === 'string'
      ? episodeFormData.topics.split(/[\n,]/).map(t => t.trim()).filter(Boolean)
      : [];

    const isVideo = episodeMediaType === 'video' || episodeFormData.mediaType === 'video';
    const payload = {
      number: episodeFormData.number,
      title: episodeFormData.title,
      summary: episodeFormData.summary,
      date: episodeFormData.date || 'Em breve',
      duration: episodeFormData.duration || '40 min',
      guests: episodeFormData.guests || '',
      city: episodeFormData.city || 'Santa Cruz do Sul',
      category: episodeFormData.category || 'Oktoberfest & Shows',
      coverImage: episodeFormData.coverImage || 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
      audioUrl: episodeFormData.audioUrl || (isVideo ? episodeFormData.videoUrl : 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'),
      videoUrl: episodeFormData.videoUrl || (isVideo ? episodeFormData.audioUrl : ''),
      mediaType: isVideo ? 'video' : 'audio',
      mediaFormat: isVideo ? 'mp4' : 'mp3',
      youtubeUrl: episodeFormData.youtubeUrl || '',
      spotifyUrl: episodeFormData.spotifyUrl || 'https://open.spotify.com',
      topics: topicsArray,
      isFeatured: episodeFormData.isFeatured
    };

    if (editingEpisodeId) {
      updateEpisode(editingEpisodeId, payload);
      setSuccessToast(`Episódio "${payload.title}" atualizado com sucesso!`);
    } else {
      addEpisode(payload);
      setSuccessToast(`Novo Episódio EP ${payload.number} cadastrado com sucesso!`);
    }
    setTimeout(() => setSuccessToast(''), 3000);
    setIsEpisodeModalOpen(false);
  };

  const handleDeleteEpisode = (id, title) => {
    if (window.confirm(`Tem certeza que deseja excluir o episódio "${title}"?`)) {
      deleteEpisode(id);
      setSuccessToast(`Episódio "${title}" removido com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Events Management State
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [eventCategoryFilter, setEventCategoryFilter] = useState('todos');
  const emptyEventForm = {
    title: '',
    subtitle: '',
    category: 'show',
    categoryName: 'Música & Shows',
    dateLabel: '24 de Outubro de 2026',
    time: '21:00',
    location: 'Santa Cruz do Sul',
    address: 'Centro, Santa Cruz do Sul - RS',
    city: 'Santa Cruz do Sul',
    price: 'A partir de R$ 40,00',
    isFree: false,
    sponsored: true,
    ticketUrl: '',
    whatsapp: '5551999998888',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
    videoUrl: '',
    producer: 'Produtora Cultural',
    description: ''
  };
  const [eventFormData, setEventFormData] = useState(emptyEventForm);

  // Stays Management State
  const [isStayModalOpen, setIsStayModalOpen] = useState(false);
  const [editingStayId, setEditingStayId] = useState(null);
  const [stayTypeFilter, setStayTypeFilter] = useState('todos');
  const emptyStayForm = {
    name: '',
    type: 'hotel',
    pricePerNight: 'R$ 250',
    priceNote: 'por noite',
    city: 'Santa Cruz do Sul',
    neighborhood: 'Centro',
    address: 'Rua Marechal Floriano, 100 - Centro, Santa Cruz do Sul - RS',
    distance: 'Próximo ao Túnel Verde',
    rating: 4.8,
    isPaid: true,
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
    amenities: 'Wi-Fi Fibra, Ar-Condicionado, Estacionamento, Café da Manhã',
    whatsapp: '5551999998888',
    bookingUrl: '',
    hostName: 'Atendimento de Reservas',
    tagline: 'Excelente opção de hospedagem em Santa Cruz do Sul',
    description: ''
  };
  const [stayFormData, setStayFormData] = useState(emptyStayForm);

  // Tourist Spots Management State
  const {
    touristSpots,
    addTouristSpot,
    updateTouristSpot,
    deleteTouristSpot,
    resetToDefaultTouristSpots
  } = useTouristSpots();

  const [isTouristSpotModalOpen, setIsTouristSpotModalOpen] = useState(false);
  const [editingTouristSpotId, setEditingTouristSpotId] = useState(null);
  const [touristSpotCityFilter, setTouristSpotCityFilter] = useState('todos');

  const emptyTouristSpot = {
    title: '',
    tagline: '',
    category: 'Parque Ecológico & Lazer',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    description: '',
    admission: 'Entrada Gratuita',
    address: 'Santa Cruz do Sul - RS',
    routeTip: 'Ótimo local para caminhadas, passeios em família e apreciar a natureza.',
    highlights: 'Pista de caminhada, Área verde, Fácil estacionamento',
    hasEstablishments: true,
    establishmentsNote: 'Restaurantes, quiosques e serviços no local',
    amenities: 'Restaurante & Bar, Sanitários, Água Quente Chimarrão, Estacionamento'
  };

  const [touristSpotFormData, setTouristSpotFormData] = useState(emptyTouristSpot);

  const handleOpenCreateTouristSpot = () => {
    setEditingTouristSpotId(null);
    setTouristSpotFormData(emptyTouristSpot);
    setIsTouristSpotModalOpen(true);
  };

  const handleEditTouristSpot = (spot) => {
    setEditingTouristSpotId(spot.id);
    setTouristSpotFormData({
      title: spot.title || '',
      tagline: spot.tagline || '',
      category: spot.category || 'Parque Ecológico & Lazer',
      city: spot.city || 'Santa Cruz do Sul',
      image: spot.image || '',
      description: spot.description || '',
      admission: spot.admission || 'Entrada Gratuita',
      address: spot.address || '',
      routeTip: spot.routeTip || '',
      highlights: Array.isArray(spot.highlights) ? spot.highlights.join(', ') : (spot.highlights || ''),
      hasEstablishments: Boolean(spot.hasEstablishments),
      establishmentsNote: spot.establishmentsNote || '',
      amenities: Array.isArray(spot.amenities) ? spot.amenities.join(', ') : (spot.amenities || '')
    });
    setIsTouristSpotModalOpen(true);
  };

  const handleSaveTouristSpot = (e) => {
    e.preventDefault();
    const highlightsArray = typeof touristSpotFormData.highlights === 'string'
      ? touristSpotFormData.highlights.split(/[\n,]/).map(t => t.trim()).filter(Boolean)
      : [];
    const amenitiesArray = typeof touristSpotFormData.amenities === 'string'
      ? touristSpotFormData.amenities.split(/[\n,]/).map(t => t.trim()).filter(Boolean)
      : [];

    const payload = {
      title: touristSpotFormData.title,
      tagline: touristSpotFormData.tagline,
      category: touristSpotFormData.category,
      city: touristSpotFormData.city,
      image: touristSpotFormData.image,
      description: touristSpotFormData.description,
      admission: touristSpotFormData.admission,
      address: touristSpotFormData.address,
      routeTip: touristSpotFormData.routeTip,
      highlights: highlightsArray,
      hasEstablishments: Boolean(touristSpotFormData.hasEstablishments),
      establishmentsNote: touristSpotFormData.establishmentsNote,
      amenities: amenitiesArray
    };

    if (editingTouristSpotId) {
      updateTouristSpot(editingTouristSpotId, payload);
      setSuccessToast(`Ponto turístico "${payload.title}" atualizado com sucesso!`);
    } else {
      addTouristSpot(payload);
      setSuccessToast(`Novo ponto turístico "${payload.title}" cadastrado com sucesso!`);
    }
    setIsTouristSpotModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteTouristSpot = (id, title) => {
    if (window.confirm(`Deseja realmente remover o ponto turístico "${title}"?`)) {
      deleteTouristSpot(id);
      setSuccessToast(`Ponto turístico "${title}" removido com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Theater Shows Management State
  const {
    theaterShows,
    addTheaterShow,
    updateTheaterShow,
    deleteTheaterShow,
    resetToDefaultTheaterShows
  } = useTheater();

  const [isTheaterModalOpen, setIsTheaterModalOpen] = useState(false);
  const [editingTheaterId, setEditingTheaterId] = useState(null);
  const [theaterCategoryFilter, setTheaterCategoryFilter] = useState('todos');

  const emptyTheaterForm = {
    title: '',
    category: 'Comédia Stand-Up',
    genre: 'Humor & Entretenimento',
    rating: '14 Anos',
    poster: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop',
    date: '28 de Outubro de 2026',
    time: '20h30',
    theater: 'Teatro Mauá',
    address: 'Rua Cristóvão Colombo, 366 - Centro',
    ticketPrice: 'A partir de R$ 50,00',
    ticketUrl: 'https://www.sympla.com.br',
    synopsis: '',
    cast: 'Artistas & Comediantes Convidados',
    duration: '75 min',
    badge: 'Imperdível',
    featured: false,
    sponsor: '',
    videoUrl: ''
  };

  const [theaterFormData, setTheaterFormData] = useState(emptyTheaterForm);

  const handleOpenCreateTheater = () => {
    setEditingTheaterId(null);
    setTheaterFormData(emptyTheaterForm);
    setIsTheaterModalOpen(true);
  };

  const handleEditTheater = (show) => {
    setEditingTheaterId(show.id);
    setTheaterFormData({
      title: show.title || '',
      category: show.category || 'Comédia Stand-Up',
      genre: show.genre || '',
      rating: show.rating || 'Livre',
      poster: show.poster || '',
      date: show.date || '',
      time: show.time || '20h00',
      theater: show.theater || 'Teatro Mauá',
      address: show.address || '',
      ticketPrice: show.ticketPrice || 'A partir de R$ 40,00',
      ticketUrl: show.ticketUrl || '',
      synopsis: show.synopsis || '',
      cast: show.cast || '',
      duration: show.duration || '60 min',
      badge: show.badge || 'Destaque',
      featured: Boolean(show.featured),
      sponsor: show.sponsor || '',
      videoUrl: show.videoUrl || ''
    });
    setIsTheaterModalOpen(true);
  };

  const handleSaveTheater = (e) => {
    e.preventDefault();
    const payload = {
      ...theaterFormData,
      sponsor: theaterFormData.sponsor ? theaterFormData.sponsor.trim() : ''
    };
    if (editingTheaterId) {
      updateTheaterShow(editingTheaterId, payload);
      setSuccessToast(`Espetáculo "${theaterFormData.title}" atualizado com sucesso!`);
    } else {
      addTheaterShow(payload);
      setSuccessToast(`Novo espetáculo "${theaterFormData.title}" publicado com sucesso!`);
    }
    setIsTheaterModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteTheater = (id, title) => {
    if (window.confirm(`Deseja realmente remover o espetáculo "${title}"?`)) {
      deleteTheaterShow(id);
      setSuccessToast(`Espetáculo "${title}" removido com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Lectures Management State
  const {
    lectures,
    addLecture,
    updateLecture,
    deleteLecture,
    resetToDefaults: resetLecturesToDefaults
  } = useLectures();

  const [isLectureModalOpen, setIsLectureModalOpen] = useState(false);
  const [editingLectureId, setEditingLectureId] = useState(null);

  const emptyLectureForm = {
    title: '',
    theme: '',
    slug: '',
    badge: 'Palestra Magna • Vagas Limitadas',
    date: '18 de Novembro de 2026',
    time: '19:30',
    venue: 'Auditório Central UNISC',
    address: 'Av. Independência, 2293 - Bairro Universitário',
    city: 'Santa Cruz do Sul',
    ticketPrice: 'R$ 80 (Promocional) • R$ 120 (Inteira)',
    ticketUrl: 'https://sympla.com.br',
    certificate: 'Certificado oficial de 4 horas',
    targetAudience: 'Empresários, líderes e universitários',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    synopsis: '',
    topics: '',
    speakerName: '',
    speakerRole: '',
    speakerPhoto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    speakerBio: '',
    speakerCredentials: '',
    whatsapp: '5551999887766',
    email: '',
    instagram: '',
    website: '',
    videoConviteUrl: '',
    videoConviteNote: '',
    organizer: 'Assemp & ACI Santa Cruz'
  };

  const [lectureFormData, setLectureFormData] = useState(emptyLectureForm);

  const handleOpenCreateLecture = () => {
    setEditingLectureId(null);
    setLectureFormData(emptyLectureForm);
    setIsLectureModalOpen(true);
  };

  const handleEditLecture = (lec) => {
    setEditingLectureId(lec.id);
    setLectureFormData({
      title: lec.title || '',
      theme: lec.theme || '',
      slug: lec.slug || '',
      badge: lec.badge || '',
      date: lec.date || '',
      time: lec.time || '19:30',
      venue: lec.venue || '',
      address: lec.address || '',
      city: lec.city || 'Santa Cruz do Sul',
      ticketPrice: lec.ticketPrice || '',
      ticketUrl: lec.ticketUrl || '',
      certificate: lec.certificate || '',
      targetAudience: lec.targetAudience || '',
      coverImage: lec.coverImage || '',
      synopsis: lec.synopsis || '',
      topics: Array.isArray(lec.topics) ? lec.topics.join('\n') : (lec.topics || ''),
      speakerName: lec.speakerName || '',
      speakerRole: lec.speakerRole || '',
      speakerPhoto: lec.speakerPhoto || '',
      speakerBio: lec.speakerBio || '',
      speakerCredentials: Array.isArray(lec.speakerCredentials) ? lec.speakerCredentials.join('\n') : (lec.speakerCredentials || ''),
      whatsapp: lec.speakerContact?.whatsapp || '',
      email: lec.speakerContact?.email || '',
      instagram: lec.speakerContact?.instagram || '',
      website: lec.speakerContact?.website || '',
      videoConviteUrl: lec.videoConviteUrl || '',
      videoConviteNote: lec.videoConviteNote || '',
      organizer: lec.organizer || ''
    });
    setIsLectureModalOpen(true);
  };

  const handleSaveLecture = (e) => {
    e.preventDefault();
    if (editingLectureId) {
      updateLecture(editingLectureId, lectureFormData);
      setSuccessToast(`Palestra de "${lectureFormData.speakerName}" atualizada com sucesso!`);
    } else {
      addLecture(lectureFormData);
      setSuccessToast(`Palestra de "${lectureFormData.speakerName}" cadastrada com sucesso!`);
    }
    setIsLectureModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteLecture = (id, speaker) => {
    if (window.confirm(`Deseja realmente remover a palestra de "${speaker}"?`)) {
      deleteLecture(id);
      setSuccessToast(`Palestra removida com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Social Actions Management State
  const {
    socialActions,
    addSocialAction,
    updateSocialAction,
    deleteSocialAction,
    resetToDefaults: resetSocialActionsToDefaults
  } = useSocialActions();

  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [editingSocialId, setEditingSocialId] = useState(null);

  const emptySocialForm = {
    title: '',
    shortTitle: '',
    slug: '',
    organization: '',
    cause: 'Solidariedade & Apoio Comunitário',
    urgencyLevel: 'Urgente • Participe',
    dateLabel: 'Atendimento Permanente',
    city: 'Santa Cruz do Sul',
    coverImage: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop',
    synopsis: '',
    description: '',
    requirements: '',
    howToHelp: '',
    locationPlace: 'Sede da Entidade',
    locationAddress: 'Santa Cruz do Sul - RS',
    locationSchedule: 'Segunda a Sexta-feira em horário comercial',
    phone: '',
    whatsapp: '',
    email: '',
    instagram: '',
    pixKey: '',
    videoConviteUrl: '',
    videoConviteNote: ''
  };

  const [socialFormData, setSocialFormData] = useState(emptySocialForm);

  const handleOpenCreateSocial = () => {
    setEditingSocialId(null);
    setSocialFormData(emptySocialForm);
    setIsSocialModalOpen(true);
  };

  const handleEditSocial = (act) => {
    setEditingSocialId(act.id);
    const primaryLoc = Array.isArray(act.donationLocations) && act.donationLocations[0] ? act.donationLocations[0] : {};
    setSocialFormData({
      title: act.title || '',
      shortTitle: act.shortTitle || '',
      slug: act.slug || '',
      organization: act.organization || '',
      cause: act.cause || '',
      urgencyLevel: act.urgencyLevel || '',
      dateLabel: act.dateLabel || '',
      city: act.city || 'Santa Cruz do Sul',
      coverImage: act.coverImage || '',
      synopsis: act.synopsis || '',
      description: act.description || '',
      requirements: Array.isArray(act.requirements) ? act.requirements.join('\n') : (act.requirements || ''),
      howToHelp: Array.isArray(act.howToHelp) ? act.howToHelp.join('\n') : (act.howToHelp || ''),
      locationPlace: primaryLoc.place || '',
      locationAddress: primaryLoc.address || '',
      locationSchedule: primaryLoc.schedule || '',
      phone: act.contact?.phone || primaryLoc.phone || '',
      whatsapp: act.contact?.whatsapp || primaryLoc.whatsapp || '',
      email: act.contact?.email || '',
      instagram: act.contact?.instagram || '',
      pixKey: act.pixKey || '',
      videoConviteUrl: act.videoConviteUrl || '',
      videoConviteNote: act.videoConviteNote || ''
    });
    setIsSocialModalOpen(true);
  };

  const handleSaveSocial = (e) => {
    e.preventDefault();
    if (editingSocialId) {
      updateSocialAction(editingSocialId, socialFormData);
      setSuccessToast(`Campanha "${socialFormData.title}" atualizada com sucesso!`);
    } else {
      addSocialAction(socialFormData);
      setSuccessToast(`Nova ação social "${socialFormData.title}" cadastrada com sucesso!`);
    }
    setIsSocialModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteSocial = (id, title) => {
    if (window.confirm(`Deseja realmente remover a campanha "${title}"?`)) {
      deleteSocialAction(id);
      setSuccessToast(`Campanha removida com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Agenda Top Banner Form
  const [agendaBannerFormData, setAgendaBannerFormData] = useState(agendaTopBanner || {});
  useEffect(() => {
    if (agendaTopBanner) setAgendaBannerFormData(agendaTopBanner);
  }, [agendaTopBanner]);

  // Palestras Category Top Banner Form (Prof.ª Lúcia Helena Galvão)
  const [palestrasBannerFormData, setPalestrasBannerFormData] = useState(palestrasTopBanner || {});
  useEffect(() => {
    if (palestrasTopBanner) setPalestrasBannerFormData(palestrasTopBanner);
  }, [palestrasTopBanner]);

  const handleSavePalestrasTopBanner = (e) => {
    e.preventDefault();
    updatePalestrasTopBanner(palestrasBannerFormData);
    setSuccessToast('Banner Topo da Categoria Palestras & Workshops salvo com sucesso!');
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleOpenCreateEvent = () => {
    setEditingEventId(null);
    setEventFormData(emptyEventForm);
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEventFormData({
      title: ev.title || '',
      subtitle: ev.subtitle || '',
      category: ev.category || 'show',
      categoryName: ev.categoryName || 'Música & Shows',
      dateLabel: ev.dateLabel || '',
      time: ev.time || '20:00',
      location: ev.location || '',
      address: ev.address || '',
      city: ev.city || 'Santa Cruz do Sul',
      price: ev.price || 'A partir de R$ 40,00',
      isFree: Boolean(ev.isFree),
      sponsored: Boolean(ev.sponsored),
      ticketUrl: ev.ticketUrl || '',
      whatsapp: ev.whatsapp || '5551999998888',
      coverImage: ev.coverImage || '',
      videoUrl: ev.videoUrl || '',
      producer: ev.organizer || ev.producer || '',
      description: ev.description || ''
    });
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (editingEventId) {
      updateEvent(editingEventId, eventFormData);
      setSuccessToast(`Evento "${eventFormData.title}" atualizado com sucesso!`);
    } else {
      addEvent(eventFormData);
      setSuccessToast(`Novo evento "${eventFormData.title}" publicado com página própria!`);
    }
    setIsEventModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteEvent = (id, title) => {
    if (window.confirm(`Deseja realmente excluir o evento "${title}"?`)) {
      deleteEvent(id);
      setSuccessToast(`Evento excluído da agenda.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  const handleOpenCreateStay = () => {
    setEditingStayId(null);
    setStayFormData(emptyStayForm);
    setIsStayModalOpen(true);
  };

  const handleOpenEditStay = (stay) => {
    setEditingStayId(stay.id);
    setStayFormData({
      name: stay.name || '',
      type: stay.type || 'hotel',
      pricePerNight: stay.pricePerNight || 'R$ 250',
      priceNote: stay.priceNote || 'por noite',
      city: stay.city || 'Santa Cruz do Sul',
      neighborhood: stay.neighborhood || 'Centro',
      address: stay.address || '',
      distance: stay.distance || '',
      rating: stay.rating || 4.8,
      isPaid: Boolean(stay.isPaid),
      coverImage: stay.coverImage || '',
      amenities: Array.isArray(stay.amenities) ? stay.amenities.join(', ') : stay.amenities || '',
      whatsapp: stay.whatsapp || '5551999998888',
      bookingUrl: stay.bookingUrl || '',
      hostName: stay.hostName || '',
      tagline: stay.tagline || '',
      description: stay.description || ''
    });
    setIsStayModalOpen(true);
  };

  const handleSaveStay = (e) => {
    e.preventDefault();
    if (editingStayId) {
      updateStay(editingStayId, stayFormData);
      setSuccessToast(`Hospedagem "${stayFormData.name}" atualizada com sucesso!`);
    } else {
      addStay(stayFormData);
      setSuccessToast(`Nova hospedagem "${stayFormData.name}" publicada com página própria!`);
    }
    setIsStayModalOpen(false);
    setTimeout(() => setSuccessToast(''), 3500);
  };

  const handleDeleteStay = (id, name) => {
    if (window.confirm(`Deseja realmente excluir a estadia "${name}"?`)) {
      deleteStay(id);
      setSuccessToast(`Estadia excluída com sucesso.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  const handleSaveAgendaTopBanner = (e) => {
    e.preventDefault();
    updateAgendaTopBanner(agendaBannerFormData);
    setSuccessToast('Banner Topo da Agenda salvo e atualizado com sucesso!');
    setTimeout(() => setSuccessToast(''), 3500);
  };

  // Banner Sub-tabs & Modal state
  const [bannerSubTab, setBannerSubTab] = useState('hero'); // 'hero' | 'infeed' | 'box' | 'billboard'
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBannerType, setEditingBannerType] = useState('hero'); // 'hero' | 'infeed' | 'box'
  const [editingBannerId, setEditingBannerId] = useState(null);

  const emptyHeroBanner = {
    title: '',
    titleAccent: '',
    subtitle: '',
    category: 'VIVER BEM & CULTURA',
    tagCity: 'Santa Cruz do Sul • RS',
    badge: 'GUIA OFICIAL',
    mediaType: 'video',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sun-rays-through-the-trees-of-a-green-forest-41539-large.mp4',
    poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop',
    primaryCtaText: 'Explorar Agenda',
    primaryCtaUrl: '/agenda',
    secondaryCtaText: 'Pontos Turísticos',
    secondaryCtaUrl: '/pontos-turisticos',
    sponsorTag: '',
    durationSeconds: 12,
    videoStartSeconds: 0,
    active: true
  };

  const emptyAdBanner = {
    sponsor: '',
    badge: 'Destaque Patrocinado',
    category: 'Gastronomia & Chopp',
    title: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop',
    ctaText: 'Conhecer Mais',
    ctaUrl: '/anunciantes',
    whatsapp: '5551999998888',
    whatsappMessage: 'Olá! Vi o anúncio no Portal Hoje Eu Vou.',
    active: true
  };

  const [bannerFormData, setBannerFormData] = useState(emptyHeroBanner);

  // Local state for file upload controls (Logo & Hero)
  const [logoInputType, setLogoInputType] = useState('upload'); // 'upload' | 'url'
  const [logoFileName, setLogoFileName] = useState('');
  const [isLogoDragging, setIsLogoDragging] = useState(false);

  const [heroInputType, setHeroInputType] = useState('url'); // 'upload' | 'url'
  const [heroFileName, setHeroFileName] = useState('');
  const [isHeroDragging, setIsHeroDragging] = useState(false);

  // File Upload Handlers (converts File to Base64 Data URL)
  const handleLogoFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, SVG, JPG, WebP).');
      return;
    }
    setLogoFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({
        ...prev,
        logo: e.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleHeroFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido.');
      return;
    }
    setHeroFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({
        ...prev,
        heroImage: e.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  // Banner image upload handler (for Hero poster, in-feed, box ads)
  const [bannerImgInputType, setBannerImgInputType] = useState('upload'); // 'upload' | 'url'
  const [bannerImgFileName, setBannerImgFileName] = useState('');
  const [bannerVideoInputType, setBannerVideoInputType] = useState('url');
  const [bannerVideoFileName, setBannerVideoFileName] = useState('');

  const handleBannerVideoFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      alert('Por favor, selecione um arquivo de vídeo válido (MP4, WebM, MOV).');
      return;
    }
    setBannerVideoFileName(file.name);
    const videoBlobUrl = URL.createObjectURL(file);
    setBannerFormData(prev => ({
      ...prev,
      videoUrl: videoBlobUrl
    }));
  };

  const handleBannerImgFileUpload = (file, targetField = 'poster') => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, JPG, WebP, SVG).');
      return;
    }
    setBannerImgFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setBannerFormData(prev => ({
        ...prev,
        [targetField]: e.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleMidBannerFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      updateMidBanner({ image: e.target.result });
      setSuccessToast('Imagem da Faixa Intermediária carregada com sucesso!');
      setTimeout(() => setSuccessToast(''), 3000);
    };
    reader.readAsDataURL(file);
  };

  // Portal texts editing state
  const [portalTextsForm, setPortalTextsForm] = useState(siteTexts || {});
  React.useEffect(() => {
    if (siteTexts) {
      setPortalTextsForm(siteTexts);
    }
  }, [siteTexts]);

  const handleSavePortalTexts = (e) => {
    if (e) e.preventDefault();
    updateSiteTexts(portalTextsForm);
    setSuccessToast('Textos e chamadas do portal salvos com sucesso!');
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const handleSaveBillboardSettings = () => {
    setSuccessToast('Configurações dos Banners Topo e Faixa Intermediária salvas com sucesso!');
    setTimeout(() => setSuccessToast(''), 4000);
  };

  // Pending events queue state
  const [pendingEvents, setPendingEvents] = useState([
    {
      id: 'pending-1',
      title: 'Baile Típico da Cerveja de Linha Santa Cruz',
      category: 'Oktoberfest & Tradição',
      producer: 'CTG Lanceiros de Santa Cruz',
      date: '07 de Novembro de 2026',
      location: 'Pavilhão Comunitário de Linha Santa Cruz'
    },
    {
      id: 'pending-2',
      title: 'Rock no Túnel Verde - Festival Autoral',
      category: 'Shows & Música',
      producer: 'Coletivo Som do Vale',
      date: '15 de Novembro de 2026',
      location: 'Rua Marechal Floriano (Túnel Verde)'
    }
  ]);
  const [approvedCount, setApprovedCount] = useState(EVENTS.length);

  // Initial Form Data for Advertiser Creation/Editing
  const emptyForm = {
    name: '',
    slug: '',
    segment: 'Gastronomia Germânica & Cervejaria',
    tagline: '',
    badge: 'Parceiro Oficial Respira',
    priceRange: '$$',
    heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
    logo: './logos/heilige-logo.svg',
    whatsapp: '5551999998888',
    whatsappMessage: 'Olá! Encontrei seu estabelecimento no Portal Santa Cruz e gostaria de informações sobre mesas e reservas.',
    phone: '(51) 3715-0000',
    address: 'Rua Marechal Floriano, 500 - Centro, Santa Cruz do Sul - RS',
    mapsUrl: 'https://maps.google.com/?q=Santa+Cruz+do+Sul',
    hours: 'Terça a Domingo das 18h às 23h30',
    videoId: 'fJ9rUzIMcZQ',
    videoTitle: 'Tour Virtual & Apresentação da Casa',
    videoDescription: 'Conheça o ambiente sofisticado, a gastronomia autoral e o atendimento acolhedor.',
    gallery1: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    gallery2: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
    gallery3: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop',
    about: 'Fundado com a paixão pela autenticidade e pelo convívio social de Santa Cruz do Sul, nosso espaço une o requinte da culinária contemporânea com o calor das tradições locais. Um destino obrigatório para moradores e visitantes.',
    highlight1: 'Ambiente climatizado e deck panorâmico ao ar livre',
    highlight2: 'Carta de chopes artesanais da Rota Germânica',
    highlight3: 'Cardápio assinado por chefs e produtos regionais frescos',
    highlight4: 'Atendimento e reservas personalizadas para grupos e eventos',
    spec1Name: 'Prato Principal Assinatura',
    spec1Desc: 'Cortes nobres selecionados preparados na brasa com guarnições coloniais.',
    spec2Name: 'Menu Degustação Germânico',
    spec2Desc: 'Trilogia de receitas clássicas reinterpretadas com molhos artesanais.',
    couponActive: false,
    couponCode: '',
    couponDiscount: '',
    couponDescription: '',
    couponRules: '',
    couponExpiry: ''
  };

  const [formData, setFormData] = useState(emptyForm);

  // Trigger Modal to Create
  const handleOpenCreateModal = () => {
    setEditingAdvId(null);
    setFormData(emptyForm);
    setLogoInputType('upload');
    setLogoFileName('');
    setHeroInputType('url');
    setHeroFileName('');
    setIsModalOpen(true);
  };

  // Trigger Modal to Edit
  const handleOpenEditModal = (adv) => {
    setEditingAdvId(adv.id);
    const isBase64Logo = adv.logo && adv.logo.startsWith('data:');
    setLogoInputType(isBase64Logo ? 'upload' : 'upload');
    setLogoFileName(isBase64Logo ? 'logo-personalizada.png' : '');
    const isBase64Hero = adv.heroImage && adv.heroImage.startsWith('data:');
    setHeroInputType(isBase64Hero ? 'upload' : 'url');
    setHeroFileName(isBase64Hero ? 'capa-personalizada.jpg' : '');
    setFormData({
      name: adv.name || '',
      slug: adv.slug || adv.id || '',
      segment: adv.segment || '',
      tagline: adv.tagline || '',
      badge: adv.badge || 'Parceiro Oficial',
      priceRange: adv.priceRange || '$$',
      heroImage: adv.heroImage || '',
      logo: adv.logo || '',
      whatsapp: adv.whatsapp || '',
      whatsappMessage: adv.whatsappMessage || '',
      phone: adv.phone || '',
      address: adv.address || '',
      mapsUrl: adv.mapsUrl || '',
      hours: adv.hours || '',
      videoId: adv.internalVideo?.videoId || 'fJ9rUzIMcZQ',
      videoTitle: adv.internalVideo?.title || '',
      videoDescription: adv.internalVideo?.description || '',
      gallery1: adv.gallery?.[0] || adv.heroImage || '',
      gallery2: adv.gallery?.[1] || '',
      gallery3: adv.gallery?.[2] || '',
      about: adv.about || '',
      highlight1: adv.highlights?.[0] || '',
      highlight2: adv.highlights?.[1] || '',
      highlight3: adv.highlights?.[2] || '',
      highlight4: adv.highlights?.[3] || '',
      spec1Name: adv.specialties?.[0]?.name || '',
      spec1Desc: adv.specialties?.[0]?.desc || '',
      spec2Name: adv.specialties?.[1]?.name || '',
      spec2Desc: adv.specialties?.[1]?.desc || '',
      couponActive: Boolean(adv.coupon?.active ?? adv.coupon?.code),
      couponCode: adv.coupon?.code || '',
      couponDiscount: adv.coupon?.discount || '',
      couponDescription: adv.coupon?.description || '',
      couponRules: adv.coupon?.rules || '',
      couponExpiry: adv.coupon?.expiry || ''
    });
    setIsModalOpen(true);
  };

  // Handle Form Submission (Create or Update)
  const handleSaveAdvertiser = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const cleanSlug = (formData.slug || formData.name || 'anunciante')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9-_]/g, '-')
      .replace(/--+/g, '-')
      .replace(/(^-|-$)/g, '');

    const formattedPayload = {
      name: formData.name,
      slug: cleanSlug,
      segment: formData.segment,
      tagline: formData.tagline || 'Experiência exclusiva em Santa Cruz do Sul',
      badge: formData.badge || 'Parceiro Oficial',
      priceRange: formData.priceRange,
      heroImage: formData.heroImage,
      logo: formData.logo || formData.heroImage,
      whatsapp: formData.whatsapp,
      whatsappMessage: formData.whatsappMessage,
      phone: formData.phone,
      address: formData.address,
      mapsUrl: formData.mapsUrl,
      hours: formData.hours,
      internalVideo: {
        videoId: formData.videoId,
        title: formData.videoTitle,
        description: formData.videoDescription,
        thumbnail: formData.heroImage
      },
      gallery: [formData.gallery1, formData.gallery2, formData.gallery3].filter(Boolean),
      about: formData.about,
      highlights: [formData.highlight1, formData.highlight2, formData.highlight3, formData.highlight4].filter(Boolean),
      specialties: [
        { name: formData.spec1Name, desc: formData.spec1Desc },
        { name: formData.spec2Name, desc: formData.spec2Desc }
      ].filter(s => s.name),
      coupon: formData.couponActive && formData.couponCode ? {
        active: true,
        code: formData.couponCode.toUpperCase().trim(),
        discount: formData.couponDiscount || 'Benefício Exclusivo',
        description: formData.couponDescription || 'Desconto exclusivo para visitantes do portal.',
        rules: formData.couponRules || 'Apresente este código no estabelecimento ou via WhatsApp.',
        expiry: formData.couponExpiry || 'Válido por tempo limitado'
      } : null
    };

    if (editingAdvId) {
      updateAdvertiser(editingAdvId, formattedPayload);
      setSuccessToast(`Página de "${formData.name}" atualizada com sucesso!`);
    } else {
      const created = addAdvertiser(formattedPayload);
      setSuccessToast(`Novo anunciante "${created.name}" criado com sucesso! Página publicada.`);
    }

    setIsModalOpen(false);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  // Handle Delete Advertiser
  const handleDeleteAdvertiser = (id, name) => {
    if (window.confirm(`Tem certeza que deseja remover o anunciante "${name}" e despublicar sua página dedicada?`)) {
      deleteAdvertiser(id);
      setSuccessToast(`Anunciante "${name}" removido.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  // Event approval
  const handleApproveEvent = (id) => {
    setPendingEvents(pendingEvents.filter(e => e.id !== id));
    setApprovedCount(prev => prev + 1);
    setSuccessToast('Evento aprovado e publicado na Agenda Oficial!');
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const handleRejectEvent = (id) => {
    setPendingEvents(pendingEvents.filter(e => e.id !== id));
    setSuccessToast('Evento recusado.');
    setTimeout(() => setSuccessToast(''), 3000);
  };

  // Filter advertisers
  const filteredAdvertisers = advertisers.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.segment.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Total stats calculation
  // Banner Handlers
  const handleOpenCreateBanner = (type = 'hero') => {
    setEditingBannerType(type);
    setEditingBannerId(null);
    setBannerImgInputType('upload');
    setBannerImgFileName('');
    if (type === 'hero') {
      setBannerFormData(emptyHeroBanner);
    } else {
      setBannerFormData({
        ...emptyAdBanner,
        badge: type === 'box' ? 'Caixa de Publicidade' : 'Destaque Patrocinado'
      });
    }
    setIsBannerModalOpen(true);
  };

  const handleOpenEditBanner = (type, item) => {
    setEditingBannerType(type);
    setEditingBannerId(item.id);
    const isHeroVideo = type === 'hero' && (item.mediaType === 'video' || (!item.mediaType && item.videoUrl));
    const imgUrl = type === 'hero' ? (isHeroVideo ? '' : item.poster) : item.image;
    const isBase64 = imgUrl && imgUrl.startsWith('data:');
    setBannerImgInputType(isBase64 ? 'upload' : 'url');
    setBannerImgFileName(isBase64 ? 'imagem-salva.png' : '');
    if (type === 'hero') {
      const isVideo = isHeroVideo;
      setBannerFormData({
        title: item.title || '',
        titleAccent: item.titleAccent || '',
        subtitle: item.subtitle || '',
        category: item.category || 'VIVER BEM & CULTURA',
        tagCity: item.tagCity || 'Santa Cruz do Sul • RS',
        badge: item.badge || 'GUIA OFICIAL',
        mediaType: isVideo ? 'video' : 'image',
        videoUrl: isVideo ? (item.videoUrl || '') : '',
        poster: isVideo ? '' : (item.poster || ''),
        primaryCtaText: item.primaryCta?.text || 'Explorar',
        primaryCtaUrl: item.primaryCta?.url || '/agenda',
        secondaryCtaText: item.secondaryCta?.text || '',
        secondaryCtaUrl: item.secondaryCta?.url || '',
        sponsorTag: item.sponsorTag || '',
        durationSeconds: item.durationSeconds || item.duration || 12,
        videoStartSeconds: item.videoStartSeconds || 0,
        active: item.active !== false
      });
    } else {
      setBannerFormData({
        sponsor: item.sponsor || '',
        badge: item.badge || 'Publicidade',
        category: item.category || 'Gastronomia',
        title: item.title || '',
        description: item.description || '',
        image: item.image || '',
        ctaText: item.ctaText || 'Saiba Mais',
        ctaUrl: item.ctaUrl || item.internalUrl || '/anunciantes',
        whatsapp: item.whatsapp || '',
        whatsappMessage: item.whatsappMessage || '',
        active: item.active !== false
      });
    }
    setIsBannerModalOpen(true);
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    if (editingBannerType === 'hero') {
      const isVideo = bannerFormData.mediaType === 'video';
      const effectivePoster = isVideo ? '' : (bannerFormData.poster || '');

      const payload = {
        title: bannerFormData.title,
        titleAccent: bannerFormData.titleAccent,
        subtitle: bannerFormData.subtitle,
        category: bannerFormData.category,
        tagCity: bannerFormData.tagCity,
        badge: bannerFormData.badge,
        mediaType: isVideo ? 'video' : 'image',
        videoUrl: isVideo ? (bannerFormData.videoUrl || '') : '',
        poster: effectivePoster,
        primaryCta: {
          text: bannerFormData.primaryCtaText || 'Saiba Mais',
          url: bannerFormData.primaryCtaUrl || '/agenda',
          isInternal: true
        },
        secondaryCta: bannerFormData.secondaryCtaText ? {
          text: bannerFormData.secondaryCtaText,
          url: bannerFormData.secondaryCtaUrl || '/pontos-turisticos',
          isInternal: true
        } : null,
        sponsorTag: bannerFormData.sponsorTag || null,
        durationSeconds: Math.max(3, Number(bannerFormData.durationSeconds) || 12),
        videoStartSeconds: isVideo ? Math.max(0, parseInt(bannerFormData.videoStartSeconds, 10) || 0) : 0,
        active: bannerFormData.active
      };

      if (editingBannerId) {
        updateHeroSlide(editingBannerId, payload);
        setSuccessToast(`Banner Hero "${bannerFormData.title}" atualizado com sucesso!`);
      } else {
        addHeroSlide(payload);
        setSuccessToast(`Novo Banner Hero adicionado com sucesso ao carrossel!`);
      }
    } else if (editingBannerType === 'infeed') {
      const payload = {
        sponsor: bannerFormData.sponsor,
        badge: bannerFormData.badge,
        category: bannerFormData.category,
        title: bannerFormData.title,
        description: bannerFormData.description,
        image: bannerFormData.image,
        ctaText: bannerFormData.ctaText,
        ctaUrl: bannerFormData.ctaUrl,
        internalUrl: bannerFormData.ctaUrl?.startsWith('/') ? bannerFormData.ctaUrl : null,
        whatsapp: bannerFormData.whatsapp,
        whatsappMessage: bannerFormData.whatsappMessage,
        active: bannerFormData.active
      };

      if (editingBannerId) {
        updateInFeedAd(editingBannerId, payload);
        setSuccessToast(`Destaque Patrocinado atualizado!`);
      } else {
        addInFeedAd(payload);
        setSuccessToast(`Novo Destaque Patrocinado publicado no feed!`);
      }
    } else if (editingBannerType === 'box') {
      const payload = {
        sponsor: bannerFormData.sponsor,
        badge: bannerFormData.badge,
        category: bannerFormData.category,
        title: bannerFormData.title,
        description: bannerFormData.description,
        image: bannerFormData.image,
        ctaText: bannerFormData.ctaText,
        ctaUrl: bannerFormData.ctaUrl,
        whatsapp: bannerFormData.whatsapp,
        whatsappMessage: bannerFormData.whatsappMessage,
        active: bannerFormData.active
      };

      if (editingBannerId) {
        updateBoxAd(editingBannerId, payload);
        setSuccessToast(`Caixa de Publicidade atualizada!`);
      } else {
        addBoxAd(payload);
        setSuccessToast(`Nova Caixa de Publicidade adicionada!`);
      }
    }

    setIsBannerModalOpen(false);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const handleDeleteBanner = (type, id, title) => {
    if (window.confirm(`Tem certeza que deseja excluir o banner "${title || id}"?`)) {
      if (type === 'hero') deleteHeroSlide(id);
      else if (type === 'infeed') deleteInFeedAd(id);
      else if (type === 'box') deleteBoxAd(id);
      setSuccessToast(`Banner excluído.`);
      setTimeout(() => setSuccessToast(''), 3000);
    }
  };

  const handleToggleBannerActive = (type, id, currentActive) => {
    const next = !currentActive;
    if (type === 'hero') updateHeroSlide(id, { active: next });
    else if (type === 'infeed') updateInFeedAd(id, { active: next });
    else if (type === 'box') updateBoxAd(id, { active: next });
    setSuccessToast(`Status do banner alterado para: ${next ? 'Ativo no ar' : 'Pausado/Oculto'}`);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const getActiveModule = () => {
    if (['events', 'theater', 'lectures', 'socialActions'].includes(activeTab)) return 'agenda';
    if (['advertisers', 'banners', 'stays'].includes(activeTab)) return 'comercial';
    if (['touristSpots', 'podcast'].includes(activeTab)) return 'guia';
    return 'agenda';
  };

  const activeModule = getActiveModule();

  const handleSelectModule = (modId) => {
    if (modId === 'agenda') {
      if (!['events', 'theater', 'lectures', 'socialActions'].includes(activeTab)) {
        setActiveTab('events');
      }
    } else if (modId === 'comercial') {
      if (!['advertisers', 'banners', 'stays'].includes(activeTab)) {
        setActiveTab('advertisers');
      }
    } else if (modId === 'guia') {
      if (!['touristSpots', 'podcast'].includes(activeTab)) {
        setActiveTab('touristSpots');
      }
    }
  };

  const totalViews = Object.values(stats).reduce((acc, curr) => acc + (curr.views || 0), 184920);
  const totalWhatsappLeads = Object.values(stats).reduce((acc, curr) => acc + (curr.whatsappClicks || 0), 1140);

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen text-slate-900 pb-24 selection:bg-[#FF6D00] selection:text-white">
      {/* 1. Header Masthead - Respira Studio Brand Credit */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link to="/" title="Ir para o Portal Hoje Eu Vou.">
                <img src="./hoje-eu-vou-logo.png" alt="Hoje Eu Vou." className="h-10 sm:h-12 w-auto object-contain" />
              </Link>
              <div className="h-10 w-px bg-slate-200 hidden sm:block" />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF6D00]" />
                    Respira Comunicação • Backoffice Oficial
                  </span>
                  <span className="text-xs text-slate-300">•</span>
                  <span className="text-xs text-slate-500 font-medium">Santa Cruz do Sul - RS</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950">
                  Painel de Gestão, Banners &amp; Conteúdos
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors shadow-2xs"
                title="Abrir o Portal Público em nova aba"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                <span>Ver Portal ao Vivo</span>
              </Link>

              <button
                onClick={() => setIsBrandModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
                title="Configurar Marca do Portal"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Marca: {activeBrand.name}</span>
              </button>

              <button
                onClick={() => {
                  if (activeTab === 'events') handleOpenCreateEvent();
                  else if (activeTab === 'stays') handleOpenCreateStay();
                  else if (activeTab === 'banners') handleOpenCreateBanner(bannerSubTab === 'billboard' ? 'hero' : bannerSubTab);
                  else if (activeTab === 'podcast') handleOpenCreateEpisode();
                  else if (activeTab === 'touristSpots') handleOpenCreateTouristSpot();
                  else if (activeTab === 'theater') handleOpenCreateTheater();
                  else if (activeTab === 'lectures') handleOpenCreateLecture();
                  else if (activeTab === 'socialActions') handleOpenCreateSocial();
                  else handleOpenCreateModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {activeTab === 'events' ? '+ Novo Evento Pago' :
                   activeTab === 'stays' ? '+ Nova Estadia' :
                   activeTab === 'banners' ? '+ Novo Banner' :
                   activeTab === 'podcast' ? '+ Novo Episódio' :
                   activeTab === 'touristSpots' ? '+ Novo Ponto Turístico' :
                   activeTab === 'theater' ? '+ Novo Espetáculo' :
                   activeTab === 'lectures' ? '+ Nova Palestra' :
                   activeTab === 'socialActions' ? '+ Nova Ação Social' :
                   '+ Novo Anunciante'}
                </span>
              </button>
            </div>
          </div>

          {/* Navegação Modular Descomplicada: Módulos Principais + Abas Ativas */}
          <div className="mt-5 pt-3 border-t border-slate-100 flex flex-col gap-3">
            {/* Nível 1: Seletor de Módulos (Macro-áreas do Portal) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-2xl bg-slate-100/90 border border-slate-200/80 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleSelectModule('agenda')}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                    activeModule === 'agenda'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Calendar className={`w-3.5 h-3.5 ${activeModule === 'agenda' ? 'text-[#FF6D00]' : 'text-slate-400'}`} />
                  <span>Programação &amp; Agenda</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${activeModule === 'agenda' ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'}`}>
                    {events.length + theaterShows.length + lectures.length + socialActions.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectModule('comercial')}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                    activeModule === 'comercial'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Building2 className={`w-3.5 h-3.5 ${activeModule === 'comercial' ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>Comercial &amp; Mídia</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${activeModule === 'comercial' ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'}`}>
                    {advertisers.length + stays.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectModule('guia')}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                    activeModule === 'guia'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Compass className={`w-3.5 h-3.5 ${activeModule === 'guia' ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>Guia &amp; Conteúdo</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${activeModule === 'guia' ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'}`}>
                    {touristSpots.length + episodes.length}
                  </span>
                </button>
              </div>

              <span className="text-[11px] font-semibold text-slate-400 hidden lg:inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Backoffice Hoje Eu Vou • Modo Ativo
              </span>
            </div>

            {/* Nível 2: Abas Contextuais do Módulo Selecionado (Espaçosas e sem acavalar) */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pt-1">
              {activeModule === 'agenda' && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('events')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'events'
                        ? 'bg-[#FF6D00] text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Eventos &amp; Shows ({events.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('theater')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'theater'
                        ? 'bg-[#FF6D00] text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>Peças &amp; Espetáculos ({theaterShows.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('lectures')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'lectures'
                        ? 'bg-[#FF6D00] text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Presentation className="w-3.5 h-3.5" />
                    <span>Palestras &amp; Workshops ({lectures.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('socialActions')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'socialActions'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <HeartHandshake className="w-3.5 h-3.5" />
                    <span>Ações Sociais ({socialActions.length})</span>
                  </button>
                </>
              )}

              {activeModule === 'comercial' && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('advertisers')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'advertisers'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Anunciantes &amp; Vitrine ({advertisers.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('banners')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'banners'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Banners Hero &amp; Publicidade</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('stays')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'stays'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Estadia &amp; Hospedagem ({stays.length})</span>
                  </button>
                </>
              )}

              {activeModule === 'guia' && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('touristSpots')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'touristSpots'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Trees className="w-3.5 h-3.5" />
                    <span>Pontos Turísticos &amp; Roteiros ({touristSpots.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('podcast')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                      activeTab === 'podcast'
                        ? 'bg-[#FF6D00] text-white shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5" />
                    <span>Podcast Hoje Eu Vou ({episodes.length})</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-medium">{successToast}</span>
        </div>
      )}

      {/* Main Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pageviews Estimados</span>
              <Eye className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{totalViews.toLocaleString('pt-BR')}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">+24.8%</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Média de 6.100 acessos/dia em Santa Cruz</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Leads WhatsApp</span>
              <div className="w-4 h-4 text-emerald-600">
                <WhatsAppIcon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-800">{totalWhatsappLeads.toLocaleString('pt-BR')}</span>
              <span className="text-xs font-medium text-slate-400">cliques diretos</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Conversão para reservas em anunciantes</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Páginas de Anunciantes</span>
              <Building2 className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{advertisers.length}</span>
              <span className="text-xs font-medium text-slate-500">ativas no ar</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Com tour em vídeo e reserva via Whats</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Eventos Aprovados</span>
              <Calendar className="w-4 h-4 text-blue-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{approvedCount}</span>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                {pendingEvents.length} pendentes
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Shows, Oktoberfest e feiras culturais</p>
          </div>
        </div>

        {/* TAB 1: ANUNCIANTES & PÁGINAS DEDICADAS */}
        {activeTab === 'advertisers' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Estabelecimentos & Páginas Comerciais Publicadas
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cada anunciante tem sua própria URL exclusiva (<code className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">/anunciante/:id</code>), galeria de fotos, vídeo tour e botão de reserva no WhatsApp.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Buscar anunciante..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs w-48 sm:w-64 focus:outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700"
                    />
                  </div>

                  <button
                    onClick={handleOpenCreateModal}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Novo Anunciante</span>
                  </button>
                </div>
              </div>

              {/* Advertisers List */}
              <div className="divide-y divide-slate-100 mt-2">
                {filteredAdvertisers.map((adv) => {
                  const advStat = stats[adv.id] || { views: 240, whatsappClicks: 18 };
                  const whatsappTestUrl = `https://api.whatsapp.com/send?phone=${adv.whatsapp}&text=${encodeURIComponent(adv.whatsappMessage || 'Olá! Vi o anúncio no Portal Santa Cruz.')}`;

                  return (
                    <div
                      key={adv.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 p-3 rounded-2xl transition-all border border-transparent hover:border-slate-200"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {/* Dual Media: Client Logo + Cover Photo */}
                        <div className="relative shrink-0">
                          <img
                            src={adv.heroImage}
                            alt={adv.name}
                            className="w-20 h-16 rounded-xl object-cover border border-slate-200"
                          />
                          {adv.logo && (
                            <div className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-lg bg-white p-0.5 shadow-md border border-slate-200 flex items-center justify-center overflow-hidden">
                              <img
                                src={adv.logo}
                                alt={`Logo ${adv.name}`}
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-bold text-slate-900 truncate">
                              {adv.name}
                            </h3>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                              {adv.badge}
                            </span>
                            {adv.isCustom && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                Criado no Painel
                              </span>
                            )}
                            {adv.coupon?.code && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-[#FF6D00] border border-orange-200 flex items-center gap-1">
                                <Ticket className="w-2.5 h-2.5" />
                                <span>Cupom: {adv.coupon.code} ({adv.coupon.discount || 'Ativo'})</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {adv.segment} • {adv.address.split('-')[0]}
                          </p>
                          <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1 flex-wrap">
                            <span className="flex items-center gap-1 font-medium text-slate-600">
                              <Eye className="w-3 h-3 text-slate-400" />
                              {advStat.views} views
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="flex items-center gap-1 text-[#1B6355] font-semibold">
                              <WhatsAppIcon className="w-3 h-3 text-[#1B6355]" />
                              {advStat.whatsappClicks} leads WhatsApp
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="flex items-center gap-1 text-slate-500">
                              <Video className="w-3 h-3 text-[#FF6D00]" />
                              Tour em Vídeo
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 self-end md:self-center">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200/60 text-[#FF6D00] text-[11px] font-mono">
                          <span className="truncate max-w-[150px] sm:max-w-[200px]">hjeuvou.com.br/{adv.slug || adv.id}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/${adv.slug || adv.id}`);
                              setSuccessToast(`Link direto copiado: /${adv.slug || adv.id}`);
                              setTimeout(() => setSuccessToast(''), 3000);
                            }}
                            title="Copiar URL única"
                            className="hover:text-black cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>

                        <a
                          href={whatsappTestUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                          title="Testar Link Direto do WhatsApp"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="hidden sm:inline">WhatsApp</span>
                        </a>

                        <Link
                          to={`/${adv.slug || adv.id}`}
                          target="_blank"
                          className="p-2 rounded-lg text-slate-600 hover:text-[#FF6D00] hover:bg-slate-100 transition-colors border border-slate-200"
                          title="Abrir Página Pública Oficial"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleOpenEditModal(adv)}
                          className="px-2.5 py-1.5 rounded-lg text-slate-700 hover:text-[#FF6D00] hover:bg-slate-100 transition-colors border border-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          title="Customizar Slug e Conteúdo da Página do Cliente"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Editar / Slug</span>
                        </button>

                        <button
                          onClick={() => handleDeleteAdvertiser(adv.id, adv.name)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border border-slate-200"
                          title="Excluir Anunciante"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reset to defaults helper */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>Total de anunciantes: {advertisers.length} parceiros</span>
                <button
                  onClick={() => {
                    if (window.confirm('Deseja restaurar a lista padrão original de anunciantes?')) {
                      resetToDefaultAdvertisers();
                      setSuccessToast('Anunciantes restaurados para a lista oficial padrão.');
                      setTimeout(() => setSuccessToast(''), 3000);
                    }
                  }}
                  className="text-slate-500 hover:text-slate-800 underline transition-colors"
                >
                  Restaurar lista padrão de demonstração
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GESTÃO DE EVENTOS & PÁGINAS PAGAS */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF6D00]">
                      Controle Oficial de Eventos
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                    Eventos da Agenda &amp; Páginas Pagas
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Todos os eventos cadastrados possuem sua própria página (<code className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">/evento/:id</code>). Marque como <strong>Evento Pago Oficial</strong> para destacar com badge dourado e link direto de ingressos.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleOpenCreateEvent}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm hover:shadow transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Novo Evento Pago</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {[
                  { id: 'todos', label: 'Todos os Eventos' },
                  { id: 'pagos', label: '★ Somente Pagos / Patrocinados' },
                  { id: 'show', label: 'Música & Shows' },
                  { id: 'oktoberfest', label: 'Oktoberfest' },
                  { id: 'esportes', label: 'Esportes' },
                  { id: 'cultura', label: 'Cultura & Teatro' },
                  { id: 'gratuitos', label: 'Rolê Free (Gratuitos)' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setEventCategoryFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                      eventCategoryFilter === f.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Events List */}
              <div className="divide-y divide-slate-100">
                {events
                  .filter(ev => {
                    if (eventCategoryFilter === 'pagos') return Boolean(ev.sponsored);
                    if (eventCategoryFilter === 'gratuitos') return Boolean(ev.isFree);
                    if (eventCategoryFilter !== 'todos') return ev.category === eventCategoryFilter;
                    return true;
                  })
                  .map((ev) => (
                    <div
                      key={ev.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 p-3 rounded-2xl transition-all"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img
                          src={ev.coverImage}
                          alt={ev.title}
                          className="w-20 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {ev.sponsored ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#FF6D00] text-white shadow-xs flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                <span>Evento Pago Oficial</span>
                              </span>
                            ) : ev.isFree ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Entrada Franca
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                                Programação
                              </span>
                            )}
                            <span className="text-[11px] text-slate-500 font-semibold">{ev.categoryName || ev.category}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-xs text-slate-500 font-medium">{ev.dateLabel}</span>
                          </div>

                          <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                            {ev.title}
                          </h4>

                          <p className="text-xs text-slate-500 flex items-center gap-2">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-400 shrink-0" /> {ev.location}</span>
                            <span>•</span>
                            <span className="text-slate-700 font-semibold">{ev.price}</span>
                            {ev.ticketUrl && (
                              <span className="text-emerald-700 text-[11px] font-bold">✓ Ingressos Disponíveis</span>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                        <button
                          onClick={() => toggleSponsoredEvent(ev.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                            ev.sponsored
                              ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                          title="Clique para ativar/desativar status de evento pago"
                        >
                          {ev.sponsored ? '★ Pago (Ativo)' : '☆ Tornar Pago'}
                        </button>

                        <Link
                          to={`/evento/${ev.id}`}
                          target="_blank"
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                          title="Ver página dedicada do evento"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Página</span>
                        </Link>

                        <button
                          onClick={() => handleOpenEditEvent(ev)}
                          className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200"
                          title="Editar Evento"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteEvent(ev.id, ev.title)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border border-slate-200"
                          title="Excluir Evento"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GESTÃO DE ESTADIA & HOSPEDAGEM (HOTÉIS, POUSADAS, AIRBNB) */}
        {activeTab === 'stays' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF6D00]">
                      Guia de Estadia &amp; Hospedagem Oficial
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                    Hotéis, Pousadas, Cabanas &amp; Anúncios Airbnb
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cada anúncio de estadia possui sua página própria dedicada (<code className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">/estadia/:id</code>) com fotos, comodidades, valor da diária e botão de reserva no WhatsApp/Airbnb.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleOpenCreateStay}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm hover:shadow transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Nova Estadia / Hospedagem</span>
                  </button>
                </div>
              </div>

              {/* Type Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {[
                  { id: 'todos', label: 'Todas as Estadias' },
                  { id: 'pagos', label: '★ Anúncios Pagos / Verificados' },
                  { id: 'hotel', label: 'Hotéis' },
                  { id: 'pousada', label: 'Pousadas' },
                  { id: 'airbnb', label: 'Airbnb & Lofts' },
                  { id: 'cabana', label: 'Cabanas de Charme' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setStayTypeFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                      stayTypeFilter === f.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Stays List */}
              <div className="divide-y divide-slate-100">
                {stays
                  .filter(s => {
                    if (stayTypeFilter === 'pagos') return Boolean(s.isPaid);
                    if (stayTypeFilter !== 'todos') return s.type === stayTypeFilter;
                    return true;
                  })
                  .map((stay) => (
                    <div
                      key={stay.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 p-3 rounded-2xl transition-all"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img
                          src={stay.coverImage}
                          alt={stay.name}
                          className="w-20 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {stay.isPaid && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#FF6D00] text-white shadow-xs flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                <span>Anúncio Pago</span>
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 text-white">
                              {stay.typeName || stay.type}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{stay.neighborhood}, {stay.city}</span>
                            </span>
                            {stay.rating && (
                              <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5">
                                ★ {stay.rating}
                              </span>
                            )}
                          </div>

                          <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                            {stay.name}
                          </h4>

                          <p className="text-xs text-slate-500 flex items-center gap-2">
                            <span className="text-[#FF6D00] font-black">{stay.pricePerNight}</span>
                            <span className="text-slate-400">{stay.priceNote}</span>
                            {stay.distance && (
                              <>
                                <span>•</span>
                                <span className="text-emerald-700">{stay.distance}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                        <button
                          onClick={() => togglePaidStay(stay.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                            stay.isPaid
                              ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                          title="Clique para ativar/desativar status de anúncio pago"
                        >
                          {stay.isPaid ? '★ Pago (Ativo)' : '☆ Tornar Pago'}
                        </button>

                        <Link
                          to={`/estadia/${stay.id}`}
                          target="_blank"
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                          title="Ver página dedicada da hospedagem"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Página</span>
                        </Link>

                        <button
                          onClick={() => handleOpenEditStay(stay)}
                          className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200"
                          title="Editar Estadia"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteStay(stay.id, stay.name)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border border-slate-200"
                          title="Excluir Estadia"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GESTÃO COMPLETA DE BANNERS, VÍDEOS & PUBLICIDADE */}
        {activeTab === 'banners' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header with Sub-tabs and Action Button */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF6D00]">
                      CMS Criativo Respira • Controle Total de Mídia
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Gerenciador de Banners, Vídeos &amp; Publicidade
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Adicione, edite, pause ou remova textos, imagens e vídeos do carrossel principal, destaques patrocinados e caixas de anúncio.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => handleOpenCreateBanner(bannerSubTab === 'billboard' ? 'hero' : bannerSubTab)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm hover:shadow transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {bannerSubTab === 'hero' ? '+ Novo Banner Hero' :
                       bannerSubTab === 'infeed' ? '+ Novo Destaque Patrocinado' :
                       bannerSubTab === 'box' ? '+ Nova Caixa de Publicidade' : '+ Novo Banner'}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm('Deseja restaurar todos os banners originais de demonstração?')) {
                        resetBannersToDefaults();
                        setSuccessToast('Banners restaurados para os padrões originais com sucesso.');
                        setTimeout(() => setSuccessToast(''), 3000);
                      }
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
                    title="Restaurar lista original de banners"
                  >
                    Restaurar Originais
                  </button>
                </div>
              </div>

              {/* Sub-Tabs Selector */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-slate-100">
                <button
                  onClick={() => setBannerSubTab('hero')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'hero'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Carrossel Hero ({heroSlides.length})</span>
                </button>

                <button
                  onClick={() => setBannerSubTab('infeed')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'infeed'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>Destaques Patrocinados ({inFeedAds.length})</span>
                </button>

                <button
                  onClick={() => setBannerSubTab('box')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'box'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Caixas de Publicidade ({boxAds.length})</span>
                </button>

                <button
                  onClick={() => setBannerSubTab('billboard')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'billboard'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>Super Billboard &amp; Faixa</span>
                </button>

                <button
                  onClick={() => setBannerSubTab('texts')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'texts'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>Textos do Portal</span>
                </button>

                <button
                  onClick={() => setBannerSubTab('agenda_banner')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    bannerSubTab === 'agenda_banner'
                      ? 'bg-[#FF6D00] text-white shadow-xs'
                      : 'bg-orange-50/60 hover:bg-orange-100 text-orange-950 border border-orange-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Banner Topo da Agenda</span>
                </button>
              </div>

              {/* 1. SUB-TAB: HERO SLIDES (VÍDEOS & IMAGENS DO CARROSSEL) */}
              {bannerSubTab === 'hero' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                    <span>
                      Exibindo <strong>{heroSlides.length}</strong> slides cadastrados no carrossel da página inicial.
                    </span>
                    <span className="text-[11px] text-[#FF6D00] font-semibold">
                      Suporta vídeos MP4/Streaming ou fotos estáticas em alta definição
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {heroSlides.map((slide, idx) => (
                      <div
                        key={slide.id}
                        className={`rounded-2xl border transition-all overflow-hidden p-5 flex flex-col justify-between space-y-4 ${
                          slide.active !== false 
                            ? 'bg-white border-slate-200 shadow-xs hover:border-[#FF6D00]' 
                            : 'bg-slate-50/80 border-slate-200/60 opacity-60'
                        }`}
                      >
                        <div>
                          {/* Top Meta & Active Switch (Anti-Collision Responsive) */}
                          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
                            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                              <span className="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                                0{idx + 1}
                              </span>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6D00] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200 shrink-0">
                                {slide.category}
                              </span>
                              {slide.mediaType === 'video' && slide.videoUrl ? (
                                getYouTubeId(slide.videoUrl) ? (
                                  <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold border border-red-200 flex items-center gap-1 shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block animate-pulse" /> YouTube
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200 flex items-center gap-1 shrink-0">
                                    <Video className="w-3 h-3" /> MP4
                                  </span>
                                )
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold border border-slate-200 flex items-center gap-1 shrink-0">
                                  <Image className="w-3 h-3 text-[#FF6D00]" /> Imagem Dinâmica
                                </span>
                              )}
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono font-bold border border-slate-200 inline-flex items-center gap-1 shrink-0" title="Tempo de exibição deste slide">
                                <Clock className="w-3 h-3 text-slate-400" />
                                <span>{slide.durationSeconds || 12}s</span>
                              </span>
                              {slide.mediaType === 'video' && slide.videoUrl && Number(slide.videoStartSeconds) > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-mono font-bold border border-amber-200 shrink-0" title="Ponto de partida / início do vídeo">
                                  Start: {slide.videoStartSeconds}s
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleBannerActive('hero', slide.id, slide.active !== false)}
                              className={`px-3 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 transition-colors shrink-0 cursor-pointer ${
                                slide.active !== false
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                              }`}
                              title="Clique para pausar ou reativar este slide"
                            >
                              <span>{slide.active !== false ? '● No Ar' : '○ Pausado'}</span>
                            </button>
                          </div>

                          {/* Media Thumbnail */}
                          <div className="relative aspect-video w-full rounded-xl overflow-hidden mt-3 bg-slate-900">
                            <img src={slide.poster} alt={slide.title} className="w-full h-full object-cover" />
                            {slide.mediaType === 'video' && slide.videoUrl && (
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                                  <Play className="w-4 h-4 fill-current ml-0.5" />
                                </div>
                              </div>
                            )}
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-mono">
                              {slide.tagCity}
                            </span>
                          </div>

                          {/* Content */}
                          <div className="mt-3 space-y-1">
                            <h4 className="text-base font-bold text-slate-900 leading-snug">
                              {slide.title} <span className="text-[#FF6D00] font-normal">{slide.titleAccent}</span>
                            </h4>
                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                              {slide.subtitle}
                            </p>
                          </div>

                          {/* CTA Info */}
                          <div className="mt-3 pt-2 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
                            <span>Botão: <strong className="text-slate-700">{slide.primaryCta?.text || 'Explorar'}</strong></span>
                            <span className="text-[11px] font-mono text-slate-400 truncate max-w-[150px]">{slide.primaryCta?.url}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditBanner('hero', slide)}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Editar</span>
                          </button>
                          <button
                            onClick={() => handleDeleteBanner('hero', slide.id, slide.title)}
                            className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Excluir</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. SUB-TAB: DESTAQUES PATROCINADOS (IN-FEED NATIVE) */}
              {bannerSubTab === 'infeed' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                    <span>
                      Exibindo <strong>{inFeedAds.length}</strong> destaques patrocinados inseridos nativamente no feed de eventos da Home.
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                      Identificação visual padronizada com a marca
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {inFeedAds.map((ad) => (
                      <div
                        key={ad.id}
                        className={`rounded-2xl border transition-all overflow-hidden p-5 flex flex-col justify-between space-y-4 ${
                          ad.active !== false 
                            ? 'bg-white border-slate-200 shadow-xs hover:border-slate-400' 
                            : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase">
                                {ad.badge || 'Patrocinado'}
                              </span>
                              <span className="text-xs font-bold text-slate-900">
                                {ad.sponsor}
                              </span>
                            </div>

                            <button
                              onClick={() => handleToggleBannerActive('infeed', ad.id, ad.active !== false)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 transition-colors ${
                                ad.active !== false
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              <span>{ad.active !== false ? '● Ativo no Feed' : '○ Pausado'}</span>
                            </button>
                          </div>

                          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mt-3 bg-slate-100">
                            <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                          </div>

                          <div className="mt-3 space-y-1">
                            <span className="text-[10px] font-extrabold uppercase text-[#FF6D00] block">
                              {ad.category}
                            </span>
                            <h4 className="text-base font-bold text-slate-900 leading-snug">
                              {ad.title}
                            </h4>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {ad.description}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
                            <span>Botão: <strong className="text-slate-900">{ad.ctaText || 'Conhecer'}</strong></span>
                            {ad.whatsapp && (
                              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                                WhatsApp ativo
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditBanner('infeed', ad)}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Editar</span>
                          </button>
                          <button
                            onClick={() => handleDeleteBanner('infeed', ad.id, ad.title)}
                            className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Excluir</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. SUB-TAB: CAIXAS DE PUBLICIDADE (BOX ADS MODULARES) */}
              {bannerSubTab === 'box' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                    <span>
                      Exibindo <strong>{boxAds.length}</strong> caixas de publicidade modulares (300x250) ativas no portal.
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                      Formato quadrado/médio de alta conversão
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {boxAds.map((box) => (
                      <div
                        key={box.id}
                        className={`rounded-2xl border transition-all overflow-hidden p-5 flex flex-col justify-between space-y-4 ${
                          box.active !== false 
                            ? 'bg-white border-slate-200 shadow-xs hover:border-slate-400' 
                            : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase">
                              {box.badge || 'Caixa de Publicidade'}
                            </span>

                            <button
                              onClick={() => handleToggleBannerActive('box', box.id, box.active !== false)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 transition-colors ${
                                box.active !== false
                                  ? 'bg-emerald-50 text-emerald-800'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              <span>{box.active !== false ? '● Ativo' : '○ Pausado'}</span>
                            </button>
                          </div>

                          {box.image && (
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mt-3 bg-slate-100">
                              <img src={box.image} alt={box.title} className="w-full h-full object-cover" />
                            </div>
                          )}

                          <div className="mt-3 space-y-1">
                            <span className="text-[10px] font-extrabold uppercase text-[#FF6D00] block">
                              {box.sponsor}
                            </span>
                            <h4 className="text-base font-bold text-slate-900 leading-snug">
                              {box.title}
                            </h4>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {box.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 truncate max-w-[120px]">
                            {box.ctaText || 'Saiba Mais'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleOpenEditBanner('box', box)}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteBanner('box', box.id, box.title)}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. SUB-TAB: SUPER BILLBOARD & FAIXA INTERMEDIÁRIA */}
              {bannerSubTab === 'billboard' && (
                <div className="space-y-6">
                  {/* Super Billboard Topo Form */}
                  <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                          Formato Topo do Site
                        </span>
                        <h3 className="text-base font-bold text-slate-900">
                          Super Billboard Topo
                        </h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                          <input
                            type="checkbox"
                            checked={topBillboard?.active !== false}
                            onChange={(e) => updateTopBillboard({ active: e.target.checked })}
                            className="w-4 h-4 rounded text-[#FF6D00] focus:ring-[#FF6D00]"
                          />
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${topBillboard?.active !== false ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                            <span>{topBillboard?.active !== false ? 'No Ar' : 'Pausado'}</span>
                          </span>
                        </label>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                          142.300 impressões/mês
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Patrocinador Master</label>
                        <input
                          type="text"
                          value={topBillboard?.sponsor || ''}
                          onChange={(e) => updateTopBillboard({ sponsor: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Título do Anúncio Topo</label>
                        <input
                          type="text"
                          value={topBillboard?.title || ''}
                          onChange={(e) => updateTopBillboard({ title: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Texto do Botão CTA</label>
                        <input
                          type="text"
                          value={topBillboard?.ctaText || ''}
                          onChange={(e) => updateTopBillboard({ ctaText: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp de Contato (com DDD)</label>
                        <input
                          type="text"
                          value={topBillboard?.whatsapp || ''}
                          onChange={(e) => updateTopBillboard({ whatsapp: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mid-Page Horizontal Ribbon Banner */}
                  <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                          Formato Entre Seções
                        </span>
                        <h3 className="text-base font-bold text-slate-900">
                          Faixa Intermediária Horizontal (Ribbon Billboard)
                        </h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                          <input
                            type="checkbox"
                            checked={midBanner?.active !== false}
                            onChange={(e) => updateMidBanner({ active: e.target.checked })}
                            className="w-4 h-4 rounded text-[#FF6D00] focus:ring-[#FF6D00]"
                          />
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${midBanner?.active !== false ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                            <span>{midBanner?.active !== false ? 'No Ar' : 'Pausado'}</span>
                          </span>
                        </label>
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200">
                          Exibido na Home
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Patrocinador</label>
                        <input
                          type="text"
                          value={midBanner?.sponsor || ''}
                          onChange={(e) => updateMidBanner({ sponsor: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Faixa</label>
                        <input
                          type="text"
                          value={midBanner?.title || ''}
                          onChange={(e) => updateMidBanner({ title: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Mensagem</label>
                        <input
                          type="text"
                          value={midBanner?.subtitle || ''}
                          onChange={(e) => updateMidBanner({ subtitle: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Texto do Botão CTA</label>
                        <input
                          type="text"
                          value={midBanner?.ctaText || ''}
                          onChange={(e) => updateMidBanner({ ctaText: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Link de Destino</label>
                        <input
                          type="text"
                          value={midBanner?.ctaUrl || ''}
                          onChange={(e) => updateMidBanner({ ctaUrl: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Botão de Salvar Alterações de Billboard */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveBillboardSettings}
                      className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Salvar Configurações de Banners Topo &amp; Faixa</span>
                    </button>
                  </div>
                </div>
              )}

              {/* 5. SUB-TAB: TEXTOS DO PORTAL (CUSTOMIZAÇÃO EDITORIAL COMPLETA) */}
              {bannerSubTab === 'texts' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-start gap-3">
                    <Type className="w-5 h-5 text-[#FF6D00] shrink-0 mt-0.5" />
                    <div className="text-xs text-orange-950">
                      <strong className="block font-bold">Gestor de Textos e Chamadas do Portal Hoje Eu Vou</strong>
                      Altere os títulos, subtítulos das seções e mensagens de destaque diretamente aqui. Todas as alterações são salvas automaticamente no navegador e refletidas em tempo real para os visitantes.
                    </div>
                  </div>

                  <form onSubmit={handleSavePortalTexts} className="space-y-6">
                    {/* Tarja Ticker */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00]">Topo da Home</span>
                        <h4 className="text-sm font-bold text-slate-900">Tarja de Destaques Editoriais (Ticker)</h4>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Texto da Tarja de Destaque</label>
                        <input
                          type="text"
                          value={portalTextsForm.ticker || ''}
                          onChange={(e) => setPortalTextsForm({ ...portalTextsForm, ticker: e.target.value })}
                          placeholder="Ex: 39ª Oktoberfest • Roteiro Pôr do Sol no Lago Dourado • Feira da Produção de Vera Cruz"
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                        />
                      </div>
                    </div>

                    {/* Seção É Hoje que Eu Vou */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00]">Seção do Dia</span>
                        <h4 className="text-sm font-bold text-slate-900">Seção "É Hoje que Eu Vou"</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Seção</label>
                          <input
                            type="text"
                            value={portalTextsForm.todayTitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, todayTitle: e.target.value })}
                            placeholder="É Hoje que Eu Vou"
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Descrição</label>
                          <input
                            type="text"
                            value={portalTextsForm.todaySubtitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, todaySubtitle: e.target.value })}
                            placeholder="Programação confirmada para o dia de hoje..."
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Seção Agenda & Shows */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00]">Agenda Oficial</span>
                        <h4 className="text-sm font-bold text-slate-900">Seção "Shows, Eventos &amp; Roteiros"</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Seção</label>
                          <input
                            type="text"
                            value={portalTextsForm.agendaTitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, agendaTitle: e.target.value })}
                            placeholder="Shows, Eventos & Roteiros"
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Descrição</label>
                          <input
                            type="text"
                            value={portalTextsForm.agendaSubtitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, agendaSubtitle: e.target.value })}
                            placeholder="Grandes shows, feiras gastronômicas..."
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Seção Filmes em Cartaz */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">Cinema &amp; Lançamentos</span>
                        <h4 className="text-sm font-bold text-slate-900">Seção "Filmes em Cartaz"</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Seção</label>
                          <input
                            type="text"
                            value={portalTextsForm.moviesTitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, moviesTitle: e.target.value })}
                            placeholder="Filmes em Cartaz esta Semana"
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Descrição</label>
                          <input
                            type="text"
                            value={portalTextsForm.moviesSubtitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, moviesSubtitle: e.target.value })}
                            placeholder="Confira os filmes em exibição na cidade..."
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Seção Teatro & Comédia */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Palcos &amp; Humor</span>
                        <h4 className="text-sm font-bold text-slate-900">Seção "Teatro, Comédia &amp; Peças em Cartaz"</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Seção</label>
                          <input
                            type="text"
                            value={portalTextsForm.theaterTitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, theaterTitle: e.target.value })}
                            placeholder="Teatro, Comédia & Peças em Cartaz"
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Descrição</label>
                          <input
                            type="text"
                            value={portalTextsForm.theaterSubtitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, theaterSubtitle: e.target.value })}
                            placeholder="Espetáculos teatrais, noites de stand-up..."
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Seção Podcast */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/70 space-y-4">
                      <div className="border-b border-slate-200 pb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00]">Mídia &amp; Conteúdo</span>
                        <h4 className="text-sm font-bold text-slate-900">Seção "Podcast Hoje Eu Vou"</h4>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título da Chamada do Podcast</label>
                          <input
                            type="text"
                            value={portalTextsForm.podcastTitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, podcastTitle: e.target.value })}
                            placeholder="Podcast Hoje Eu Vou: eventos, bastidores e os acontecimentos das nossas cidades"
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Subtítulo / Descrição</label>
                          <textarea
                            rows={2}
                            value={portalTextsForm.podcastSubtitle || ''}
                            onChange={(e) => setPortalTextsForm({ ...portalTextsForm, podcastSubtitle: e.target.value })}
                            placeholder="Ouça entrevistas exclusivas com produtores de shows..."
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Ações */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Deseja restaurar todos os textos originais do portal?')) {
                            updateSiteTexts({
                              ticker: '39ª Oktoberfest • Roteiro Pôr do Sol no Lago Dourado • Feira da Produção de Vera Cruz',
                              todayTitle: 'É Hoje que Eu Vou',
                              todaySubtitle: 'Tudo o que está rolando hoje em Santa Cruz do Sul, Vera Cruz e região para você não perder nada!',
                              agendaTitle: 'Shows, Eventos & Roteiros',
                              agendaSubtitle: 'Grandes shows, feiras gastronômicas, passeios no Lago Dourado e atrações culturais com ingressos e informações oficiais.',
                              moviesTitle: 'Filmes em Cartaz esta Semana',
                              moviesSubtitle: 'Confira os filmes em exibição na cidade.',
                              theaterTitle: 'Teatro, Comédia & Peças em Cartaz',
                              theaterSubtitle: 'Espetáculos teatrais, comédias stand-up e montagens culturais em exibição nos palcos de Santa Cruz e região.',
                              podcastTitle: 'Podcast Hoje Eu Vou: eventos, bastidores e histórias das nossas cidades',
                              podcastSubtitle: 'Ouça entrevistas exclusivas com produtores de shows, bastidores da 39ª Oktoberfest e turismo regional.'
                            });
                            setSuccessToast('Textos restaurados para os padrões originais.');
                            setTimeout(() => setSuccessToast(''), 3000);
                          }
                        }}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
                      >
                        Restaurar Textos Padrão
                      </button>

                      <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Salvar Textos do Portal</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* 6. SUB-TAB: BANNER TOPO DA AGENDA (ANUNCIANTE PAGO) */}
              {bannerSubTab === 'agenda_banner' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#FF6D00] shrink-0 mt-0.5" />
                    <div className="text-xs text-orange-950">
                      <strong className="block font-bold">Banner em Destaque no Topo da Agenda Oficial</strong>
                      Configure o anunciante pago / parceiro master destacado no topo da página de agenda de eventos (<code className="text-[#FF6D00] bg-white px-1.5 py-0.5 rounded border border-orange-200 font-mono">/agenda</code>).
                    </div>
                  </div>

                  {/* Live Preview */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Prévia em Tempo Real:</span>
                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-orange-400/40 bg-slate-950 text-white p-6">
                      <img
                        src={agendaBannerFormData.image}
                        alt="Preview"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />
                      <div className="relative z-10 max-w-xl space-y-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#FF6D00] text-white inline-block">
                          {agendaBannerFormData.badge || 'ANUNCIANTE PAGO • PATROCINADOR MASTER'}
                        </span>
                        <h4 className="text-xl font-black text-white">
                          {agendaBannerFormData.title} <span className="text-[#FF6D00] font-normal">{agendaBannerFormData.titleAccent}</span>
                        </h4>
                        <p className="text-xs text-slate-200 line-clamp-2">
                          {agendaBannerFormData.subtitle}
                        </p>
                        <div className="pt-2 flex items-center gap-2">
                          <span className="px-3 py-1.5 rounded-lg bg-[#FF6D00] text-white text-xs font-bold">
                            {agendaBannerFormData.ctaText || 'Ver Página do Anunciante'}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">Link: {agendaBannerFormData.ctaUrl}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSaveAgendaTopBanner} className="space-y-5 bg-slate-50/70 p-6 rounded-2xl border border-slate-200">
                    {/* Active toggle */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">Exibir Banner no Topo da Agenda</span>
                        <span className="text-[11px] text-slate-500">Ative ou pause a exibição do anunciante no topo de /agenda</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAgendaBannerFormData(prev => ({ ...prev, active: !prev.active }))}
                        className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                          agendaBannerFormData.active !== false
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {agendaBannerFormData.active !== false ? '● Banner Ativo no Ar' : '○ Banner Pausado'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Nome do Anunciante / Título *</label>
                        <input
                          type="text"
                          required
                          value={agendaBannerFormData.title || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, title: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Ex: Cervejaria Heilige Pocket Pub"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Slogan / Complemento de Título</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.titleAccent || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, titleAccent: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Ex: O ponto de encontro oficial dos shows!"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Badge / Selo Promocional</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.badge || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, badge: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Ex: ANUNCIANTE PAGO • PATROCINADOR MASTER DA AGENDA"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Texto Descritivo / Oferta *</label>
                        <textarea
                          rows={2}
                          required
                          value={agendaBannerFormData.subtitle || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, subtitle: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Descreva a oferta ou diferenciais do anunciante para quem navega pelos eventos..."
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">URL da Imagem de Fundo</label>
                        <input
                          type="url"
                          required
                          value={agendaBannerFormData.image || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, image: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="https://..."
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Texto do Botão CTA</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.ctaText || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, ctaText: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Ver Página do Anunciante"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Link de Destino da Página</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.ctaUrl || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, ctaUrl: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="/anunciante/heilige-pocket"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp para Contato / Reservas</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.whatsapp || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, whatsapp: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="5551999998888"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Assinatura / Tag de Patrocínio</label>
                        <input
                          type="text"
                          value={agendaBannerFormData.sponsorTag || ''}
                          onChange={(e) => setAgendaBannerFormData({ ...agendaBannerFormData, sponsorTag: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                          placeholder="Cota Comercial Vendida • Agência Respira"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>Salvar Banner da Agenda Geral</span>
                      </button>
                    </div>
                  </form>

                  {/* SEÇÃO ADICIONAL: BANNER TOPO DA CATEGORIA PALESTRAS & WORKSHOPS (LÚCIA HELENA GALVÃO) */}
                  <div className="pt-8 border-t border-slate-200 space-y-6">
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="text-xs text-amber-950">
                        <strong className="block font-bold">Banner Topo da Categoria Palestras &amp; Workshops (Case Oficial Respira)</strong>
                        Este banner substitui o topo de /agenda quando o usuário clica no filtro ou acessa a categoria de Palestras (<code className="text-amber-800 bg-white px-1.5 py-0.5 rounded border border-amber-200 font-mono">/palestras</code> ou <code className="text-amber-800 bg-white px-1.5 py-0.5 rounded border border-amber-200 font-mono">/agenda?cat=palestras</code>).
                      </div>
                    </div>

                    {/* Live Preview Palestras Banner */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block">Prévia em Tempo Real (Banner Palestras):</span>
                      <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-orange-500/70 bg-slate-950 text-white p-6">
                        <img
                          src={palestrasBannerFormData.image || './palestras/lucia-helena-galvao.jpg'}
                          alt="Preview Palestras"
                          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent pointer-events-none" />
                        <div className="relative z-10 max-w-xl space-y-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-gradient-to-r from-orange-600 to-amber-600 text-white inline-block">
                            {palestrasBannerFormData.badge || 'CASE OFICIAL RESPIRA COMUNICAÇÃO • PALESTRA MAGNA'}
                          </span>
                          <h4 className="text-xl font-black text-white">
                            {palestrasBannerFormData.title} <span className="text-amber-400 font-normal">{palestrasBannerFormData.titleAccent}</span>
                          </h4>
                          <p className="text-xs text-slate-200 line-clamp-2">
                            {palestrasBannerFormData.subtitle}
                          </p>
                          <div className="pt-2 flex items-center gap-2">
                            <span className="px-3 py-1.5 rounded-lg bg-[#FF6D00] text-white text-xs font-bold">
                              {palestrasBannerFormData.ctaText || 'Garantir Ingresso / Ver Página'}
                            </span>
                            <span className="text-xs text-slate-400 font-mono">Link: {palestrasBannerFormData.ctaUrl}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleSavePalestrasTopBanner} className="space-y-5 bg-amber-50/40 p-6 rounded-2xl border border-amber-200/80">
                      <div className="flex items-center justify-between pb-3 border-b border-amber-200/60">
                        <div>
                          <span className="text-xs font-bold text-slate-900 block">Exibir Banner no Topo da Categoria Palestras</span>
                          <span className="text-[11px] text-slate-500">Exibição de destaque para a Palestra Magna de Prof.ª Lúcia Helena Galvão</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPalestrasBannerFormData(prev => ({ ...prev, active: !prev.active }))}
                          className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                            palestrasBannerFormData.active !== false
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {palestrasBannerFormData.active !== false ? '● Banner Ativo no Ar' : '○ Banner Pausado'}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Título do Banner *</label>
                          <input
                            type="text"
                            required
                            value={palestrasBannerFormData.title || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, title: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="Ex: Prof.ª Lúcia Helena Galvão no Teatro Mauá"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Complemento / Subtítulo</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.titleAccent || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, titleAccent: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="Ex: Como Superar Limites Internos &amp; Construir Sentido"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Texto Descritivo do Banner</label>
                          <textarea
                            rows={2}
                            value={palestrasBannerFormData.subtitle || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, subtitle: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="Descrição da palestra..."
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Data e Horário</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.dateLabel || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, dateLabel: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="26 de Novembro de 2026 às 19h30"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Local / Espaço</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.venue || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, venue: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="Teatro Mauá, Santa Cruz do Sul - RS"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">URL da Imagem de Fundo</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.image || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, image: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-mono"
                            placeholder="./palestras/lucia-helena-galvao.jpg"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">ID do Vídeo Convite YouTube</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.videoId || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, videoId: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-mono"
                            placeholder="l03Ph0bR6N4"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Texto do Botão CTA</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.ctaText || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, ctaText: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                            placeholder="Garantir Ingresso / Ver Página"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Link do Botão CTA</label>
                          <input
                            type="text"
                            value={palestrasBannerFormData.ctaUrl || ''}
                            onChange={(e) => setPalestrasBannerFormData({ ...palestrasBannerFormData, ctaUrl: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-mono"
                            placeholder="/lucia-helena-galvao-palestra"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" />
                          <span>Salvar Banner da Categoria Palestras</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB 5: GESTÃO DO PODCAST HOJE EU VOU */}
        {activeTab === 'podcast' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF6D00]">
                      Estúdio Respira Comunicação
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                    Gestão dos Episódios do Podcast Hoje Eu Vou
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cadastre novos episódios, gerencie áudios MP3, links para videocast no YouTube e plataformas de streaming.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={resetPodcastToDefaults}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                    title="Restaurar episódios padrão"
                  >
                    Restaurar Padrões
                  </button>
                  <button
                    onClick={handleOpenCreateEpisode}
                    className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Novo Episódio</span>
                  </button>
                </div>
              </div>

              {/* Episodes List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {episodes.map((ep) => {
                  const isThisPlaying = isPlaying && currentEpisode?.id === ep.id;

                  return (
                    <div
                      key={ep.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Thumbnail Header */}
                        <div className="relative aspect-video w-full bg-slate-900 overflow-hidden group">
                          <img
                            src={ep.coverImage}
                            alt={ep.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-white font-mono text-xs font-black border border-slate-700">
                            EP {ep.number}
                          </span>
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FF6D00] text-white text-[10px] font-extrabold uppercase">
                            {ep.category}
                          </span>
                          <div className="absolute bottom-3 left-3 right-3 text-white text-xs flex items-center justify-between">
                            <span className="text-slate-300 font-medium">{ep.date}</span>
                            <span className="font-mono bg-black/60 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>{ep.duration}</span>
                            </span>
                          </div>
                        </div>

                        {/* Episode Info */}
                        <div className="p-5 space-y-2.5">
                          <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                            {ep.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {ep.summary}
                          </p>

                          {ep.guests && (
                            <div className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                              <span className="text-slate-400 font-medium block text-[10px] uppercase">Convidados:</span>
                              <span className="font-semibold text-slate-800 line-clamp-1">{ep.guests}</span>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                            {ep.youtubeUrl && (
                              <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200 font-bold flex items-center gap-1">
                                <Tv className="w-3 h-3" /> Videocast
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              <span>{ep.city}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                        <button
                          onClick={() => playEpisode(ep)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                            isThisPlaying
                              ? 'bg-[#FF6D00] text-white'
                              : 'bg-white hover:bg-orange-50 text-[#FF6D00] border border-orange-200'
                          }`}
                          title="Tocar este episódio no player global"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{isThisPlaying ? 'Tocando' : 'Testar Áudio'}</span>
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleEditEpisode(ep)}
                            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                            title="Editar episódio"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteEpisode(ep.id, ep.title)}
                            className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors"
                            title="Excluir episódio"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {/* TAB 6: GESTÃO DE PONTOS TURÍSTICOS */}
        {activeTab === 'touristSpots' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
                      Turismo, Lago Dourado &amp; Vera Cruz
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                    Gestão dos Pontos Turísticos
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Adicione, edite ou remova pontos turísticos e configure se existem estabelecimentos comerciais (restaurantes, quiosques, atrações).
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={resetToDefaultTouristSpots}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                    title="Restaurar pontos turísticos padrão"
                  >
                    Restaurar Padrões
                  </button>
                  <button
                    onClick={handleOpenCreateTouristSpot}
                    className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Novo Ponto Turístico</span>
                  </button>
                </div>
              </div>

              {/* City Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  onClick={() => setTouristSpotCityFilter('todos')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    touristSpotCityFilter === 'todos'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Todos ({touristSpots.length})
                </button>
                <button
                  onClick={() => setTouristSpotCityFilter('santa-cruz')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    touristSpotCityFilter === 'santa-cruz'
                      ? 'bg-[#FF6D00] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Santa Cruz do Sul ({touristSpots.filter(s => s.city === 'Santa Cruz do Sul').length})
                </button>
                <button
                  onClick={() => setTouristSpotCityFilter('vera-cruz')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    touristSpotCityFilter === 'vera-cruz'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Vera Cruz ({touristSpots.filter(s => s.city === 'Vera Cruz').length})
                </button>
              </div>

              {/* Tourist Spots Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {touristSpots
                  .filter(spot => {
                    if (touristSpotCityFilter === 'todos') return true;
                    if (touristSpotCityFilter === 'santa-cruz') return spot.city === 'Santa Cruz do Sul';
                    if (touristSpotCityFilter === 'vera-cruz') return spot.city === 'Vera Cruz';
                    return true;
                  })
                  .map((spot) => (
                    <div
                      key={spot.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Image Thumbnail */}
                        <div className="relative aspect-video w-full bg-slate-900 overflow-hidden group">
                          <img
                            src={spot.image}
                            alt={spot.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[10px] font-bold shadow-xs">
                            {spot.admission || 'Entrada Gratuita'}
                          </span>
                          <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            spot.city === 'Vera Cruz' ? 'bg-emerald-700 text-white' : 'bg-slate-900 text-white'
                          }`}>
                            {spot.city}
                          </span>
                          <div className="absolute bottom-3 left-3 right-3 text-white text-xs">
                            <span className="font-semibold text-amber-300 block text-[11px] uppercase">
                              {spot.category}
                            </span>
                          </div>
                        </div>

                        {/* Spot Info */}
                        <div className="p-5 space-y-3">
                          <h4 className="text-base font-bold text-slate-900 leading-snug">
                            {spot.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {spot.description}
                          </p>

                          {/* Badge de Estabelecimentos no Local */}
                          <div className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                            spot.hasEstablishments
                              ? 'bg-amber-50 border-amber-200 text-amber-900'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}>
                            {spot.hasEstablishments ? (
                              <Utensils className="w-4 h-4 text-[#FF6D00] shrink-0" />
                            ) : (
                              <Trees className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            <div className="min-w-0">
                              <span className="font-bold block text-[11px]">
                                {spot.hasEstablishments ? 'Possui estabelecimentos no local' : 'Área de contemplação natural'}
                              </span>
                              <span className="text-[10px] text-slate-500 truncate block">
                                {spot.establishmentsNote || (spot.hasEstablishments ? 'Restaurantes, quiosques e lazer' : 'Sem estabelecimentos comerciais')}
                              </span>
                            </div>
                          </div>

                          {/* Amenidades */}
                          {Array.isArray(spot.amenities) && spot.amenities.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {spot.amenities.slice(0, 3).map((item, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium"
                                >
                                  {item}
                                </span>
                              ))}
                              {spot.amenities.length > 3 && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] text-slate-400">
                                  +{spot.amenities.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          to="/pontos-turisticos"
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Ver no Guia</span>
                        </Link>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleEditTouristSpot(spot)}
                            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                            title="Editar ponto turístico"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTouristSpot(spot.id, spot.title)}
                            className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors"
                            title="Excluir ponto turístico"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

            </div>
          </div>
        )}

        {/* TAB 7: GESTÃO DE PEÇAS & ESPETÁCULOS DE TEATRO */}
        {activeTab === 'theater' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF6D00]">
                      Palcos, Comédia &amp; Espetáculos
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                    Gestão de Peças Teatrais &amp; Espetáculos
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cadastre peças de teatro e noites de stand-up com páginas exclusivas, venda de ingressos e apoiadores culturais mapeados.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={resetToDefaultTheaterShows}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                    title="Restaurar espetáculos padrão"
                  >
                    Restaurar Padrões
                  </button>
                  <button
                    onClick={handleOpenCreateTheater}
                    className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Novo Espetáculo</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  onClick={() => setTheaterCategoryFilter('todos')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    theaterCategoryFilter === 'todos'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Todos ({theaterShows.length})
                </button>
                <button
                  onClick={() => setTheaterCategoryFilter('stand-up')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    theaterCategoryFilter === 'stand-up'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Stand-Up Comedy
                </button>
                <button
                  onClick={() => setTheaterCategoryFilter('peça')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    theaterCategoryFilter === 'peça'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Peças Teatrais
                </button>
              </div>

              {/* Theater Shows Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {theaterShows
                  .filter(show => {
                    if (theaterCategoryFilter === 'todos') return true;
                    return show.category?.toLowerCase().includes(theaterCategoryFilter.toLowerCase());
                  })
                  .map((show) => (
                    <div
                      key={show.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Poster Thumbnail */}
                        <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden group">
                          <img
                            src={show.poster}
                            alt={show.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                            {show.category}
                          </span>
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10px] font-bold font-mono">
                            {show.rating}
                          </span>
                          <div className="absolute bottom-3 left-3 right-3 text-white text-xs flex items-center justify-between">
                            <span className="font-semibold text-amber-300">{show.theater}</span>
                            <span className="font-mono bg-black/60 px-2 py-0.5 rounded text-[11px] font-bold">
                              {show.date}
                            </span>
                          </div>
                        </div>

                        {/* Show Info */}
                        <div className="p-5 space-y-3">
                          <h4 className="text-base font-bold text-slate-900 leading-snug">
                            {show.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {show.synopsis}
                          </p>

                          {/* Patrocinador Mapeado */}
                          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                            <span className="text-slate-400 text-[11px]">Patrocinador:</span>
                            {show.sponsor ? (
                              <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 text-[11px]">
                                {show.sponsor}
                              </span>
                            ) : (
                              <span className="text-slate-400 italic text-[11px]">Nenhum</span>
                            )}
                          </div>

                          <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                            <span>Ingressos: <strong className="text-emerald-700">{show.ticketPrice}</strong></span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>{show.duration}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-orange-50 border border-orange-200/60 text-[#FF6D00] text-[11px] font-mono">
                          <span className="truncate max-w-[120px]">hjeuvou.com.br/{show.slug || show.id}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/${show.slug || show.id}`);
                              setSuccessToast(`Link direto copiado: /${show.slug || show.id}`);
                              setTimeout(() => setSuccessToast(''), 3000);
                            }}
                            className="hover:text-black cursor-pointer"
                            title="Copiar URL única"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>

                        <Link
                          to={`/${show.slug || show.id}`}
                          target="_blank"
                          className="px-3 py-1.5 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs"
                        >
                          <Ticket className="w-3 h-3" />
                          <span>Ver Página</span>
                        </Link>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleEditTheater(show)}
                            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                            title="Editar espetáculo"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTheater(show.id, show.title)}
                            className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors"
                            title="Excluir espetáculo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

            </div>
          </div>
        )}

        {/* TAB 8: GESTÃO DE PALESTRAS, WORKSHOPS & PALESTRANTES */}
        {activeTab === 'lectures' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-600">
                      Negócios, Carreira &amp; Desenvolvimento Pessoal
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                    Gestão de Palestras, Workshops &amp; Palestrantes
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cadastre eventos corporativos, perfil profissional dos palestrantes, canais de contratação e vídeo convite oficial com URL única direta.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={resetLecturesToDefaults}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                    title="Restaurar palestras padrão"
                  >
                    Restaurar Padrões
                  </button>
                  <button
                    onClick={handleOpenCreateLecture}
                    className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Nova Palestra</span>
                  </button>
                </div>
              </div>

              {/* Lectures Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lectures.map((lec) => (
                  <div
                    key={lec.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Speaker Photo */}
                      <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden group">
                        <img
                          src={lec.speakerPhoto}
                          alt={lec.speakerName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider">
                          Palestrante
                        </span>
                        {lec.videoConviteUrl && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm">
                            <Video className="w-3 h-3" />
                            <span>Vídeo Convite</span>
                          </span>
                        )}
                        <div className="absolute bottom-3 left-3 right-3 text-white text-xs">
                          <span className="text-[10px] font-bold text-amber-300 block uppercase tracking-wider">
                            {lec.speakerRole}
                          </span>
                          <h4 className="text-sm font-black truncate">{lec.speakerName}</h4>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5 space-y-3">
                        <span className="text-[10px] font-bold text-[#FF6D00] uppercase tracking-wider block">
                          {lec.theme}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                          {lec.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {lec.synopsis}
                        </p>

                        <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#FF6D00] shrink-0" />
                            <span>{lec.date} às {lec.time}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{lec.venue}</span>
                          </div>
                        </div>

                        {/* Direct Friendly Slug URL Pill */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200/60 text-[#FF6D00] text-[11px] font-mono truncate">
                            <span className="truncate">hjeuvou.com.br/{lec.slug || lec.id}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/${lec.slug || lec.id}`);
                              setSuccessToast(`Link direto copiado: /${lec.slug || lec.id}`);
                              setTimeout(() => setSuccessToast(''), 3000);
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                            title="Copiar URL única"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        to={`/${lec.slug || lec.id}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs"
                      >
                        <User className="w-3 h-3" />
                        <span>Ver Página</span>
                      </Link>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleEditLecture(lec)}
                          className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
                          title="Editar palestra"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteLecture(lec.id, lec.speakerName)}
                          className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors cursor-pointer"
                          title="Excluir palestra"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* TAB 9: GESTÃO DE AÇÕES SOCIAIS & SOLIDARIEDADE */}
        {activeTab === 'socialActions' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-600">
                      Solidariedade, Saúde Comunitária &amp; Amparo
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                    Gestão de Ações Sociais &amp; Campanhas Solidárias
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Mapeie campanhas sociais (Doação de sangue Hemovida, Copame, alimentos), requisitos, postos de coleta e vídeo convite com link único direto.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={resetSocialActionsToDefaults}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                    title="Restaurar ações sociais padrão"
                  >
                    Restaurar Padrões
                  </button>
                  <button
                    onClick={handleOpenCreateSocial}
                    className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Nova Ação Social</span>
                  </button>
                </div>
              </div>

              {/* Social Actions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {socialActions.map((act) => (
                  <div
                    key={act.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Cover Photo */}
                      <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden group">
                        <img
                          src={act.coverImage}
                          alt={act.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                          <Heart className="w-3 h-3 fill-current" />
                          <span>{act.cause}</span>
                        </span>
                        {act.videoConviteUrl && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm">
                            <Video className="w-3 h-3" />
                            <span>Vídeo Convite</span>
                          </span>
                        )}
                        <div className="absolute bottom-3 left-3 right-3 text-white text-xs">
                          <span className="text-[10px] font-bold text-amber-300 block uppercase tracking-wider">
                            {act.organization}
                          </span>
                          <h4 className="text-sm font-black truncate">{act.shortTitle || act.title}</h4>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5 space-y-3">
                        <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
                          {act.urgencyLevel}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                          {act.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {act.synopsis}
                        </p>

                        <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{act.dateLabel}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{act.city}</span>
                          </div>
                        </div>

                        {/* Direct Friendly Slug URL Pill */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200/60 text-rose-600 text-[11px] font-mono truncate">
                            <span className="truncate">hjeuvou.com.br/{act.slug || act.id}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/${act.slug || act.id}`);
                              setSuccessToast(`Link direto copiado: /${act.slug || act.id}`);
                              setTimeout(() => setSuccessToast(''), 3000);
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                            title="Copiar URL única"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        to={`/${act.slug || act.id}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs"
                      >
                        <Heart className="w-3 h-3 fill-current" />
                        <span>Ver Campanha</span>
                      </Link>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleEditSocial(act)}
                          className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
                          title="Editar ação social"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteSocial(act.id, act.title)}
                          className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors cursor-pointer"
                          title="Excluir ação social"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}
      </div>

      {/* MODAL DE CRIAÇÃO / EDIÇÃO DE EPISÓDIO DO PODCAST */}
      {isEpisodeModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  Estúdio Respira • Podcast Hoje Eu Vou
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {editingEpisodeId ? `Editar Episódio EP ${episodeFormData.number}` : '+ Novo Episódio do Podcast'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEpisodeModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEpisode} className="p-6 sm:p-8 space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Número do EP *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 06"
                    value={episodeFormData.number}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, number: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] font-mono font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Categoria do Episódio *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Oktoberfest & Shows, Gastronomia, Roteiros"
                    value={episodeFormData.category}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Título do Episódio *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Bastidores dos Grandes Shows e a Cultura Cervejeira"
                  value={episodeFormData.title}
                  onChange={(e) => setEpisodeFormData({ ...episodeFormData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Convidados / Participantes</label>
                  <input
                    type="text"
                    placeholder="Ex: Mestres Cervejeiros & Coordenação Assemp"
                    value={episodeFormData.guests}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, guests: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Cidade / Região</label>
                  <input
                    type="text"
                    placeholder="Ex: Santa Cruz do Sul ou Vera Cruz"
                    value={episodeFormData.city}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Duração Estimada</label>
                  <input
                    type="text"
                    placeholder="Ex: 48 min"
                    value={episodeFormData.duration}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, duration: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Data de Lançamento</label>
                  <input
                    type="text"
                    placeholder="Ex: 22 de Outubro de 2026"
                    value={episodeFormData.date}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, date: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              {/* Seletor de Tipo e Origem de Mídia do Podcast (MP3 ou MP4 / PC ou Link) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900">
                      Mídia do Episódio (Áudio MP3 ou Vídeo MP4) *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Escolha se deseja subir o arquivo diretamente do seu computador ou informar um link de streaming / web.
                    </span>
                  </div>

                  {/* Switch Upload vs Link */}
                  <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 text-[11px] shrink-0 self-start sm:self-auto shadow-2xs">
                    <button
                      type="button"
                      onClick={() => setEpisodeMediaSource('upload')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        episodeMediaSource === 'upload' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Upload do PC
                    </button>
                    <button
                      type="button"
                      onClick={() => setEpisodeMediaSource('url')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        episodeMediaSource === 'url' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Link URL / Web
                    </button>
                  </div>
                </div>

                {/* Seletor de Formato: Áudio MP3 vs Vídeo MP4 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEpisodeMediaType('audio');
                      setEpisodeFormData(prev => ({ ...prev, mediaType: 'audio', mediaFormat: 'mp3' }));
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex items-start gap-2.5 cursor-pointer ${
                      episodeMediaType === 'audio'
                        ? 'border-[#FF6D00] bg-orange-50/70 ring-2 ring-orange-500/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${episodeMediaType === 'audio' ? 'bg-[#FF6D00] text-white shadow-xs' : 'bg-slate-100 text-slate-500'}`}>
                      <Headphones className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        Áudio Podcast (.MP3)
                        {episodeMediaType === 'audio' && <span className="text-[10px] text-[#FF6D00] font-black uppercase">● Ativo</span>}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Reproduz no player oficial de áudio do portal com controle de velocidade e scrubber.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEpisodeMediaType('video');
                      setEpisodeFormData(prev => ({ ...prev, mediaType: 'video', mediaFormat: 'mp4' }));
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex items-start gap-2.5 cursor-pointer ${
                      episodeMediaType === 'video'
                        ? 'border-[#FF6D00] bg-orange-50/70 ring-2 ring-orange-500/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${episodeMediaType === 'video' ? 'bg-red-600 text-white shadow-xs' : 'bg-slate-100 text-slate-500'}`}>
                      <Tv className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        Vídeo / Videocast (.MP4 / YouTube)
                        {episodeMediaType === 'video' && <span className="text-[10px] text-red-600 font-black uppercase">● Ativo</span>}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Exibe o botão de Videocast para assistir à gravação em vídeo (arquivo MP4 ou link YouTube).
                      </p>
                    </div>
                  </button>
                </div>

                {/* Entrada de Mídia: Upload do PC */}
                {episodeMediaSource === 'upload' ? (
                  <div className="space-y-2">
                    <label className="border-2 border-dashed border-slate-300 hover:border-[#FF6D00] rounded-xl p-4 text-center cursor-pointer bg-white hover:bg-orange-50/30 transition-colors block">
                      <Upload className="w-5 h-5 mx-auto text-[#FF6D00] mb-1.5" />
                      <span className="text-xs font-semibold text-slate-800 block">
                        {episodeMediaFileName || `Clique para escolher arquivo ${episodeMediaType === 'video' ? 'de vídeo (.MP4)' : 'de áudio (.MP3)'} do computador`}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        Formatos aceitos: arquivos de áudio .MP3 e arquivos de vídeo .MP4
                      </span>
                      <input
                        type="file"
                        accept=".mp3,.mp4,.wav,audio/mp3,audio/mpeg,audio/wav,video/mp4,video/webm"
                        onChange={(e) => handlePodcastMediaFileUpload(e.target.files[0])}
                        className="hidden"
                      />
                    </label>

                    {/* Previews para arquivos carregados */}
                    {episodeMediaType === 'audio' && episodeFormData.audioUrl && (
                      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
                          <span className="flex items-center gap-1.5">
                            <Headphones className="w-3.5 h-3.5 text-emerald-600" />
                            Arquivo de Áudio MP3 conectado com sucesso!
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 truncate max-w-[200px]">{episodeMediaFileName}</span>
                        </div>
                        <audio src={episodeFormData.audioUrl} controls className="w-full h-8" />
                      </div>
                    )}

                    {episodeMediaType === 'video' && (episodeFormData.videoUrl || episodeFormData.audioUrl) && (
                      <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-red-800">
                          <span className="flex items-center gap-1.5">
                            <Tv className="w-3.5 h-3.5 text-red-600" />
                            Arquivo de Vídeo MP4 conectado com sucesso!
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 truncate max-w-[200px]">{episodeMediaFileName}</span>
                        </div>
                        <video 
                          src={episodeFormData.videoUrl || episodeFormData.audioUrl} 
                          controls 
                          className="w-full max-h-48 rounded-lg bg-black object-contain" 
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  /* Entrada de Mídia: Links URL */
                  <div className="space-y-3 bg-white p-3.5 rounded-xl border border-slate-200">
                    {episodeMediaType === 'audio' ? (
                      <div>
                        <label className="block text-xs font-bold text-slate-900 mb-1">Link do Arquivo de Áudio (.MP3 ou Stream) *</label>
                        <input
                          type="text"
                          required
                          placeholder="https://.../meu-podcast.mp3"
                          value={episodeFormData.audioUrl}
                          onChange={(e) => setEpisodeFormData({ ...episodeFormData, audioUrl: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                        />
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          URL direta de um arquivo .MP3 hospedado na internet ou servidor de áudio.
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-900 mb-1">Link do Vídeo (.MP4 direto ou Link do YouTube) *</label>
                          <input
                            type="text"
                            required
                            placeholder="https://.../episodio.mp4 ou https://www.youtube.com/watch?v=..."
                            value={episodeFormData.videoUrl || episodeFormData.youtubeUrl}
                            onChange={(e) => {
                              const val = e.target.value;
                              const isYt = val.includes('youtube.com') || val.includes('youtu.be');
                              setEpisodeFormData({
                                ...episodeFormData,
                                videoUrl: val,
                                youtubeUrl: isYt ? val : '',
                                audioUrl: !isYt ? val : (episodeFormData.audioUrl || val)
                              });
                            }}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                          />
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Suporta tanto URLs diretas de arquivos .MP4 quanto links de gravação do YouTube.
                          </span>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-900 mb-1">Link do Áudio MP3 Alternativo (Opcional)</label>
                          <input
                            type="text"
                            placeholder="https://.../episodio-audio.mp3 (opcional se quiser áudio separado do vídeo)"
                            value={episodeFormData.audioUrl}
                            onChange={(e) => setEpisodeFormData({ ...episodeFormData, audioUrl: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Imagem de Capa do Episódio (Upload do PC ou Link URL) e Spotify */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-900">Imagem de Capa (Poster)</label>
                    <div className="flex items-center gap-1 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setEpisodeCoverSource('upload')}
                        className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                          episodeCoverSource === 'upload' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        Upload do PC
                      </button>
                      <button
                        type="button"
                        onClick={() => setEpisodeCoverSource('url')}
                        className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                          episodeCoverSource === 'url' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        Link URL
                      </button>
                    </div>
                  </div>

                  {episodeCoverSource === 'upload' ? (
                    <div className="flex items-center gap-3">
                      <label className="flex-1 border-2 border-dashed border-slate-300 hover:border-[#FF6D00] rounded-xl p-2.5 text-center cursor-pointer bg-slate-50 hover:bg-orange-50/40 transition-colors">
                        <Upload className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                        <span className="text-xs font-semibold text-slate-700 block truncate">
                          {episodeCoverFileName || 'Escolher imagem do PC'}
                        </span>
                        <span className="text-[10px] text-slate-400">PNG, JPG, WebP</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePodcastCoverFileUpload(e.target.files[0])}
                          className="hidden"
                        />
                      </label>
                      {episodeFormData.coverImage && (
                        <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                          <img src={episodeFormData.coverImage} alt="Capa" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/..."
                        value={episodeFormData.coverImage}
                        onChange={(e) => setEpisodeFormData({ ...episodeFormData, coverImage: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                      {episodeFormData.coverImage && (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                          <img src={episodeFormData.coverImage} alt="Capa" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Link no Spotify (Opcional)</label>
                  <input
                    type="text"
                    placeholder="https://open.spotify.com/episode/..."
                    value={episodeFormData.spotifyUrl}
                    onChange={(e) => setEpisodeFormData({ ...episodeFormData, spotifyUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Atalho para os ouvintes abrirem o episódio direto no app do Spotify.
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Sinopse / Resumo do Episódio</label>
                <textarea
                  rows="3"
                  placeholder="Descreva sobre o que os apresentadores e convidados conversaram neste episódio..."
                  value={episodeFormData.summary}
                  onChange={(e) => setEpisodeFormData({ ...episodeFormData, summary: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Tópicos Abordados (1 por linha)</label>
                <textarea
                  rows="3"
                  placeholder="Pauta 1&#10;Pauta 2&#10;Pauta 3"
                  value={episodeFormData.topics}
                  onChange={(e) => setEpisodeFormData({ ...episodeFormData, topics: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] font-mono text-[11px]"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEpisodeModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingEpisodeId ? 'Salvar Alterações' : 'Cadastrar Episódio'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 3. MODAL DE CRIAÇÃO / EDIÇÃO DE BANNERS & PUBLICIDADE */}
      {isBannerModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  CMS Criativo Respira • Gestor de Mídia
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {editingBannerId ? 'Editar Banner / Conteúdo' : 'Cadastrar Novo Banner'}
                </h2>
              </div>
              <button
                onClick={() => setIsBannerModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveBanner} className="p-6 sm:p-8 space-y-6">
              
              {/* Type Switcher (If creating new) */}
              {!editingBannerId && (
                <div className="p-1 bg-slate-100 rounded-xl flex items-center gap-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBannerType('hero');
                      setBannerFormData(emptyHeroBanner);
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      editingBannerType === 'hero' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Banner Hero (Carrossel)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBannerType('infeed');
                      setBannerFormData({ ...emptyAdBanner, badge: 'Destaque Patrocinado' });
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      editingBannerType === 'infeed' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Destaque Patrocinado (In-Feed)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBannerType('box');
                      setBannerFormData({ ...emptyAdBanner, badge: 'Caixa de Publicidade' });
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      editingBannerType === 'box' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Caixa de Publicidade (Box Ad)
                  </button>
                </div>
              )}

              {/* CAMPOS PARA BANNER HERO */}
              {editingBannerType === 'hero' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1">Título Principal *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: O lado autêntico e vibrante de Santa Cruz"
                        value={bannerFormData.title}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, title: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Destaque de Cor no Título (Accent)</label>
                      <input
                        type="text"
                        placeholder="Ex: sob a copa do Túnel Verde"
                        value={bannerFormData.titleAccent}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, titleAccent: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Categoria do Slide</label>
                      <input
                        type="text"
                        placeholder="Ex: VIVER BEM & CULTURA / TRADIÇÃO"
                        value={bannerFormData.category}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, category: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1">Subtítulo / Descrição Completa *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Texto persuasivo que aparece abaixo do título principal no carrossel..."
                        value={bannerFormData.subtitle}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, subtitle: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1">Cidade / Localização</label>
                      <input
                        type="text"
                        placeholder="Ex: Santa Cruz do Sul • Vera Cruz • Região"
                        value={bannerFormData.tagCity}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, tagCity: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1.5">
                        Opção de Exibição do Banner (Vídeo ou Imagem) *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setBannerFormData({ ...bannerFormData, mediaType: 'video', poster: '' })}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                            bannerFormData.mediaType === 'video'
                              ? 'border-[#FF6D00] bg-orange-50/70 ring-2 ring-orange-500/20 shadow-xs'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <div className={`p-2.5 rounded-xl shrink-0 ${bannerFormData.mediaType === 'video' ? 'bg-[#FF6D00] text-white shadow-xs' : 'bg-slate-100 text-slate-500'}`}>
                            <Video className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              Vídeo (YouTube ou MP4 do PC)
                              {bannerFormData.mediaType === 'video' && <span className="text-[10px] text-[#FF6D00] font-black uppercase">● Selecionado</span>}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                              Exibe vídeo em loop (YouTube ou MP4 subido do PC) com som, controle de tempo e segundo inicial.
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setBannerFormData({ ...bannerFormData, mediaType: 'image', videoUrl: '' })}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                            bannerFormData.mediaType === 'image' || bannerFormData.mediaType === 'static'
                              ? 'border-[#FF6D00] bg-orange-50/70 ring-2 ring-orange-500/20 shadow-xs'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <div className={`p-2.5 rounded-xl shrink-0 ${bannerFormData.mediaType === 'image' || bannerFormData.mediaType === 'static' ? 'bg-[#FF6D00] text-white shadow-xs' : 'bg-slate-100 text-slate-500'}`}>
                            <Image className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              Somente Imagem
                              {(bannerFormData.mediaType === 'image' || bannerFormData.mediaType === 'static') && <span className="text-[10px] text-[#FF6D00] font-black uppercase">● Selecionado</span>}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                              Exibe imagem em alta resolução com movimento cinematográfico contínuo, sem travar.
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Bloco de Imagem exibido EXCLUSIVAMENTE quando for banner de Imagem (eliminando conflito com vídeo) */}
                    {(bannerFormData.mediaType === 'image' || bannerFormData.mediaType === 'static') && (
                      <div className="sm:col-span-2 space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-bold text-slate-900">
                            Imagem do Banner em Alta Resolução (Somente Imagem) *
                          </label>
                          <div className="flex items-center gap-1 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setBannerImgInputType('upload')}
                              className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                                bannerImgInputType === 'upload' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              Upload do PC
                            </button>
                            <button
                              type="button"
                              onClick={() => setBannerImgInputType('url')}
                              className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                                bannerImgInputType === 'url' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              Link URL
                            </button>
                          </div>
                        </div>

                        {bannerImgInputType === 'upload' ? (
                          <div className="flex items-center gap-3">
                            <label className="flex-1 border-2 border-dashed border-slate-300 hover:border-[#FF6D00] rounded-xl p-3 text-center cursor-pointer bg-slate-50 hover:bg-orange-50/40 transition-colors">
                              <Upload className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                              <span className="text-xs font-semibold text-slate-700 block">
                                {bannerImgFileName || 'Clique para escolher imagem do computador'}
                              </span>
                              <span className="text-[10px] text-slate-400">PNG, JPG, WebP</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleBannerImgFileUpload(e.target.files[0], 'poster')}
                                className="hidden"
                              />
                            </label>
                            {bannerFormData.poster && (
                              <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                                <img src={bannerFormData.poster} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              required
                              placeholder="https://images.unsplash.com/..."
                              value={bannerFormData.poster}
                              onChange={(e) => setBannerFormData({ ...bannerFormData, poster: e.target.value })}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                            />
                            {bannerFormData.poster && (
                              <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                                <img src={bannerFormData.poster} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {bannerFormData.mediaType === 'video' && (() => {
                      const ytId = getYouTubeId(bannerFormData.videoUrl);
                      return (
                        <div className="sm:col-span-2 space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="block text-xs font-bold text-slate-900">
                              Link do Vídeo do YouTube ou Arquivo MP4 (Loop) *
                            </label>
                            {ytId && (
                              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                                ✓ YouTube Detectado ({ytId})
                              </span>
                            )}
                          </div>
                          {bannerVideoInputType === 'upload' ? (
                            <div className="space-y-2">
                              <label className="border-2 border-dashed border-slate-300 hover:border-[#FF6D00] rounded-xl p-4 text-center cursor-pointer bg-slate-50 hover:bg-orange-50/40 transition-colors block">
                                <Video className="w-5 h-5 mx-auto text-[#FF6D00] mb-1" />
                                <span className="text-xs font-semibold text-slate-700 block">
                                  {bannerVideoFileName || 'Clique para escolher arquivo de vídeo (MP4 / WebM) do computador'}
                                </span>
                                <span className="text-[10px] text-slate-400">Vídeo local em loop para o banner hero</span>
                                <input
                                  type="file"
                                  accept="video/mp4,video/webm,video/ogg"
                                  onChange={(e) => handleBannerVideoFileUpload(e.target.files[0])}
                                  className="hidden"
                                />
                              </label>
                              {bannerFormData.videoUrl && bannerFormData.videoUrl.startsWith('blob:') && (
                                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center justify-between">
                                  <span>Vídeo carregado do PC com sucesso!</span>
                                  <span className="font-mono text-[11px] font-bold truncate max-w-[200px]">{bannerVideoFileName}</span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <input
                              type="text"
                              required
                              placeholder="Cole aqui o link do YouTube (ex: https://www.youtube.com/watch?v=... ou https://youtu.be/...)"
                              value={bannerFormData.videoUrl}
                              onChange={(e) => {
                                const val = e.target.value;
                                const detectedYt = getYouTubeId(val);
                                const detectedStart = getYouTubeStartTime(val);
                                setBannerFormData(prev => ({
                                  ...prev,
                                  videoUrl: val,
                                  poster: (!prev.poster && detectedYt) ? getYouTubeThumbnail(detectedYt, 'hqdefault') : prev.poster,
                                  ...(detectedStart > 0 ? { videoStartSeconds: detectedStart } : {})
                                }));
                              }}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                            />
                          )}
                          {ytId && (
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                              <img
                                src={getYouTubeThumbnail(ytId, 'hqdefault')}
                                alt="Miniatura YouTube"
                                className="w-20 aspect-video rounded-lg object-cover border border-slate-300 shrink-0"
                              />
                              <div className="text-xs space-y-0.5 min-w-0">
                                <span className="font-bold text-slate-900 block truncate">
                                  Vídeo do YouTube conectado com sucesso!
                                </span>
                                <span className="text-[11px] text-slate-500 block">
                                  O banner hero puxará e reproduzirá este vídeo automaticamente em loop no topo do portal.
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Controle de Ponto de Início do Vídeo (Minutagem Inicial) */}
                    {bannerFormData.mediaType === 'video' && (
                      <div className="sm:col-span-2 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <label className="block text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              <Play className="w-3.5 h-3.5 text-[#FF6D00]" />
                              <span>Tempo de Início do Vídeo (Minutagem Inicial) *</span>
                            </label>
                            <span className="text-[11px] text-slate-500">
                              Escolha em qual segundo o vídeo começará a tocar (ideal para pular vinhetas ou introduções longas).
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              max="7200"
                              step="1"
                              value={bannerFormData.videoStartSeconds ?? 0}
                              onChange={(e) => setBannerFormData({ ...bannerFormData, videoStartSeconds: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                              className="w-20 px-3 py-1.5 text-xs font-mono font-bold text-center rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#FF6D00]"
                            />
                            <span className="text-xs font-bold text-slate-700">segundos</span>
                          </div>
                        </div>

                        {/* Presets rápidos de início */}
                        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-amber-100">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pular para:</span>
                          {[
                            { label: '0s (Do Início)', val: 0 },
                            { label: '5s', val: 5 },
                            { label: '10s', val: 10 },
                            { label: '15s', val: 15 },
                            { label: '30s', val: 30 },
                            { label: '45s', val: 45 },
                            { label: '1m (60s)', val: 60 }
                          ].map((preset) => (
                            <button
                              key={preset.val}
                              type="button"
                              onClick={() => setBannerFormData({ ...bannerFormData, videoStartSeconds: preset.val })}
                              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                                Number(bannerFormData.videoStartSeconds || 0) === preset.val
                                  ? 'bg-[#FF6D00] text-white shadow-xs'
                                  : 'bg-white hover:bg-orange-100/70 text-slate-700 border border-slate-200'
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                          {Number(bannerFormData.videoStartSeconds) > 0 && (
                            <span className="text-[11px] font-bold text-[#FF6D00] ml-auto bg-orange-100/70 px-2.5 py-0.5 rounded-full border border-orange-200">
                              Início aos {Math.floor(Number(bannerFormData.videoStartSeconds) / 60) > 0 ? `${Math.floor(Number(bannerFormData.videoStartSeconds) / 60)}m ` : ''}{Number(bannerFormData.videoStartSeconds) % 60}s
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Controle de Tempo do Vídeo / Slide */}
                    <div className="sm:col-span-2 p-4 rounded-2xl bg-orange-50/50 border border-orange-200/80 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#FF6D00]" />
                            <span>Tempo de Exibição / Duração do Vídeo no Carrossel *</span>
                          </label>
                          <span className="text-[11px] text-slate-500">
                            Quantos segundos o slide/vídeo permanece em tela na Home antes de transicionar automaticamente.
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="3"
                            max="120"
                            step="1"
                            required
                            value={bannerFormData.durationSeconds || 12}
                            onChange={(e) => setBannerFormData({ ...bannerFormData, durationSeconds: Math.max(3, parseInt(e.target.value) || 12) })}
                            className="w-20 px-3 py-1.5 text-xs font-mono font-bold text-center rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#FF6D00]"
                          />
                          <span className="text-xs font-bold text-slate-700">segundos</span>
                        </div>
                      </div>

                      {/* Quick presets */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-orange-100">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Ajustes Rápidos:</span>
                        {[
                          { label: '6s Rápido', val: 6 },
                          { label: '10s Padrão', val: 10 },
                          { label: '15s Vídeo', val: 15 },
                          { label: '20s Vídeo Longo', val: 20 },
                          { label: '30s Completo', val: 30 }
                        ].map((preset) => (
                          <button
                            key={preset.val}
                            type="button"
                            onClick={() => setBannerFormData({ ...bannerFormData, durationSeconds: preset.val })}
                            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                              (bannerFormData.durationSeconds || 12) === preset.val
                                ? 'bg-[#FF6D00] text-white shadow-xs'
                                : 'bg-white hover:bg-orange-100/60 text-slate-700 border border-slate-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Texto do Botão Principal</label>
                      <input
                        type="text"
                        placeholder="Ex: Explorar Agenda"
                        value={bannerFormData.primaryCtaText}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, primaryCtaText: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Link do Botão Principal</label>
                      <input
                        type="text"
                        placeholder="Ex: /agenda ou https://..."
                        value={bannerFormData.primaryCtaUrl}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, primaryCtaUrl: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Tag de Apoio / Patrocínio (Opcional)</label>
                      <input
                        type="text"
                        placeholder="Ex: Apoio: Sicredi Vale do Rio Pardo"
                        value={bannerFormData.sponsorTag}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, sponsorTag: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-6">
                      <input
                        type="checkbox"
                        id="heroActive"
                        checked={bannerFormData.active}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, active: e.target.checked })}
                        className="w-4 h-4 rounded text-[#FF6D00] focus:ring-[#FF6D00]"
                      />
                      <label htmlFor="heroActive" className="text-xs font-bold text-slate-900">
                        Publicar e manter ativo no ar
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* CAMPOS PARA DESTAQUE PATROCINADO OU CAIXA DE PUBLICIDADE */}
              {(editingBannerType === 'infeed' || editingBannerType === 'box') && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Nome do Anunciante / Patrocinador *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Cervejaria Heilige / Sicredi"
                        value={bannerFormData.sponsor}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, sponsor: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Segmento / Categoria</label>
                      <input
                        type="text"
                        placeholder="Ex: Gastronomia & Chopp / Finanças"
                        value={bannerFormData.category}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, category: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1">Título do Anúncio *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Heilige Pocket Pub: 16 Torneiras de Chopp & Gastronomia"
                        value={bannerFormData.title}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, title: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-900 mb-1">Texto Descritivo do Anúncio *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Mensagem promocional, diferenciais ou oferta especial..."
                        value={bannerFormData.description}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, description: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-slate-900">
                          Imagem do Anúncio *
                        </label>
                        <div className="flex items-center gap-1 text-[11px]">
                          <button
                            type="button"
                            onClick={() => setBannerImgInputType('upload')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                              bannerImgInputType === 'upload' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            Upload do PC
                          </button>
                          <button
                            type="button"
                            onClick={() => setBannerImgInputType('url')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-colors ${
                              bannerImgInputType === 'url' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            Link URL
                          </button>
                        </div>
                      </div>

                      {bannerImgInputType === 'upload' ? (
                        <div className="flex items-center gap-3">
                          <label className="flex-1 border-2 border-dashed border-slate-300 hover:border-[#FF6D00] rounded-xl p-3 text-center cursor-pointer bg-slate-50 hover:bg-orange-50/20 transition-colors">
                            <Upload className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                            <span className="text-xs font-semibold text-slate-700 block">
                              {bannerImgFileName || 'Clique para escolher imagem do computador'}
                            </span>
                            <span className="text-[10px] text-slate-400">PNG, JPG, WebP</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleBannerImgFileUpload(e.target.files[0], 'image')}
                              className="hidden"
                            />
                          </label>
                          {bannerFormData.image && (
                            <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                              <img src={bannerFormData.image} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            required
                            placeholder="https://images.unsplash.com/..."
                            value={bannerFormData.image}
                            onChange={(e) => setBannerFormData({ ...bannerFormData, image: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                          />
                          {bannerFormData.image && (
                            <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                              <img src={bannerFormData.image} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Texto do Botão CTA</label>
                      <input
                        type="text"
                        placeholder="Ex: Conhecer / Ver Cardápio / Reservar"
                        value={bannerFormData.ctaText}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, ctaText: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Link de Destino</label>
                      <input
                        type="text"
                        placeholder="Ex: /anunciante/heilige-pocket ou https://..."
                        value={bannerFormData.ctaUrl}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, ctaUrl: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp de Conversão Direta</label>
                      <input
                        type="text"
                        placeholder="Ex: 5551999998888 (com DDI e DDD)"
                        value={bannerFormData.whatsapp}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, whatsapp: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-900 mb-1">Mensagem Padrão no WhatsApp</label>
                      <input
                        type="text"
                        placeholder="Ex: Olá! Vi o anúncio no Portal Hoje Eu Vou e gostaria de informações..."
                        value={bannerFormData.whatsappMessage}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, whatsappMessage: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-2 sm:col-span-2">
                      <input
                        type="checkbox"
                        id="adActive"
                        checked={bannerFormData.active}
                        onChange={(e) => setBannerFormData({ ...bannerFormData, active: e.target.checked })}
                        className="w-4 h-4 rounded text-[#FF6D00] focus:ring-[#FF6D00]"
                      />
                      <label htmlFor="adActive" className="text-xs font-bold text-slate-900">
                        Ativar exibição deste anúncio no portal
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Botões do Modal */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-all shadow-md"
                >
                  {editingBannerId ? 'Salvar Alterações do Banner' : 'Publicar Banner no Portal'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                  Agência Respira Comunicação • Publicador de Páginas
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {editingAdvId ? 'Editar Página do Anunciante' : 'Criar Nova Página de Anunciante'}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveAdvertiser} className="p-6 space-y-8">
              {/* Seção 1: Identidade Comercial */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-emerald-700" />
                    1. Identidade Comercial & Selo de Parceiro
                  </h3>
                  <p className="text-xs text-slate-500">Dados principais exibidos no topo da página e nos cards do guia.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nome Comercial do Estabelecimento *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Cervejaria Sonnenbier Santa Cruz"
                      value={formData.name}
                      onChange={(e) => {
                        const newName = e.target.value;
                        if (!editingAdvId && (!formData.slug || formData.slug === formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))) {
                          const autoSlug = newName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9-_]/g, '-').replace(/--+/g, '-');
                          setFormData({ ...formData, name: newName, slug: autoSlug });
                        } else {
                          setFormData({ ...formData, name: newName });
                        }
                      }}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700 font-semibold"
                    />
                  </div>

                  {/* CUSTOM SLUG FIELD */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>Slug / Link Personalizado do Cliente *</span>
                      <span className="text-[10px] text-slate-400 font-mono font-normal">
                        hjeuvou.com.br/<strong>{formData.slug || 'slug-do-cliente'}</strong>
                      </span>
                    </label>
                    <div className="flex items-center rounded-lg border border-slate-200 overflow-hidden focus-within:ring-1 focus-within:ring-[#FF6D00] focus-within:border-[#FF6D00] bg-white">
                      <span className="px-3 py-2 bg-slate-100 text-slate-500 text-xs font-mono border-r border-slate-200 shrink-0">
                        /
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="ex: minha-marca-santacruz"
                        value={formData.slug}
                        onChange={(e) => {
                          const clean = e.target.value
                            .toLowerCase()
                            .normalize('NFD')
                            .replace(/[\u0300-\u036f]/g, '')
                            .replace(/[^a-z0-9-_]/g, '-')
                            .replace(/--+/g, '-');
                          setFormData({ ...formData, slug: clean });
                        }}
                        className="w-full px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none bg-white font-bold"
                      />
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      URL amigável oficial do cliente. Ex: ao acessar <code className="text-[#FF6D00] font-mono">/{formData.slug || 'sua-marca'}</code> o visitante vai direto para esta página.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Segmento / Categoria *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Cervejaria & Gastropub / Hotelaria / Restaurante Germânico"
                      value={formData.segment}
                      onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tagline / Slogan de Destaque
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: A Melhor Experiência Gastronômica do Vale"
                      value={formData.tagline}
                      onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  {/* LOGO OFICIAL DO CLIENTE: SUBIR DO COMPUTADOR OU USAR URL */}
                  <div className="space-y-2.5 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-900">
                          Logo Oficial do Estabelecimento / Cliente *
                        </label>
                        <p className="text-[11px] text-slate-500">
                          A logo é exibida com destaque máximo no topo da página exclusiva do anunciante e nos cards do guia.
                        </p>
                      </div>

                      {/* Selector de Modo: Subir do Computador vs Usar Link */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shrink-0 shadow-2xs self-start sm:self-auto">
                        <button
                          type="button"
                          onClick={() => setLogoInputType('upload')}
                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                            logoInputType === 'upload'
                              ? 'bg-[#FF6D00] text-white shadow-2xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Subir do PC</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setLogoInputType('url')}
                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                            logoInputType === 'url'
                              ? 'bg-[#FF6D00] text-white shadow-2xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Usar Link URL</span>
                        </button>
                      </div>
                    </div>

                    {logoInputType === 'upload' ? (
                      <div>
                        <input
                          type="file"
                          id="logo-upload-input"
                          accept="image/png, image/jpeg, image/svg+xml, image/webp"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleLogoFileUpload(e.target.files[0]);
                            }
                          }}
                          className="hidden"
                        />

                        {formData.logo ? (
                          <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center gap-4">
                            {/* Logo Preview Square */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-50 p-2 shadow-inner border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                              <img
                                src={formData.logo}
                                alt="Prévia da Logo"
                                className="w-full h-full object-contain"
                              />
                            </div>

                            <div className="flex-1 text-center sm:text-left space-y-1">
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Logo carregada com sucesso!</span>
                              </div>
                              {logoFileName && (
                                <p className="text-xs text-slate-700 font-mono truncate max-w-sm">
                                  {logoFileName}
                                </p>
                              )}
                              <p className="text-[11px] text-slate-400">
                                Pronta para publicação na página exclusiva e no guia de estabelecimentos.
                              </p>

                              <div className="pt-1.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                <label
                                  htmlFor="logo-upload-input"
                                  className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors shadow-2xs"
                                >
                                  <Upload className="w-3.5 h-3.5 text-slate-600" />
                                  <span>Subir Outra Imagem</span>
                                </label>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormData(prev => ({ ...prev, logo: '' }));
                                    setLogoFileName('');
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Remover Logo</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <label
                            htmlFor="logo-upload-input"
                            onDragOver={(e) => { e.preventDefault(); setIsLogoDragging(true); }}
                            onDragLeave={() => setIsLogoDragging(false)}
                            onDrop={(e) => {
                              e.preventDefault();
                              setIsLogoDragging(false);
                              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                handleLogoFileUpload(e.dataTransfer.files[0]);
                              }
                            }}
                            className={`cursor-pointer rounded-xl border-2 border-dashed p-6 transition-all text-center flex flex-col items-center justify-center group ${
                              isLogoDragging
                                ? 'border-[#FF6D00] bg-orange-50'
                                : 'border-slate-300 hover:border-[#FF6D00] bg-white hover:bg-orange-50/20'
                            }`}
                          >
                            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF6D00] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform shadow-2xs border border-orange-100">
                              <Upload className="w-6 h-6 stroke-[2.2]" />
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#FF6D00] transition-colors">
                              Clique para escolher a logo do seu computador
                            </span>
                            <span className="text-[11px] text-slate-500 mt-1">
                              ou arraste e solte o arquivo aqui (PNG, SVG, JPG, WebP)
                            </span>
                            <span className="text-[10px] text-slate-400 mt-1.5 font-medium px-2.5 py-0.5 rounded-full bg-slate-100">
                              Recomendado: Logo em PNG transparente ou vetor SVG
                            </span>
                          </label>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Ex: /logos/empresa.svg ou https://site.com/logo.png"
                          value={formData.logo}
                          onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#FF6D00] bg-white font-mono"
                        />
                        {formData.logo && (
                          <div className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
                            <div className="w-12 h-12 rounded-lg bg-slate-50 p-1 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                              <img src={formData.logo} alt="Prévia" className="w-full h-full object-contain" />
                            </div>
                            <div className="text-xs text-slate-600 truncate">
                              <span className="font-bold text-slate-800 block">Prévia da Logo via Link</span>
                              <span className="text-slate-400 text-[11px] font-mono truncate block max-w-xs">{formData.logo}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Selo / Badge
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Patrocinador Master"
                        value={formData.badge}
                        onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Faixa de Preço
                      </label>
                      <select
                        value={formData.priceRange}
                        onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700 bg-white"
                      >
                        <option value="$">$ (Econômico)</option>
                        <option value="$$">$$ (Médio)</option>
                        <option value="$$$">$$$ (Sofisticado)</option>
                        <option value="$$$$">$$$$ (Alta Gastronomia)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Seção 2: Apresentação da Casa & História */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-emerald-700" />
                    2. Apresentação da Casa & Diferenciais
                  </h3>
                  <p className="text-xs text-slate-500">História da marca, diferenciais e especialidades que convencem o leitor.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    História & Proposta do Estabelecimento (Apresentação Editorial)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Conte a história do local, ambiente, valores e por que os moradores e turistas devem visitar..."
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    4 Destaques do Ambiente (Exibidos em bullets)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Destaque 1 (Ex: 16 torneiras de chopp artesanal)"
                      value={formData.highlight1}
                      onChange={(e) => setFormData({ ...formData, highlight1: e.target.value })}
                      className="px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                    <input
                      type="text"
                      placeholder="Destaque 2 (Ex: Deck ao ar livre pet-friendly)"
                      value={formData.highlight2}
                      onChange={(e) => setFormData({ ...formData, highlight2: e.target.value })}
                      className="px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                    <input
                      type="text"
                      placeholder="Destaque 3 (Ex: Forno a lenha e receitas germânicas)"
                      value={formData.highlight3}
                      onChange={(e) => setFormData({ ...formData, highlight3: e.target.value })}
                      className="px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                    <input
                      type="text"
                      placeholder="Destaque 4 (Ex: Música ao vivo às sextas e sábados)"
                      value={formData.highlight4}
                      onChange={(e) => setFormData({ ...formData, highlight4: e.target.value })}
                      className="px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[11px] font-bold text-slate-700 block">Especialidade / Prato 1</span>
                    <input
                      type="text"
                      placeholder="Nome do Prato/Chope (Ex: Eisbein à Moda Antiga)"
                      value={formData.spec1Name}
                      onChange={(e) => setFormData({ ...formData, spec1Name: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Descrição dos ingredientes e sabor..."
                      value={formData.spec1Desc}
                      onChange={(e) => setFormData({ ...formData, spec1Desc: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[11px] font-bold text-slate-700 block">Especialidade / Prato 2</span>
                    <input
                      type="text"
                      placeholder="Nome do Prato/Chope (Ex: Burger do Mestre Cervejeiro)"
                      value={formData.spec2Name}
                      onChange={(e) => setFormData({ ...formData, spec2Name: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Descrição dos ingredientes e sabor..."
                      value={formData.spec2Desc}
                      onChange={(e) => setFormData({ ...formData, spec2Desc: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Seção 3: Mídia, Fotos & Vídeo Interno */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Video className="w-4 h-4 text-emerald-700" />
                    3. Imagens da Casa & Vídeo de Apresentação Interno
                  </h3>
                  <p className="text-xs text-slate-500">Vídeo tour (YouTube ID) e fotos em alta definição do local.</p>
                </div>

                {/* Foto Principal / Capa Hero com suporte a Upload do PC */}
                <div className="p-3.5 bg-slate-50/70 rounded-2xl border border-slate-200/80 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-800">
                        Foto Panorâmica Principal / Capa Hero (16:9)
                      </label>
                      <p className="text-[11px] text-slate-500">
                        Imagem de destaque no topo da página exclusiva do estabelecimento.
                      </p>
                    </div>

                    {/* Mode Toggle */}
                    <div className="inline-flex rounded-lg bg-slate-200/80 p-0.5 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setHeroInputType('upload')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${
                          heroInputType === 'upload'
                            ? 'bg-[#FF6D00] text-white shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Subir do PC</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroInputType('url')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${
                          heroInputType === 'url'
                            ? 'bg-[#FF6D00] text-white shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Usar Link URL</span>
                      </button>
                    </div>
                  </div>

                  {heroInputType === 'upload' ? (
                    <div>
                      <input
                        type="file"
                        id="hero-upload-input"
                        accept="image/png, image/jpeg, image/webp"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleHeroFileUpload(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                      />

                      {formData.heroImage ? (
                        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-3">
                          <div className="relative aspect-video sm:aspect-21/9 max-h-48 w-full rounded-lg overflow-hidden bg-slate-900 border border-slate-200">
                            <img
                              src={formData.heroImage}
                              alt="Prévia da Capa Hero"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                              <span className="text-white text-xs font-semibold drop-shadow">
                                Prévia da Capa Panorâmica
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Capa anexada</span>
                              </span>
                              {heroFileName && (
                                <span className="text-xs text-slate-600 font-mono truncate max-w-xs">
                                  {heroFileName}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <label
                                htmlFor="hero-upload-input"
                                className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors shadow-2xs"
                              >
                                <Upload className="w-3.5 h-3.5 text-slate-600" />
                                <span>Subir Outra Foto</span>
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setFormData(prev => ({ ...prev, heroImage: '' }));
                                  setHeroFileName('');
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Remover</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <label
                          htmlFor="hero-upload-input"
                          onDragOver={(e) => { e.preventDefault(); setIsHeroDragging(true); }}
                          onDragLeave={() => setIsHeroDragging(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsHeroDragging(false);
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              handleHeroFileUpload(e.dataTransfer.files[0]);
                            }
                          }}
                          className={`cursor-pointer rounded-xl border-2 border-dashed p-6 transition-all text-center flex flex-col items-center justify-center group ${
                            isHeroDragging
                              ? 'border-[#FF6D00] bg-orange-50'
                              : 'border-slate-300 hover:border-[#FF6D00] bg-white hover:bg-orange-50/20'
                          }`}
                        >
                          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF6D00] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform shadow-2xs border border-orange-100">
                            <Upload className="w-6 h-6 stroke-[2.2]" />
                          </div>
                          <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#FF6D00] transition-colors">
                            Clique para subir a foto de capa panorâmica do seu computador
                          </span>
                          <span className="text-[11px] text-slate-500 mt-1">
                            ou arraste a foto aqui (16:9 em JPG, WebP ou PNG)
                          </span>
                        </label>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/photo-..."
                        value={formData.heroImage}
                        onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#FF6D00] bg-white font-mono"
                      />
                      {formData.heroImage && (
                        <div className="relative aspect-video sm:aspect-21/9 max-h-40 w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-2xs">
                          <img
                            src={formData.heroImage}
                            alt="Prévia da Capa via URL"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
                            <span className="text-white text-xs font-semibold drop-shadow">
                              Prévia da Capa via Link URL
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Galeria Foto 1 (URL)
                    </label>
                    <input
                      type="url"
                      value={formData.gallery1}
                      onChange={(e) => setFormData({ ...formData, gallery1: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Galeria Foto 2 (URL)
                    </label>
                    <input
                      type="url"
                      value={formData.gallery2}
                      onChange={(e) => setFormData({ ...formData, gallery2: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Galeria Foto 3 (URL)
                    </label>
                    <input
                      type="url"
                      value={formData.gallery3}
                      onChange={(e) => setFormData({ ...formData, gallery3: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                  </div>
                </div>

                {/* Video Interno */}
                <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/80 space-y-3">
                  <span className="text-xs font-bold text-emerald-900 block flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-emerald-700" />
                    Configuração do Vídeo Tour Interno (Player Nativo)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        ID do Vídeo no YouTube (Ex: fJ9rUzIMcZQ ou link)
                      </label>
                      <input
                        type="text"
                        value={formData.videoId}
                        onChange={(e) => setFormData({ ...formData, videoId: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Título da Apresentação em Vídeo
                      </label>
                      <input
                        type="text"
                        value={formData.videoTitle}
                        onChange={(e) => setFormData({ ...formData, videoTitle: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Descrição Curta do Tour Virtual
                    </label>
                    <input
                      type="text"
                      value={formData.videoDescription}
                      onChange={(e) => setFormData({ ...formData, videoDescription: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Seção 4: Contato, WhatsApp & Localização */}
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                    4. Botão de Reserva no WhatsApp & Localização
                  </h3>
                  <p className="text-xs text-slate-500">Canais diretos de atendimento sem intermediários.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Número do WhatsApp Comercial (com DDD) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: 5551999998888"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Telefone Fixo / Recepção
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: (51) 3715-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mensagem Pré-configurada ao Clicar no WhatsApp
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Olá! Vim pelo Portal Santa Cruz e gostaria de reservar uma mesa..."
                      value={formData.whatsappMessage}
                      onChange={(e) => setFormData({ ...formData, whatsappMessage: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Endereço Completo em Santa Cruz do Sul
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Rua Marechal Floriano, 500 - Centro"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>

                    <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Horário de Funcionamento
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Terça a Domingo das 18h às 23h30"
                      value={formData.hours}
                      onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>
                </div>
              </div>

              {/* Seção 5: Sistema de Cupons & Vouchers Promocionais */}
              <div className="space-y-4 p-5 rounded-2xl bg-amber-50/70 border border-amber-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-[#FF6D00] text-white rounded-xl shadow-xs">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        5. Cupom Promocional / Voucher Exclusivo
                      </h3>
                      <p className="text-xs text-slate-500">
                        Incentive os usuários que acessam o portal a visitarem o estabelecimento através de um código de desconto ou brinde.
                      </p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer self-start sm:self-auto px-3 py-1.5 bg-white rounded-xl border border-amber-200 shadow-2xs">
                    <input
                      type="checkbox"
                      checked={formData.couponActive}
                      onChange={(e) => setFormData({ ...formData, couponActive: e.target.checked })}
                      className="rounded border-slate-300 text-[#FF6D00] focus:ring-[#FF6D00] h-4 w-4"
                    />
                    <span className="text-xs font-bold text-slate-900">Ativar Cupom</span>
                  </label>
                </div>

                {formData.couponActive && (
                  <div className="space-y-4 pt-3 border-t border-amber-200/60">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">
                          Código do Cupom * (ex: HEILIGE10, AGUAS15)
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: HEILIGE10"
                          value={formData.couponCode}
                          onChange={(e) => setFormData({ ...formData, couponCode: e.target.value.toUpperCase() })}
                          className="w-full px-3 py-2 text-xs font-mono font-bold uppercase rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">
                          Benefício / Desconto * (ex: 10% OFF, Chopp Duplo)
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: 10% OFF"
                          value={formData.couponDiscount}
                          onChange={(e) => setFormData({ ...formData, couponDiscount: e.target.value })}
                          className="w-full px-3 py-2 text-xs font-bold text-[#FF6D00] rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Descrição do Benefício
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: 10% de desconto em todo o cardápio e chopes artesanais da casa."
                        value={formData.couponDescription}
                        onChange={(e) => setFormData({ ...formData, couponDescription: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Regras de Utilização
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: Válido de terça a quinta mediante apresentação do código."
                          value={formData.couponRules}
                          onChange={(e) => setFormData({ ...formData, couponRules: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Validade do Voucher
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: Válido até 31/12/2026"
                          value={formData.couponExpiry}
                          onChange={(e) => setFormData({ ...formData, couponExpiry: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Botões de Ação */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-card transition-all"
                >
                  {editingAdvId ? 'Salvar Alterações da Página' : 'Publicar Página do Anunciante'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. MODAL DE CRIAÇÃO / EDIÇÃO DE EVENTOS (PÁGINAS PAGAS) */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  Controle de Eventos &amp; Páginas Próprias
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {editingEventId ? 'Editar Evento Oficial' : 'Publicar Novo Evento'}
                </h2>
              </div>
              <button
                onClick={() => setIsEventModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Título do Evento *</label>
                  <input
                    type="text"
                    required
                    value={eventFormData.title}
                    onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                    placeholder="Ex: Show Nacional Alok em Santa Cruz"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Subtítulo / Chamada do Evento</label>
                  <input
                    type="text"
                    value={eventFormData.subtitle}
                    onChange={(e) => setEventFormData({ ...eventFormData, subtitle: e.target.value })}
                    placeholder="Ex: Uma noite inesquecível de música eletrônica na arena principal"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Categoria do Evento *</label>
                  <select
                    value={eventFormData.category}
                    onChange={(e) => {
                      const cat = e.target.value;
                      const catNames = {
                        show: 'Música & Shows',
                        oktoberfest: 'Oktoberfest & Tradição',
                        esportes: 'Esportes & Automobilismo',
                        cultura: 'Cultura & Festivais',
                        gastronomia: 'Gastronomia & Cerveja',
                        teatro: 'Teatro & Stand Up',
                        cinema: 'Cinema'
                      };
                      setEventFormData({ ...eventFormData, category: cat, categoryName: catNames[cat] || cat });
                    }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] bg-white"
                  >
                    <option value="show">Música & Shows</option>
                    <option value="oktoberfest">Oktoberfest & Tradição</option>
                    <option value="esportes">Esportes & Automobilismo</option>
                    <option value="cultura">Cultura & Festivais</option>
                    <option value="teatro">Teatro & Stand Up</option>
                    <option value="gastronomia">Gastronomia & Feiras</option>
                    <option value="cinema">Cinema & Audiovisual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Data / Período Exibido *</label>
                  <input
                    type="text"
                    required
                    value={eventFormData.dateLabel}
                    onChange={(e) => setEventFormData({ ...eventFormData, dateLabel: e.target.value })}
                    placeholder="Ex: 24 de Outubro de 2026"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Horário de Início</label>
                  <input
                    type="text"
                    value={eventFormData.time}
                    onChange={(e) => setEventFormData({ ...eventFormData, time: e.target.value })}
                    placeholder="Ex: 21:00 às 04:00"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Local do Evento *</label>
                  <input
                    type="text"
                    required
                    value={eventFormData.location}
                    onChange={(e) => setEventFormData({ ...eventFormData, location: e.target.value })}
                    placeholder="Ex: Parque da Oktoberfest"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Endereço Completo</label>
                  <input
                    type="text"
                    value={eventFormData.address}
                    onChange={(e) => setEventFormData({ ...eventFormData, address: e.target.value })}
                    placeholder="Ex: Rua Galvão Costa, 755 - Centro, Santa Cruz do Sul - RS"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Preço / Ingressos *</label>
                  <input
                    type="text"
                    value={eventFormData.price}
                    onChange={(e) => setEventFormData({ ...eventFormData, price: e.target.value })}
                    placeholder="Ex: A partir de R$ 40,00"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Link de Compra de Ingressos (ticketUrl)</label>
                  <input
                    type="url"
                    value={eventFormData.ticketUrl}
                    onChange={(e) => setEventFormData({ ...eventFormData, ticketUrl: e.target.value })}
                    placeholder="https://sympla.com.br/..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-6 p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-900">
                    <input
                      type="checkbox"
                      checked={eventFormData.sponsored}
                      onChange={(e) => setEventFormData({ ...eventFormData, sponsored: e.target.checked })}
                      className="w-4 h-4 text-[#FF6D00] rounded focus:ring-0"
                    />
                    <span>★ Marcar como Evento Pago Oficial (destaque com badge dourado e prioridade)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={eventFormData.isFree}
                      onChange={(e) => setEventFormData({ ...eventFormData, isFree: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded focus:ring-0"
                    />
                    <span>Entrada Franca / Gratuito</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">URL da Imagem de Capa (Poster) *</label>
                  <input
                    type="url"
                    required
                    value={eventFormData.coverImage}
                    onChange={(e) => setEventFormData({ ...eventFormData, coverImage: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Vídeo Teaser (YouTube URL ou ID)</label>
                  <input
                    type="text"
                    value={eventFormData.videoUrl}
                    onChange={(e) => setEventFormData({ ...eventFormData, videoUrl: e.target.value })}
                    placeholder="Ex: https://www.youtube.com/watch?v=fJ9rUzIMcZQ"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Produtora / Organizador</label>
                  <input
                    type="text"
                    value={eventFormData.producer}
                    onChange={(e) => setEventFormData({ ...eventFormData, producer: e.target.value })}
                    placeholder="Ex: Opus Entretenimento & Assemp"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp de Informações</label>
                  <input
                    type="text"
                    value={eventFormData.whatsapp}
                    onChange={(e) => setEventFormData({ ...eventFormData, whatsapp: e.target.value })}
                    placeholder="5551999998888"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Descrição Completa do Evento *</label>
                  <textarea
                    rows={4}
                    required
                    value={eventFormData.description}
                    onChange={(e) => setEventFormData({ ...eventFormData, description: e.target.value })}
                    placeholder="Escreva os detalhes, atrações confirmadas, setores do evento, cronograma..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold shadow-md transition-all"
                >
                  {editingEventId ? 'Salvar Alterações do Evento' : 'Publicar Evento Oficial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL DE CRIAÇÃO / EDIÇÃO DE ESTADIAS (HOTÉIS, POUSADAS, AIRBNB) */}
      {isStayModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  Guia Oficial de Estadias &amp; Hospedagem
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {editingStayId ? 'Editar Hospedagem' : 'Cadastrar Nova Hospedagem'}
                </h2>
              </div>
              <button
                onClick={() => setIsStayModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveStay} className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Nome da Hospedagem / Imóvel *</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.name}
                    onChange={(e) => setStayFormData({ ...stayFormData, name: e.target.value })}
                    placeholder="Ex: Hotel Charrua Centro / Loft Túnel Verde Airbnb"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Tipo de Hospedagem *</label>
                  <select
                    value={stayFormData.type}
                    onChange={(e) => setStayFormData({ ...stayFormData, type: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] bg-white"
                  >
                    <option value="hotel">Hotel</option>
                    <option value="pousada">Pousada</option>
                    <option value="airbnb">Airbnb / Loft</option>
                    <option value="cabana">Cabana de Charme</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Tarifa Média por Noite *</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.pricePerNight}
                    onChange={(e) => setStayFormData({ ...stayFormData, pricePerNight: e.target.value })}
                    placeholder="Ex: R$ 250"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Nota da Tarifa</label>
                  <input
                    type="text"
                    value={stayFormData.priceNote}
                    onChange={(e) => setStayFormData({ ...stayFormData, priceNote: e.target.value })}
                    placeholder="Ex: por noite • quarto duplo com café"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Cidade *</label>
                  <select
                    value={stayFormData.city}
                    onChange={(e) => setStayFormData({ ...stayFormData, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] bg-white"
                  >
                    <option value="Santa Cruz do Sul">Santa Cruz do Sul</option>
                    <option value="Vera Cruz">Vera Cruz</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Bairro</label>
                  <input
                    type="text"
                    value={stayFormData.neighborhood}
                    onChange={(e) => setStayFormData({ ...stayFormData, neighborhood: e.target.value })}
                    placeholder="Ex: Centro / Higienópolis / Linha Santa Cruz"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Distância Estratégica</label>
                  <input
                    type="text"
                    value={stayFormData.distance}
                    onChange={(e) => setStayFormData({ ...stayFormData, distance: e.target.value })}
                    placeholder="Ex: 500m do Túnel Verde • 800m da Oktoberfest"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Endereço Completo</label>
                  <input
                    type="text"
                    value={stayFormData.address}
                    onChange={(e) => setStayFormData({ ...stayFormData, address: e.target.value })}
                    placeholder="Ex: Rua Marechal Floriano, 230 - Centro, Santa Cruz do Sul - RS"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2 p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-900">
                    <input
                      type="checkbox"
                      checked={stayFormData.isPaid}
                      onChange={(e) => setStayFormData({ ...stayFormData, isPaid: e.target.checked })}
                      className="w-4 h-4 text-[#FF6D00] rounded focus:ring-0"
                    />
                    <span>★ Anúncio Pago / Verificado (recebe selo de parceiro oficial e prioridade nas buscas)</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">URL da Imagem de Capa *</label>
                  <input
                    type="url"
                    required
                    value={stayFormData.coverImage}
                    onChange={(e) => setStayFormData({ ...stayFormData, coverImage: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp para Reservas Diretas *</label>
                  <input
                    type="text"
                    required
                    value={stayFormData.whatsapp}
                    onChange={(e) => setStayFormData({ ...stayFormData, whatsapp: e.target.value })}
                    placeholder="Ex: 5551999912345"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Link de Reserva Externa (Airbnb / Booking / Site)</label>
                  <input
                    type="url"
                    value={stayFormData.bookingUrl}
                    onChange={(e) => setStayFormData({ ...stayFormData, bookingUrl: e.target.value })}
                    placeholder="https://airbnb.com.br/rooms/..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Anfitrião / Contato Responsável</label>
                  <input
                    type="text"
                    value={stayFormData.hostName}
                    onChange={(e) => setStayFormData({ ...stayFormData, hostName: e.target.value })}
                    placeholder="Ex: Gerência de Reservas Charrua / Mariana (Superhost)"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Comodidades (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={stayFormData.amenities}
                    onChange={(e) => setStayFormData({ ...stayFormData, amenities: e.target.value })}
                    placeholder="Ex: Wi-Fi Fibra, Café da Manhã Colonial, Piscina Térmica, Ar-Condicionado, Pet Friendly"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Slogan / Tagline Curta</label>
                  <input
                    type="text"
                    value={stayFormData.tagline}
                    onChange={(e) => setStayFormData({ ...stayFormData, tagline: e.target.value })}
                    placeholder="Ex: Tradição, conforto e a melhor localização de Santa Cruz do Sul"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Descrição Completa da Hospedagem *</label>
                  <textarea
                    rows={4}
                    required
                    value={stayFormData.description}
                    onChange={(e) => setStayFormData({ ...stayFormData, description: e.target.value })}
                    placeholder="Descreva as suítes, ambiente, diferenciais para quem viaja a lazer ou eventos..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsStayModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold shadow-md transition-all"
                >
                  {editingStayId ? 'Salvar Alterações da Estadia' : 'Publicar Página da Hospedagem'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL DE CRIAÇÃO / EDIÇÃO DE PONTO TURÍSTICO */}
      {isTouristSpotModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider block">
                  Guia Regional • Pontos Turísticos
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {editingTouristSpotId ? 'Editar Ponto Turístico' : '+ Novo Ponto Turístico'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTouristSpotModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveTouristSpot} className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Nome do Ponto Turístico *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Lago Dourado"
                    value={touristSpotFormData.title}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Município / Região *</label>
                  <select
                    value={touristSpotFormData.city}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 bg-white"
                  >
                    <option value="Santa Cruz do Sul">Santa Cruz do Sul</option>
                    <option value="Vera Cruz">Vera Cruz</option>
                    <option value="Região dos Vales">Região dos Vales</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Categoria *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Parque Ecológico & Lazer"
                    value={touristSpotFormData.category}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Frase de Destaque / Slogan</label>
                  <input
                    type="text"
                    placeholder="Ex: O espelho d'água mais famoso da região para caminhadas e pôr do sol"
                    value={touristSpotFormData.tagline}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, tagline: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">URL da Foto Principal (16:9) *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={touristSpotFormData.image}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, image: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 font-mono"
                  />
                  {touristSpotFormData.image && (
                    <div className="mt-2 aspect-video w-48 rounded-xl overflow-hidden border border-slate-200">
                      <img src={touristSpotFormData.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Entrada / Ingresso</label>
                  <input
                    type="text"
                    placeholder="Ex: Entrada Gratuita"
                    value={touristSpotFormData.admission}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, admission: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Localização / Endereço</label>
                  <input
                    type="text"
                    placeholder="Ex: Bairro Várzea - Santa Cruz do Sul - RS"
                    value={touristSpotFormData.address}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, address: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Descrição do Ponto Turístico *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Descreva as atrações, história e atmosfera do local..."
                    value={touristSpotFormData.description}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Dica de Roteiro</label>
                  <input
                    type="text"
                    placeholder="Ex: Vá no final da tarde para curtir o pôr do sol na beira do lago."
                    value={touristSpotFormData.routeTip}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, routeTip: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Destaques (separados por vírgula)</label>
                  <input
                    type="text"
                    placeholder="Ex: Pista de 6 km, Pôr do Sol, Fácil Acesso"
                    value={touristSpotFormData.highlights}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, highlights: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Bloco de Configuração de Estabelecimentos */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-[#FF6D00]" />
                    <span className="text-xs font-bold text-slate-900">
                      Estabelecimentos &amp; Comércio no Ponto Turístico
                    </span>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={touristSpotFormData.hasEstablishments}
                      onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, hasEstablishments: e.target.checked })}
                      className="rounded border-slate-300 text-[#FF6D00] focus:ring-[#FF6D00] h-4 w-4"
                    />
                    <span className="text-xs font-bold text-slate-800">Possui Estabelecimentos</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nota sobre os Estabelecimentos (restaurantes, quiosques, aluguel de bikes, etc.)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Restaurantes, quiosques e aluguel de bikes no local"
                    value={touristSpotFormData.establishmentsNote}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, establishmentsNote: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estrutura &amp; Comodidades (separadas por vírgula)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Restaurante & Bar, Sanitários, Água Quente Chimarrão, Estacionamento"
                    value={touristSpotFormData.amenities}
                    onChange={(e) => setTouristSpotFormData({ ...touristSpotFormData, amenities: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>
              </div>

              {/* Botões do Modal */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsTouristSpotModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-md transition-all"
                >
                  {editingTouristSpotId ? 'Salvar Alterações do Ponto Turístico' : 'Cadastrar Ponto Turístico'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. MODAL DE CRIAÇÃO / EDIÇÃO DE ESPETÁCULO DE TEATRO */}
      {isTheaterModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  Cultura &amp; Palcos • Peças e Comédia
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {editingTheaterId ? 'Editar Espetáculo Teatral' : '+ Novo Espetáculo de Teatro'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTheaterModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveTheater} className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Título do Espetáculo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Noite Gaúcha de Stand-Up Comedy"
                    value={theaterFormData.title}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Categoria *</label>
                  <select
                    value={theaterFormData.category}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] bg-white"
                  >
                    <option value="Comédia Stand-Up">Comédia Stand-Up</option>
                    <option value="Peça Teatral">Peça Teatral</option>
                    <option value="Infantil & Família">Infantil &amp; Família</option>
                    <option value="Show Musical">Show Musical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Gênero / Estilo</label>
                  <input
                    type="text"
                    placeholder="Ex: Humor & Entretenimento"
                    value={theaterFormData.genre}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, genre: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Classificação Indicativa</label>
                  <select
                    value={theaterFormData.rating}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, rating: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] bg-white"
                  >
                    <option value="Livre">Livre</option>
                    <option value="12 Anos">12 Anos</option>
                    <option value="14 Anos">14 Anos</option>
                    <option value="16 Anos">16 Anos</option>
                    <option value="18 Anos">18 Anos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Duração</label>
                  <input
                    type="text"
                    placeholder="Ex: 75 min"
                    value={theaterFormData.duration}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, duration: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">URL do Pôster / Imagem de Divulgação *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={theaterFormData.poster}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, poster: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00] font-mono"
                  />
                  {theaterFormData.poster && (
                    <div className="mt-2 aspect-[16/10] w-48 rounded-xl overflow-hidden border border-slate-200">
                      <img src={theaterFormData.poster} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Data da Apresentação *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 28 de Outubro de 2026"
                    value={theaterFormData.date}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, date: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Horário *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 20h30"
                    value={theaterFormData.time}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, time: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Teatro / Palco *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Teatro Mauá"
                    value={theaterFormData.theater}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, theater: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Endereço do Local</label>
                  <input
                    type="text"
                    placeholder="Ex: Rua Cristóvão Colombo, 366 - Centro"
                    value={theaterFormData.address}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, address: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Valor dos Ingressos</label>
                  <input
                    type="text"
                    placeholder="Ex: A partir de R$ 50,00"
                    value={theaterFormData.ticketPrice}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, ticketPrice: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Link de Compra de Ingressos</label>
                  <input
                    type="text"
                    placeholder="Ex: https://www.sympla.com.br/..."
                    value={theaterFormData.ticketUrl}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, ticketUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Elenco / Artistas</label>
                  <input
                    type="text"
                    placeholder="Ex: Artistas Convidados, Comediantes e Convidados Especiais"
                    value={theaterFormData.cast}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, cast: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 mb-1">Sinopse / Descrição da Peça *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Conte a proposta da apresentação, piadas ou enredo..."
                    value={theaterFormData.synopsis}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, synopsis: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
                  />
                </div>
              </div>

              {/* Patrocinador / Apoiador Cultural (Enxuto e Mapeado) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FF6D00]" />
                    <span className="text-xs font-bold text-slate-900">
                      Patrocinador / Apoiador Cultural (Opcional)
                    </span>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={theaterFormData.featured}
                      onChange={(e) => setTheaterFormData({ ...theaterFormData, featured: e.target.checked })}
                      className="rounded border-slate-300 text-[#FF6D00] focus:ring-[#FF6D00] h-4 w-4"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      Destacar como Cartaz Principal
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome do Patrocinador / Marca
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Sicredi Vale do Rio Pardo (ou deixe em branco se não houver)"
                    value={theaterFormData.sponsor}
                    onChange={(e) => setTheaterFormData({ ...theaterFormData, sponsor: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Exibido de forma discreta e elegante no espetáculo (sem banners ou botões invasivos).
                  </p>
                </div>
              </div>

              {/* Botões do Modal */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsTheaterModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold shadow-md transition-all"
                >
                  {editingTheaterId ? 'Salvar Alterações do Espetáculo' : 'Publicar Espetáculo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* MODAL DE CRIAÇÃO / EDIÇÃO DE PALESTRAS & PALESTRANTES */}
      {isLectureModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-[#FF6D00] uppercase tracking-wider block">
                  Negócios &amp; Desenvolvimento Pessoal • Santa Cruz do Sul
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {editingLectureId ? `Editar Palestra: ${lectureFormData.speakerName}` : '+ Cadastrar Nova Palestra & Palestrante'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLectureModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveLecture} className="p-6 sm:p-8 space-y-6">
              
              {/* SEÇÃO 1: PERFIL DO PALESTRANTE */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FF6D00]" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    1. Perfil Profissional do Palestrante
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Nome Completo do Palestrante *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Marcos Piangers"
                      value={lectureFormData.speakerName}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, speakerName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Cargo / Especialidade / Credencial Resumida *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Autor best-seller & 4x Palestrante TEDx"
                      value={lectureFormData.speakerRole}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, speakerRole: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">URL da Foto Profissional do Palestrante *</label>
                    <input
                      type="text"
                      required
                      placeholder="https://..."
                      value={lectureFormData.speakerPhoto}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, speakerPhoto: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp para Contratação Comercial</label>
                    <input
                      type="text"
                      placeholder="Ex: 5551999887766 (apenas dígitos)"
                      value={lectureFormData.whatsapp}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, whatsapp: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">E-mail para Contratação</label>
                    <input
                      type="email"
                      placeholder="contato@palestrante.com.br"
                      value={lectureFormData.email}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Site Oficial</label>
                    <input
                      type="text"
                      placeholder="https://palestrante.com.br"
                      value={lectureFormData.website}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, website: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Instagram</label>
                    <input
                      type="text"
                      placeholder="@usuario"
                      value={lectureFormData.instagram}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, instagram: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Biografia Completa do Palestrante *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Histórico, publicações, prêmios e trajetória profissional..."
                    value={lectureFormData.speakerBio}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, speakerBio: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Credenciais &amp; Conquistas (1 por linha)</label>
                  <textarea
                    rows={2}
                    placeholder="Autor best-seller com mais de 500 mil cópias&#10;Mais de 50 milhões de views no TEDx&#10;Consultor corporativo de grandes marcas"
                    value={lectureFormData.speakerCredentials}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, speakerCredentials: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>
              </div>

              {/* SEÇÃO 2: DADOS DA PALESTRA & TEMA */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <Presentation className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    2. Dados da Palestra &amp; Informações de Ingressos
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Título da Palestra *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: O Poder do Entusiasmo & A Magia das Conexões Humanas"
                    value={lectureFormData.title}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Tema / Eixo Central *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Liderança, Futuro do Trabalho & Relações Humanas"
                      value={lectureFormData.theme}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, theme: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">
                      Slug Único Direto (ex: /marcos-piangers-palestra) *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="marcos-piangers-palestra"
                        value={lectureFormData.slug}
                        onChange={(e) => setLectureFormData({ ...lectureFormData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00] font-mono text-[#FF6D00]"
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      URL Direta: <strong>hjeuvou.com.br/{lectureFormData.slug || 'sua-palestra'}</strong>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Data *</label>
                    <input
                      type="text"
                      required
                      placeholder="18 de Novembro de 2026"
                      value={lectureFormData.date}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, date: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Horário *</label>
                    <input
                      type="text"
                      required
                      placeholder="19:30"
                      value={lectureFormData.time}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, time: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Valores de Ingressos *</label>
                    <input
                      type="text"
                      required
                      placeholder="R$ 85 (Promocional) • R$ 120 (Inteira)"
                      value={lectureFormData.ticketPrice}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, ticketPrice: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Local da Palestra *</label>
                    <input
                      type="text"
                      required
                      placeholder="Auditório Central UNISC"
                      value={lectureFormData.venue}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, venue: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Endereço Completo</label>
                    <input
                      type="text"
                      placeholder="Av. Independência, 2293 - Bairro Universitário"
                      value={lectureFormData.address}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, address: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Link para Compra de Ingressos (Sympla, etc.)</label>
                    <input
                      type="text"
                      placeholder="https://sympla.com.br/sua-palestra"
                      value={lectureFormData.ticketUrl}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, ticketUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Realização / Entidades Organizadoras</label>
                    <input
                      type="text"
                      placeholder="Ex: Assemp & ACI Santa Cruz do Sul"
                      value={lectureFormData.organizer}
                      onChange={(e) => setLectureFormData({ ...lectureFormData, organizer: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Sinopse da Palestra *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Descrição detalhada sobre os aprendizados que o público terá..."
                    value={lectureFormData.synopsis}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, synopsis: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Tópicos Abordados (1 por linha)</label>
                  <textarea
                    rows={3}
                    placeholder="Como cultivar entusiasmo genuíno nas equipes&#10;Inteligência emocional frente à IA&#10;Liderança humanizada e engajamento"
                    value={lectureFormData.topics}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, topics: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>
              </div>

              {/* SEÇÃO 3: VÍDEO CONVITE OFICIAL */}
              <div className="p-5 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-4">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#FF6D00]" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    3. Vídeo Convite Oficial para Santa Cruz do Sul
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    URL do Vídeo Convite (YouTube ou link)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    value={lectureFormData.videoConviteUrl}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, videoConviteUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Recado / Mensagem do Palestrante para a Região</label>
                  <input
                    type="text"
                    placeholder="Ex: Marcos Piangers gravou um recado especial convidando você e sua equipe para esta noite inesquecível em Santa Cruz do Sul!"
                    value={lectureFormData.videoConviteNote}
                    onChange={(e) => setLectureFormData({ ...lectureFormData, videoConviteNote: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#FF6D00]"
                  />
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsLectureModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  {editingLectureId ? 'Salvar Alterações da Palestra' : 'Publicar Palestra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE CRIAÇÃO / EDIÇÃO DE AÇÕES SOCIAIS */}
      {isSocialModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-wider block">
                  Ações Comunitárias &amp; Saúde Social • Santa Cruz do Sul
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {editingSocialId ? `Editar Campanha: ${socialFormData.title}` : '+ Cadastrar Nova Campanha Solidária'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSocialModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveSocial} className="p-6 sm:p-8 space-y-6">
              
              {/* SEÇÃO 1: CAUSA & ENTIDADE */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-600 fill-current" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    1. Identificação da Causa &amp; Entidade
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Título da Campanha Solidária *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Campanha de Doação de Sangue • Cada Gota Salva Vidas"
                      value={socialFormData.title}
                      onChange={(e) => setSocialFormData({ ...socialFormData, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Nome Curto *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Doação de Sangue Hemovida"
                      value={socialFormData.shortTitle}
                      onChange={(e) => setSocialFormData({ ...socialFormData, shortTitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Entidade Responsável *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Hemovida • Hospital Santa Cruz"
                      value={socialFormData.organization}
                      onChange={(e) => setSocialFormData({ ...socialFormData, organization: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Causa / Área *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Doação de Sangue & Medula Óssea"
                      value={socialFormData.cause}
                      onChange={(e) => setSocialFormData({ ...socialFormData, cause: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Nível de Urgência / Status *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Urgente • Estoque Crítico O- e A-"
                      value={socialFormData.urgencyLevel}
                      onChange={(e) => setSocialFormData({ ...socialFormData, urgencyLevel: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">
                      Slug Único Direto (ex: /doacao-de-sangue-hemovida) *
                    </label>
                    <input
                      type="text"
                      placeholder="doacao-de-sangue-hemovida"
                      value={socialFormData.slug}
                      onChange={(e) => setSocialFormData({ ...socialFormData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500 font-mono text-rose-600"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      URL Direta: <strong>hjeuvou.com.br/{socialFormData.slug || 'sua-campanha'}</strong>
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">URL da Foto de Capa *</label>
                    <input
                      type="text"
                      required
                      placeholder="https://..."
                      value={socialFormData.coverImage}
                      onChange={(e) => setSocialFormData({ ...socialFormData, coverImage: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>
              </div>

              {/* SEÇÃO 2: LOCAIS DE DOAÇÃO & ATENDIMENTO */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    2. Postos de Doação, Horários &amp; Contatos
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Nome do Local / Ponto de Coleta *</label>
                    <input
                      type="text"
                      placeholder="Ex: Hemovida Santa Cruz (Hospital Santa Cruz)"
                      value={socialFormData.locationPlace}
                      onChange={(e) => setSocialFormData({ ...socialFormData, locationPlace: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Endereço Completo *</label>
                    <input
                      type="text"
                      placeholder="Ex: Rua Fernando Abott, 174 - Centro"
                      value={socialFormData.locationAddress}
                      onChange={(e) => setSocialFormData({ ...socialFormData, locationAddress: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Horário de Atendimento *</label>
                    <input
                      type="text"
                      placeholder="Ex: Segunda a Sexta das 07:30 às 13:00"
                      value={socialFormData.locationSchedule}
                      onChange={(e) => setSocialFormData({ ...socialFormData, locationSchedule: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">Telefone Oficial</label>
                    <input
                      type="text"
                      placeholder="(51) 3713-7400"
                      value={socialFormData.phone}
                      onChange={(e) => setSocialFormData({ ...socialFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">WhatsApp</label>
                    <input
                      type="text"
                      placeholder="5551999881122"
                      value={socialFormData.whatsapp}
                      onChange={(e) => setSocialFormData({ ...socialFormData, whatsapp: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Chave PIX Solidária (opcional)</label>
                  <input
                    type="text"
                    placeholder="Ex: 90.170.218/0001-90 (CNPJ) ou email"
                    value={socialFormData.pixKey}
                    onChange={(e) => setSocialFormData({ ...socialFormData, pixKey: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500 font-mono"
                  />
                </div>
              </div>

              {/* SEÇÃO 3: REQUISITOS & COMO AJUDAR */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    3. Detalhamento &amp; Requisitos para a População
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Resumo do Apelo Solidário *</label>
                  <input
                    type="text"
                    required
                    placeholder="Frase curta chamando a comunidade para ajudar..."
                    value={socialFormData.synopsis}
                    onChange={(e) => setSocialFormData({ ...socialFormData, synopsis: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Texto Completo da Causa &amp; Importância *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="História da entidade e para onde vão as doações..."
                    value={socialFormData.description}
                    onChange={(e) => setSocialFormData({ ...socialFormData, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Requisitos para Participar / Doar (1 por linha)</label>
                  <textarea
                    rows={3}
                    placeholder="Ter entre 16 e 69 anos de idade&#10;Pesar no mínimo 50 kg&#10;Estar alimentado e bem hidratado&#10;Apresentar documento oficial com foto"
                    value={socialFormData.requirements}
                    onChange={(e) => setSocialFormData({ ...socialFormData, requirements: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Passo a Passo de Como Ajudar (1 por linha)</label>
                  <textarea
                    rows={2}
                    placeholder="Agende sua doação pelo WhatsApp&#10;Compartilhe esta página nos seus grupos de família&#10;Mobilize seus colegas de trabalho"
                    value={socialFormData.howToHelp}
                    onChange={(e) => setSocialFormData({ ...socialFormData, howToHelp: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              {/* SEÇÃO 4: VÍDEO CONVITE */}
              <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-4">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-rose-600" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    4. Vídeo Convite Oficial da Ação Social
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">URL do Vídeo Convite (YouTube ou link)</label>
                  <input
                    type="text"
                    placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    value={socialFormData.videoConviteUrl}
                    onChange={(e) => setSocialFormData({ ...socialFormData, videoConviteUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">Mensagem de Convocação da Equipe</label>
                  <input
                    type="text"
                    placeholder="Ex: A equipe médica do Hemovida gravou um recado de coração aberto convidando você a estender o braço e salvar vidas em Santa Cruz do Sul!"
                    value={socialFormData.videoConviteNote}
                    onChange={(e) => setSocialFormData({ ...socialFormData, videoConviteNote: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-3">
                <button
                  type="button"
                  onClick={() => setIsSocialModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  {editingSocialId ? 'Salvar Alterações da Campanha' : 'Publicar Ação Social'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
