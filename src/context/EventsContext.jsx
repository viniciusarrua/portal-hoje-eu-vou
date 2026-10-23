import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { EVENTS as DEFAULT_EVENTS } from '../data/events';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const EventsContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_events_v2';

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading events from localStorage', e);
    }
    return DEFAULT_EVENTS;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.events && Array.isArray(serverData.events) && serverData.events.length > 0) {
        const merged = [...serverData.events];
        DEFAULT_EVENTS.forEach(d => {
          if (!merged.some(m => m.id === d.id)) {
            merged.push(d);
          }
        });
        setEvents(merged);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
      savePortalData('events', events);
    } catch (e) {
      console.error('Error saving events to localStorage', e);
    }
  }, [events]);

  const addEvent = (data) => {
    const slugBase = (data.title || 'novo-evento')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;
    const slug = data.slug || slugBase;

    const newEvent = {
      id,
      slug,
      title: data.title || 'Novo Evento',
      subtitle: data.subtitle || 'Programação oficial em Santa Cruz do Sul',
      category: data.category || 'show',
      categoryName: data.categoryName || 'Música & Shows',
      badge: data.badge || (data.sponsored ? 'Evento Pago Oficial' : 'Programação Confirmada'),
      dateLabel: data.dateLabel || 'Próximo Final de Semana',
      dateBadge: data.dateBadge || 'Em Breve',
      isoDate: data.isoDate || new Date().toISOString().split('T')[0],
      time: data.time || '20:00',
      location: data.location || 'Santa Cruz do Sul',
      address: data.address || 'Santa Cruz do Sul - RS',
      city: data.city || 'Santa Cruz do Sul',
      price: data.price || 'Entrada Franca',
      isFree: Boolean(data.isFree),
      isFeatured: Boolean(data.isFeatured),
      isHeroVideo: Boolean(data.videoUrl),
      videoUrl: data.videoUrl || '',
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
      gallery: Array.isArray(data.gallery) && data.gallery.length > 0 ? data.gallery : [
        data.coverImage || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop'
      ],
      description: data.description || 'Mais informações em breve.',
      lineup: Array.isArray(data.lineup) ? data.lineup : [],
      highlights: Array.isArray(data.highlights) ? data.highlights : [],
      ticketUrl: data.ticketUrl || '',
      whatsapp: (data.whatsapp || '5551999998888').replace(/\D/g, ''),
      organizer: data.organizer || 'Produção Local',
      sponsored: Boolean(data.sponsored),
      sponsorName: data.sponsorName || '',
      views: '1.240',
      interestedCount: 85,
      active: data.active !== false
    };

    setEvents(prev => [newEvent, ...prev]);
    return newEvent;
  };

  const updateEvent = (id, data) => {
    setEvents(prev => prev.map(ev => {
      if (ev.id === id) {
        return {
          ...ev,
          ...data,
          highlights: typeof data.highlights === 'string'
            ? data.highlights.split(',').map(h => h.trim()).filter(Boolean)
            : Array.isArray(data.highlights) ? data.highlights : ev.highlights
        };
      }
      return ev;
    }));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  const toggleSponsoredEvent = (id) => {
    setEvents(prev => prev.map(ev => {
      if (ev.id === id) {
        const nextSponsored = !ev.sponsored;
        return {
          ...ev,
          sponsored: nextSponsored,
          badge: nextSponsored ? 'Evento Pago Oficial' : 'Programação Confirmada'
        };
      }
      return ev;
    }));
  };

  const getEventById = (id) => {
    return events.find(ev => ev.id === id || ev.slug === id);
  };

  const resetEventsToDefaults = () => {
    setEvents(DEFAULT_EVENTS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        toggleSponsoredEvent,
        getEventById,
        resetEventsToDefaults
      }}
    >
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};
