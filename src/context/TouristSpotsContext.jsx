import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { TOURIST_SPOTS as DEFAULT_TOURIST_SPOTS } from '../data/touristSpots';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const TouristSpotsContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_tourist_spots_v1';

export const TouristSpotsProvider = ({ children }) => {
  const [touristSpots, setTouristSpots] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading tourist spots from localStorage', e);
    }
    return DEFAULT_TOURIST_SPOTS;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.touristSpots && Array.isArray(serverData.touristSpots) && serverData.touristSpots.length > 0) {
        setTouristSpots(serverData.touristSpots);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(touristSpots));
      savePortalData('touristSpots', touristSpots);
    } catch (e) {
      console.error('Error saving tourist spots to localStorage', e);
    }
  }, [touristSpots]);

  const addTouristSpot = (data) => {
    const slugBase = (data.title || 'novo-ponto-turistico')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;

    const newSpot = {
      id,
      title: data.title || 'Novo Ponto Turístico',
      city: data.city || 'Santa Cruz do Sul',
      tagline: data.tagline || 'Ponto de visitação e lazer imperdível na região',
      category: data.category || 'Ponto Turístico & Lazer',
      address: data.address || 'Santa Cruz do Sul - RS',
      hours: data.hours || 'Aberto diariamente das 08h às 19h',
      admission: data.admission || 'Entrada Gratuita',
      image: data.image || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
      description: data.description || 'Excelente ponto turístico para passeios em família e contato com a natureza.',
      highlights: Array.isArray(data.highlights)
        ? data.highlights
        : typeof data.highlights === 'string'
        ? data.highlights.split(',').map(h => h.trim()).filter(Boolean)
        : ['Área arborizada', 'Acesso fácil', 'Ponto para fotos'],
      isFeaturedRoteiro: Boolean(data.isFeaturedRoteiro),
      routeTip: data.routeTip || 'Dica de visitação: Visite no final da tarde para contemplar o pôr do sol.',
      // Informações sobre estabelecimentos & comodidades
      hasEstablishments: Boolean(data.hasEstablishments),
      establishmentsNote: data.establishmentsNote || (data.hasEstablishments ? 'Possui quiosques de alimentação e lanches no local.' : 'Não possui estabelecimentos comerciais internos.'),
      amenities: Array.isArray(data.amenities)
        ? data.amenities
        : typeof data.amenities === 'string'
        ? data.amenities.split(',').map(a => a.trim()).filter(Boolean)
        : data.hasEstablishments
        ? ['Restaurante / Lanchonete', 'Banheiros Públicos', 'Estacionamento', 'Área Pet Friendly']
        : ['Banheiros Públicos', 'Estacionamento Gratuito']
    };

    setTouristSpots(prev => [newSpot, ...prev]);
    return newSpot;
  };

  const updateTouristSpot = (id, data) => {
    setTouristSpots(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ...data,
          highlights: Array.isArray(data.highlights)
            ? data.highlights
            : typeof data.highlights === 'string'
            ? data.highlights.split(',').map(h => h.trim()).filter(Boolean)
            : s.highlights,
          amenities: Array.isArray(data.amenities)
            ? data.amenities
            : typeof data.amenities === 'string'
            ? data.amenities.split(',').map(a => a.trim()).filter(Boolean)
            : s.amenities
        };
      }
      return s;
    }));
  };

  const deleteTouristSpot = (id) => {
    setTouristSpots(prev => prev.filter(s => s.id !== id));
  };

  const resetToDefaultSpots = () => {
    setTouristSpots(DEFAULT_TOURIST_SPOTS);
  };

  return (
    <TouristSpotsContext.Provider
      value={{
        touristSpots,
        addTouristSpot,
        updateTouristSpot,
        deleteTouristSpot,
        resetToDefaultSpots
      }}
    >
      {children}
    </TouristSpotsContext.Provider>
  );
};

export const useTouristSpots = () => {
  const context = useContext(TouristSpotsContext);
  if (!context) {
    throw new Error('useTouristSpots must be used within a TouristSpotsProvider');
  }
  return context;
};
