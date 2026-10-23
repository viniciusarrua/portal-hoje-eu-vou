import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ADVERTISEMENTS } from '../data/advertisements';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

// Initial default hero slides
const DEFAULT_HERO_SLIDES = [
  {
    id: 'cidade-cultura',
    type: 'editorial',
    mediaType: 'video',
    category: 'VIVER BEM & EXPERIÊNCIAS',
    title: 'O lado autêntico e vibrante de',
    titleAccent: 'Santa Cruz do Sul e região.',
    subtitle: 'Fique por dentro dos melhores eventos, experiências gastronômicas e acontecimentos da cidade. Se tem rolê imperdível, você encontra aqui: Hoje Eu Vou.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sun-rays-through-the-trees-of-a-green-forest-41539-large.mp4',
    poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Santa Cruz do Sul • Vera Cruz • Região',
    badge: 'GUIA OFICIAL DE EXPERIÊNCIAS',
    primaryCta: {
      text: 'Explorar Agenda de Shows',
      url: '/agenda',
      isInternal: true
    },
    secondaryCta: {
      text: 'Pontos Turísticos',
      url: '/pontos-turisticos',
      isInternal: true
    },
    sponsorTag: null,
    active: true,
    durationSeconds: 12
  },
  {
    id: 'lago-dourado-roteiro',
    type: 'editorial',
    mediaType: 'video',
    category: 'PONTOS TURÍSTICOS & NATUREZA',
    title: 'Lago Dourado: 6 km de pista, ciclovia e',
    titleAccent: 'o pôr do sol mais espetacular da região',
    subtitle: 'O complexo de lazer favorito das famílias de Santa Cruz, Vera Cruz e região. Caminhadas, pedaladas, patins e a clássica roda de chimarrão ao reflexo das águas.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-reflection-of-trees-in-a-lake-at-sunset-42990-large.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Santa Cruz do Sul • Vera Cruz • Região',
    badge: 'ENTRADA FRANCA',
    primaryCta: {
      text: 'Conhecer o Lago Dourado',
      url: '/pontos-turisticos',
      isInternal: true
    },
    secondaryCta: {
      text: 'Circuito Esportivo',
      url: '/agenda',
      isInternal: true
    },
    sponsorTag: null,
    active: true,
    durationSeconds: 12
  },
  {
    id: 'oktoberfest-2026',
    type: 'event',
    mediaType: 'video',
    category: 'TRADIÇÃO GERMÂNICA',
    title: '39ª Oktoberfest: 12 dias de celebração e',
    titleAccent: 'grandes shows nacionais',
    subtitle: 'A maior festa alemã do Rio Grande do Sul transforma Santa Cruz. Desfiles típicos, danças folclóricas, 40 estilos de chopp artesanal e os maiores nomes da música na arena principal.',
    videoUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    poster: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Parque da Oktoberfest',
    badge: 'DE 08 A 19 DE OUTUBRO',
    primaryCta: {
      text: 'Programação da Festa',
      url: '/evento/oktoberfest-santa-cruz',
      isInternal: true
    },
    secondaryCta: {
      text: 'Assistir Teaser Oficial',
      action: 'videoTeaser',
      videoId: 'fJ9rUzIMcZQ'
    },
    sponsorTag: 'Apoio: Sicredi Vale do Rio Pardo',
    active: true,
    durationSeconds: 15,
    videoStartSeconds: 10
  },
  {
    id: 'espaco-patrocinado-heilige',
    type: 'commercial',
    mediaType: 'video',
    category: 'ESPAÇO PATROCINADOR MASTER',
    title: 'Cervejaria Heilige Pocket Pub:',
    titleAccent: 'O sabor da cerveja mais premiada',
    subtitle: 'No centro de Santa Cruz, 16 torneiras de chopp artesanal conectadas direto da câmara fria, hambúrgueres no pão de malte e o autêntico convívio germânico.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-beer-into-a-glass-at-a-bar-42994-large.mp4',
    poster: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Rua Marechal Floriano, 500 • Centro',
    badge: 'PARCEIRO MASTER OFICIAL',
    primaryCta: {
      text: 'Conhecer o Pocket Pub',
      url: '/anunciante/heilige-pocket',
      isInternal: true
    },
    secondaryCta: {
      text: 'Reservar via WhatsApp',
      action: 'whatsapp',
      whatsapp: '5551999154422'
    },
    sponsorTag: 'Espaço Publicitário Respira',
    active: true,
    durationSeconds: 12
  }
];

