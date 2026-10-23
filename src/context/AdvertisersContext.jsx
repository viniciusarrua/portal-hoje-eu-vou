import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ADVERTISERS as DEFAULT_ADVERTISERS } from '../data/advertisers';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const AdvertisersContext = createContext(null);

const STORAGE_KEY = 'portal_santacruz_advertisers_v2';
const STATS_KEY = 'portal_santacruz_adv_stats_v2';

export const AdvertisersProvider = ({ children }) => {
  // Load initial advertisers from localStorage or fallback to defaults
  const [advertisers, setAdvertisers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading advertisers from localStorage', e);
    }
    return DEFAULT_ADVERTISERS;
  });

  // Track metrics per advertiser (views, whatsapp clicks)
  const [stats, setStats] = useState(() => {
    try {
      const savedStats = localStorage.getItem(STATS_KEY);
      if (savedStats) return JSON.parse(savedStats);
    } catch (e) {
      console.error('Error reading stats from localStorage', e);
    }
    return {
      'heilige-pocket': { views: 4210, whatsappClicks: 284 },
      'hotel-aguas-claras': { views: 3120, whatsappClicks: 198 },
      'restaurante-centenario': { views: 2890, whatsappClicks: 172 },
      'hunsruck-taproom': { views: 2450, whatsappClicks: 165 },
      'sicredi-vale': { views: 5600, whatsappClicks: 320 }
    };
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.advertisers && Array.isArray(serverData.advertisers) && serverData.advertisers.length > 0) {
        const merged = serverData.advertisers.map(adv => {
          if (!adv.coupon) {
            const defaultAdv = DEFAULT_ADVERTISERS.find(d => d.id === adv.id);
            if (defaultAdv?.coupon) {
              return { ...adv, coupon: defaultAdv.coupon };
            }
          }
          return adv;
        });
        DEFAULT_ADVERTISERS.forEach(d => {
          if (!merged.some(m => m.id === d.id)) {
            merged.push(d);
          }
        });
        setAdvertisers(merged);
      }
      if (serverData?.advStats && typeof serverData.advStats === 'object') {
        setStats(serverData.advStats);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API when advertisers change
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(advertisers));
      savePortalData('advertisers', advertisers);
    } catch (e) {
      console.error('Error saving advertisers to localStorage', e);
    }
  }, [advertisers]);

  // Save stats to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
      savePortalData('advStats', stats);
    } catch (e) {
      console.error('Error saving stats to localStorage', e);
    }
  }, [stats]);

  // Add new advertiser
  const addAdvertiser = (data) => {
    const slugBase = (data.name || 'novo-anunciante')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;
    const slug = data.slug || slugBase;

    const newAdvertiser = {
      id,
      slug,
      name: data.name || 'Novo Estabelecimento',
      segment: data.segment || 'Gastronomia & Lazer',
      tagline: data.tagline || 'Experiência exclusiva em Santa Cruz do Sul',
      badge: data.badge || 'Novo Parceiro Oficial',
      heroImage: data.heroImage || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
      logo: data.logo || data.heroImage,
      whatsapp: (data.whatsapp || '5551999998888').replace(/\D/g, ''),
      whatsappMessage: data.whatsappMessage || `Olá! Encontrei o ${data.name} no Portal Santa Cruz e gostaria de fazer uma reserva ou tirar dúvidas.`,
      phone: data.phone || '(51) 3715-0000',
      address: data.address || 'Santa Cruz do Sul - RS',
      mapsUrl: data.mapsUrl || `https://maps.google.com/?q=${encodeURIComponent(data.name + ' Santa Cruz do Sul')}`,
      hours: data.hours || 'Segunda a Sábado das 18h às 23h30',
      priceRange: data.priceRange || '$$',
      internalVideo: {
        videoId: data.internalVideo?.videoId || 'fJ9rUzIMcZQ',
        title: data.internalVideo?.title || `Apresentação & Tour: ${data.name}`,
        description: data.internalVideo?.description || `Conheça os bastidores, ambiente e diferenciais de ${data.name}.`,
        thumbnail: data.internalVideo?.thumbnail || data.heroImage
      },
      gallery: Array.isArray(data.gallery) && data.gallery.length > 0
        ? data.gallery
        : [
            data.heroImage || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop'
          ],
      about: data.about || `${data.name} é um dos mais novos e prestigiados espaços gastronômicos e culturais de Santa Cruz do Sul, oferecendo uma experiência única que valoriza a hospitalidade gaúcha e as raízes germânicas locais.`,
      highlights: Array.isArray(data.highlights) && data.highlights.length > 0
        ? data.highlights
        : [
            'Ambiente acolhedor e climatizado no coração da cidade',
            'Cardápio autoral com ingredientes de produtores locais',
            'Atendimento diferenciado e equipe especializada',
            'Espaço para reservas corporativas e comemorações'
          ],
      specialties: Array.isArray(data.specialties) && data.specialties.length > 0
        ? data.specialties
        : [
            { name: 'Prato Assinatura da Casa', desc: 'Receita autoral harmonizada com produtos coloniais e temperos frescos.' },
            { name: 'Menu Degustação & Chopes', desc: 'Seleção especial com rótulos premiados da rota cervejeira da região.' }
          ],
      coupon: data.coupon || null,
      isCustom: true,
      createdAt: new Date().toISOString()
    };

    setAdvertisers(prev => [newAdvertiser, ...prev]);
    setStats(prev => ({
      ...prev,
      [newAdvertiser.id]: { views: 1, whatsappClicks: 0 }
    }));

    return newAdvertiser;
  };

  // Update existing advertiser
  const updateAdvertiser = (id, updatedFields) => {
    setAdvertisers(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  };

  // Delete advertiser
  const deleteAdvertiser = (id) => {
    setAdvertisers(prev => prev.filter(item => item.id !== id));
  };

  // Restore defaults
  const resetToDefaultAdvertisers = () => {
    setAdvertisers(DEFAULT_ADVERTISERS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  // Track WhatsApp click
  const trackWhatsAppClick = (id) => {
    setStats(prev => {
      const current = prev[id] || { views: 0, whatsappClicks: 0 };
      return {
        ...prev,
        [id]: { ...current, whatsappClicks: current.whatsappClicks + 1 }
      };
    });
  };

  // Track pageview
  const trackPageView = (id) => {
    setStats(prev => {
      const current = prev[id] || { views: 0, whatsappClicks: 0 };
      return {
        ...prev,
        [id]: { ...current, views: current.views + 1 }
      };
    });
  };

  // Get advertiser by id or slug
  const getAdvertiserById = (idOrSlug) => {
    if (!idOrSlug) return null;
    return advertisers.find(a => a.id === idOrSlug || a.slug === idOrSlug) || null;
  };

  return (
    <AdvertisersContext.Provider
      value={{
        advertisers,
        stats,
        addAdvertiser,
        updateAdvertiser,
        deleteAdvertiser,
        resetToDefaultAdvertisers,
        trackWhatsAppClick,
        trackPageView,
        getAdvertiserById
      }}
    >
      {children}
    </AdvertisersContext.Provider>
  );
};

export const useAdvertisers = () => {
  const context = useContext(AdvertisersContext);
  if (!context) {
    throw new Error('useAdvertisers must be used within an AdvertisersProvider');
  }
  return context;
};
