import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { THEATER_SHOWS as DEFAULT_THEATER_SHOWS } from '../data/theater';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const TheaterContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_theater_shows_v1';

export const TheaterProvider = ({ children }) => {
  const [theaterShows, setTheaterShows] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading theater shows from localStorage', e);
    }
    return DEFAULT_THEATER_SHOWS;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.theaterShows && Array.isArray(serverData.theaterShows) && serverData.theaterShows.length > 0) {
        setTheaterShows(serverData.theaterShows);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theaterShows));
      savePortalData('theaterShows', theaterShows);
    } catch (e) {
      console.error('Error saving theater shows to localStorage', e);
    }
  }, [theaterShows]);

  const addTheaterShow = (data) => {
    const slugBase = (data.title || 'novo-espetaculo')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;

    const newShow = {
      id,
      title: data.title || 'Novo Espetáculo Teatral',
      shortTitle: data.shortTitle || data.title || 'Espetáculo Teatral',
      category: data.category || 'Peça Teatral',
      genre: data.genre || 'Comédia / Drama',
      theater: data.theater || 'Teatro Mauá',
      city: data.city || 'Santa Cruz do Sul',
      address: data.address || 'Rua Cristóvão Colombo, 367 - Centro',
      date: data.date || 'Em breve na temporada',
      time: data.time || '20:00',
      duration: data.duration || '80 min',
      rating: data.rating || '12 anos',
      featured: Boolean(data.featured),
      badge: data.badge || 'Em Cartaz na Temporada',
      sponsor: data.sponsor || 'Espaço de Patrocínio Cultural Disponível',
      sponsorTag: data.sponsorTag || 'Apoio Cultural',
      sponsorBadgeColor: data.sponsorBadgeColor || 'bg-amber-50 text-amber-800 border-amber-200',
      poster: data.poster || 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop',
      synopsis: data.synopsis || 'Sinopse completa e ficha artística do espetáculo em cartaz em Santa Cruz do Sul.',
      cast: data.cast || 'Elenco profissional',
      director: data.director || 'Direção Artística',
      ticketPrice: data.ticketPrice || 'R$ 35 (Meia) • R$ 70 (Inteira)',
      ticketUrl: data.ticketUrl || '',
      whatsappSponsor: (data.whatsappSponsor || '5551999998888').replace(/\D/g, ''),
      whatsappSponsorMessage: data.whatsappSponsorMessage || `Olá! Gostaria de informações sobre ingressos ou patrocínio para o espetáculo ${data.title}.`,
      producerName: data.producerName || 'Produção Cultural Independente',
      producerPhone: data.producerPhone || '(51) 99999-8888',
      gallery: Array.isArray(data.gallery) && data.gallery.length > 0
        ? data.gallery
        : [
            data.poster || 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop'
          ],
      active: data.active !== false
    };

    setTheaterShows(prev => [newShow, ...prev]);
    return newShow;
  };

  const updateTheaterShow = (id, data) => {
    setTheaterShows(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, ...data };
      }
      return s;
    }));
  };

  const deleteTheaterShow = (id) => {
    setTheaterShows(prev => prev.filter(s => s.id !== id));
  };

  const getShowById = (id) => {
    return theaterShows.find(s => s.id === id);
  };

  return (
    <TheaterContext.Provider
      value={{
        theaterShows,
        addTheaterShow,
        updateTheaterShow,
        deleteTheaterShow,
        getShowById
      }}
    >
      {children}
    </TheaterContext.Provider>
  );
};

export const useTheater = () => {
  const context = useContext(TheaterContext);
  if (!context) {
    throw new Error('useTheater must be used within a TheaterProvider');
  }
  return context;
};