// Initial default box ads (Caixas de Publicidade)
const DEFAULT_BOX_ADS = [
  {
    id: 'box-ad-1',
    sponsor: 'Cervejaria Heilige',
    badge: 'Destaque Gastronômico',
    category: 'Chopp Artesanal',
    title: 'Heilige Pocket Pub: 16 Torneiras & Gastronomia Germânica',
    description: 'Ambiente aconchegante no centro de Santa Cruz com os melhores chopes artesanais do país.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop',
    ctaText: 'Ver Cardápio & Reservas',
    ctaUrl: '/anunciante/heilige-pocket',
    whatsapp: '5551999154422',
    whatsappMessage: 'Olá! Encontrei o Heilige Pocket Pub no Portal Hoje Eu Vou e gostaria de reservar uma mesa.',
    active: true
  },
  {
    id: 'box-ad-2',
    sponsor: 'Sicredi Vale do Rio Pardo',
    badge: 'Parceiro Cultural',
    category: 'Benefícios & Finanças',
    title: 'Vantagens Exclusivas em Shows e Eventos Regionais',
    description: 'Abra sua conta pelo app e aproveite cashback e descontos nos principais festivais e feiras do Vale.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=600&auto=format&fit=crop',
    ctaText: 'Conhecer Benefícios',
    ctaUrl: 'https://sicredi.com.br',
    whatsapp: '555137198000',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre as vantagens culturais do Sicredi.',
    active: true
  },
  {
    id: 'box-ad-3',
    sponsor: 'Respira Comunicação',
    badge: 'Anuncie Aqui',
    category: 'Publicidade & Mídia',
    title: 'Coloque Sua Marca em Destaque no Portal Hoje Eu Vou',
    description: 'Mais de 180.000 visualizações mensais de moradores e turistas prontos para consumir.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    ctaText: 'Mídia Kit 2026',
    ctaUrl: '/anuncie',
    whatsapp: '5551999998888',
    whatsappMessage: 'Olá! Quero anunciar no Portal Hoje Eu Vou.',
    active: true
  }
];

// Initial default mid-page ribbon banner
const DEFAULT_MID_BANNER = {
  id: 'mid-banner-1',
  sponsor: 'Sicredi Vale do Rio Pardo',
  badge: 'Patrocinador Cultural',
  title: 'Apoiando a Cultura, os Grandes Shows e as Tradições de Santa Cruz',
  subtitle: 'Junto com a comunidade fortalecendo o turismo, o esporte e o desenvolvimento do Vale do Rio Pardo.',
  ctaText: 'Conhecer Projetos Apoiados',
  ctaUrl: 'https://sicredi.com.br',
  whatsapp: '555137198000',
  image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
  active: true
};

// Initial default portal customizable texts
export const DEFAULT_SITE_TEXTS = {
  ticker: '39ª Oktoberfest • Roteiro Pôr do Sol no Lago Dourado • Feira da Produção de Vera Cruz',
  todayTitle: 'É Hoje que Eu Vou',
  todaySubtitle: 'Tudo o que está rolando hoje em Santa Cruz do Sul, Vera Cruz e região para você não perder nada!',
  agendaTitle: 'Shows, Eventos & Roteiros',
  agendaSubtitle: 'Grandes shows, feiras gastronômicas, passeios no Lago Dourado e atrações culturais com ingressos e informações oficiais.',
  moviesTitle: 'Filmes em Cartaz esta Semana',
  moviesSubtitle: 'Confira os filmes em exibição na cidade.',
  theaterTitle: 'Teatro, Comédia & Peças em Cartaz',
  theaterSubtitle: 'Espetáculos teatrais, comédias stand-up e montagens culturais em exibição nos palcos de Santa Cruz e região.',
  podcastTitle: 'Hoje Eu Vou Pod: histórias, eventos e os acontecimentos das nossas cidades',
  podcastSubtitle: 'Ouça entrevistas exclusivas com produtores de shows, bastidores da 39ª Oktoberfest e turismo regional.'
};

// Initial default top agenda sponsored advertiser banner
export const DEFAULT_AGENDA_TOP_BANNER = {
  active: true,
  badge: 'ANUNCIANTE PAGO • PATROCINADOR MASTER DA AGENDA',
  title: 'Cervejaria Heilige Pocket Pub',
  titleAccent: 'O ponto de encontro oficial antes e depois dos shows!',
  subtitle: 'Aproveite 16 torneiras de chopp artesanal direto da câmara fria, burgers artesanais e o autêntico convívio germânico no centro de Santa Cruz. Apresente este anúncio e ganhe 10% de desconto na régua de chopps!',
  image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop',
  ctaText: 'Ver Página do Anunciante',
  ctaUrl: '/anunciante/heilige-pocket',
  whatsapp: '5551999154422',
  whatsappMessage: 'Olá! Vi o banner no topo da Agenda do Hoje Eu Vou e gostaria de fazer uma reserva!',
  sponsorTag: 'Cota Comercial Vendida • Agência Respira'
};

// Initial default top banner for Palestras & Workshops category (Prof.ª Lúcia Helena Galvão)
export const DEFAULT_PALESTRAS_TOP_BANNER = {
  active: true,
  badge: 'CASE OFICIAL RESPIRA COMUNICAÇÃO • PALESTRA MAGNA',
  speakerName: 'Prof.ª Lúcia Helena Galvão',
  title: 'Prof.ª Lúcia Helena Galvão no Teatro Mauá',
  titleAccent: 'Como Superar Limites Internos & Construir Sentido',
  subtitle: 'Filosofia prática para a vida e os negócios. Uma noite histórica em Santa Cruz do Sul com a curadoria e produção oficial da Agência Respira Comunicação.',
  dateLabel: '26 de Novembro de 2026 às 19h30',
  venue: 'Teatro Mauá, Santa Cruz do Sul - RS',
  image: '/palestras/lucia-helena-galvao.jpg',
  videoId: 'l03Ph0bR6N4',
  ctaText: 'Garantir Ingresso / Ver Página',
  ctaUrl: '/lucia-helena-galvao-palestra',
  whatsapp: '5551999887766',
  whatsappMessage: 'Olá! Gostaria de informações sobre a Palestra Magna de Lúcia Helena Galvão em Santa Cruz do Sul.'
};

const BannersContext = createContext(null);

const STORAGE_KEY = 'hoje_eu_vou_banners_v3';

export const BannersProvider = ({ children }) => {
  // Load from localStorage or defaults
  const [heroSlides, setHeroSlides] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_hero`);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure cidade-cultura has current refined copy if old text remains
        return parsed.map((slide) =>
          slide.id === 'cidade-cultura' && slide.title?.includes('Túnel Verde')
            ? { ...slide, ...DEFAULT_HERO_SLIDES[0] }
            : slide
        );
      }
      return DEFAULT_HERO_SLIDES;
    } catch {
      return DEFAULT_HERO_SLIDES;
    }
  });

  const [inFeedAds, setInFeedAds] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_infeed`);
      return saved ? JSON.parse(saved) : ADVERTISEMENTS.inFeedNative;
    } catch {
      return ADVERTISEMENTS.inFeedNative;
    }
  });

  const [boxAds, setBoxAds] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_box`);
      return saved ? JSON.parse(saved) : DEFAULT_BOX_ADS;
    } catch {
      return DEFAULT_BOX_ADS;
    }
  });

  const [topBillboard, setTopBillboard] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_top`);
      return saved ? JSON.parse(saved) : ADVERTISEMENTS.topBillboard;
    } catch {
      return ADVERTISEMENTS.topBillboard;
    }
  });

  const [midBanner, setMidBanner] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_mid`);
      return saved ? JSON.parse(saved) : DEFAULT_MID_BANNER;
    } catch {
      return DEFAULT_MID_BANNER;
    }
  });

  const [siteTexts, setSiteTexts] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_texts`);
      return saved ? { ...DEFAULT_SITE_TEXTS, ...JSON.parse(saved) } : DEFAULT_SITE_TEXTS;
    } catch {
      return DEFAULT_SITE_TEXTS;
    }
  });

  const [agendaTopBanner, setAgendaTopBanner] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_agenda_top`);
      return saved ? { ...DEFAULT_AGENDA_TOP_BANNER, ...JSON.parse(saved) } : DEFAULT_AGENDA_TOP_BANNER;
    } catch {
      return DEFAULT_AGENDA_TOP_BANNER;
    }
  });

  const [palestrasTopBanner, setPalestrasTopBanner] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_palestras_top`);
      return saved ? { ...DEFAULT_PALESTRAS_TOP_BANNER, ...JSON.parse(saved) } : DEFAULT_PALESTRAS_TOP_BANNER;
    } catch {
      return DEFAULT_PALESTRAS_TOP_BANNER;
    }
  });

  const isLoadedFromServer = useRef(false);

  // Initial fetch from disk API to ensure 100% persistence across browsers and Cloudflare tunnels
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData) {
        if (Array.isArray(serverData.heroSlides) && serverData.heroSlides.length > 0) {
          setHeroSlides(serverData.heroSlides);
        }
        if (Array.isArray(serverData.inFeedAds) && serverData.inFeedAds.length > 0) {
          setInFeedAds(serverData.inFeedAds);
        }
        if (Array.isArray(serverData.boxAds) && serverData.boxAds.length > 0) {
          setBoxAds(serverData.boxAds);
        }
        if (serverData.topBillboard) {
          setTopBillboard(serverData.topBillboard);
        }
        if (serverData.midBanner) {
          setMidBanner(serverData.midBanner);
        }
        if (serverData.siteTexts) {
          setSiteTexts(serverData.siteTexts);
        }
        if (serverData.agendaTopBanner) {
          setAgendaTopBanner(serverData.agendaTopBanner);
        }
        if (serverData.palestrasTopBanner) {
          setPalestrasTopBanner(serverData.palestrasTopBanner);
        }
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Cross-tab synchronization
  useEffect(() => {
    const handleStorageEvent = (e) => {
      if (!e.key) return;
      if (e.key === `${STORAGE_KEY}_hero` && e.newValue) {
        try { setHeroSlides(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_infeed` && e.newValue) {
        try { setInFeedAds(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_box` && e.newValue) {
        try { setBoxAds(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_top` && e.newValue) {
        try { setTopBillboard(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_mid` && e.newValue) {
        try { setMidBanner(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_texts` && e.newValue) {
        try { setSiteTexts(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_agenda_top` && e.newValue) {
        try { setAgendaTopBanner(JSON.parse(e.newValue)); } catch (err) {}
      }
      if (e.key === `${STORAGE_KEY}_palestras_top` && e.newValue) {
        try { setPalestrasTopBanner(JSON.parse(e.newValue)); } catch (err) {}
      }
    };

    window.addEventListener('storage', handleStorageEvent);
    return () => window.removeEventListener('storage', handleStorageEvent);
  }, []);

  // Save to localStorage AND disk API whenever state changes (only AFTER initial load from server)
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_hero`, JSON.stringify(heroSlides));
      savePortalData('heroSlides', heroSlides);
    } catch (e) { console.error(e); }
  }, [heroSlides]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_infeed`, JSON.stringify(inFeedAds));
      savePortalData('inFeedAds', inFeedAds);
    } catch (e) { console.error(e); }
  }, [inFeedAds]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_box`, JSON.stringify(boxAds));
      savePortalData('boxAds', boxAds);
    } catch (e) { console.error(e); }
  }, [boxAds]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_top`, JSON.stringify(topBillboard));
      savePortalData('topBillboard', topBillboard);
    } catch (e) { console.error(e); }
  }, [topBillboard]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_mid`, JSON.stringify(midBanner));
      savePortalData('midBanner', midBanner);
    } catch (e) { console.error(e); }
  }, [midBanner]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_texts`, JSON.stringify(siteTexts));
      savePortalData('siteTexts', siteTexts);
    } catch (e) { console.error(e); }
  }, [siteTexts]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_agenda_top`, JSON.stringify(agendaTopBanner));
      savePortalData('agendaTopBanner', agendaTopBanner);
    } catch (e) { console.error(e); }
  }, [agendaTopBanner]);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_palestras_top`, JSON.stringify(palestrasTopBanner));
      savePortalData('palestrasTopBanner', palestrasTopBanner);
    } catch (e) { console.error(e); }
  }, [palestrasTopBanner]);

  // HERO SLIDES CRUD
  const addHeroSlide = (slide) => {
    const newSlide = {
      ...slide,
      id: `hero-${Date.now()}`,
      active: true
    };
    setHeroSlides(prev => [newSlide, ...prev]);
    return newSlide;
  };

  const updateHeroSlide = (id, updatedFields) => {
    setHeroSlides(prev => prev.map(slide => 
      slide.id === id ? { ...slide, ...updatedFields } : slide
    ));
  };

  const deleteHeroSlide = (id) => {
    setHeroSlides(prev => prev.filter(slide => slide.id !== id));
  };

  // IN-FEED NATIVE ADS CRUD
  const addInFeedAd = (ad) => {
    const newAd = {
      ...ad,
      id: `infeed-${Date.now()}`,
      active: true
    };
    setInFeedAds(prev => [...prev, newAd]);
    return newAd;
  };

  const updateInFeedAd = (id, updatedFields) => {
    setInFeedAds(prev => prev.map(ad => 
      ad.id === id ? { ...ad, ...updatedFields } : ad
    ));
  };

  const deleteInFeedAd = (id) => {
    setInFeedAds(prev => prev.filter(ad => ad.id !== id));
  };

  // BOX ADS CRUD
  const addBoxAd = (ad) => {
    const newAd = {
      ...ad,
      id: `box-${Date.now()}`,
      active: true
    };
    setBoxAds(prev => [...prev, newAd]);
    return newAd;
  };

  const updateBoxAd = (id, updatedFields) => {
    setBoxAds(prev => prev.map(ad => 
      ad.id === id ? { ...ad, ...updatedFields } : ad
    ));
  };

  const deleteBoxAd = (id) => {
    setBoxAds(prev => prev.filter(ad => ad.id !== id));
  };

  // TOP BILLBOARD & MID BANNER
  const updateTopBillboard = (fields) => {
    setTopBillboard(prev => ({ ...prev, ...fields }));
  };

  const updateMidBanner = (fields) => {
    setMidBanner(prev => ({ ...prev, ...fields }));
  };

  // SITE TEXTS
  const updateSiteTexts = (fields) => {
    setSiteTexts(prev => ({ ...prev, ...fields }));
  };

  // AGENDA TOP BANNER (ANUNCIANTE PAGO)
  const updateAgendaTopBanner = (fields) => {
    setAgendaTopBanner(prev => ({ ...prev, ...fields }));
  };

  const updatePalestrasTopBanner = (fields) => {
    setPalestrasTopBanner(prev => ({ ...prev, ...fields }));
  };

  // RESET TO DEFAULTS
  const resetBannersToDefaults = () => {
    setHeroSlides(DEFAULT_HERO_SLIDES);
    setInFeedAds(ADVERTISEMENTS.inFeedNative);
    setBoxAds(DEFAULT_BOX_ADS);
    setTopBillboard(ADVERTISEMENTS.topBillboard);
    setMidBanner(DEFAULT_MID_BANNER);
    setSiteTexts(DEFAULT_SITE_TEXTS);
    setAgendaTopBanner(DEFAULT_AGENDA_TOP_BANNER);
    setPalestrasTopBanner(DEFAULT_PALESTRAS_TOP_BANNER);
    localStorage.removeItem(`${STORAGE_KEY}_palestras_top`);
    localStorage.removeItem(`${STORAGE_KEY}_hero`);
    localStorage.removeItem(`${STORAGE_KEY}_infeed`);
    localStorage.removeItem(`${STORAGE_KEY}_box`);
    localStorage.removeItem(`${STORAGE_KEY}_top`);
    localStorage.removeItem(`${STORAGE_KEY}_mid`);
    localStorage.removeItem(`${STORAGE_KEY}_texts`);
    localStorage.removeItem(`${STORAGE_KEY}_agenda_top`);
  };

  return (
    <BannersContext.Provider
      value={{
        heroSlides,
        inFeedAds,
        boxAds,
        topBillboard,
        midBanner,
        siteTexts,
        agendaTopBanner,
        palestrasTopBanner,
        updatePalestrasTopBanner,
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
        updateAgendaTopBanner,
        resetBannersToDefaults
      }}
    >
      {children}
    </BannersContext.Provider>
  );
};

export const useBanners = () => {
  const context = useContext(BannersContext);
  if (!context) {
    throw new Error('useBanners must be used within a BannersProvider');
  }
  return context;
};
