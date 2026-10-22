import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { STAYS as DEFAULT_STAYS } from '../data/stays';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const StaysContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_stays_v1';

export const StaysProvider = ({ children }) => {
  const [stays, setStays] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading stays from localStorage', e);
    }
    return DEFAULT_STAYS;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.stays && Array.isArray(serverData.stays) && serverData.stays.length > 0) {
        setStays(serverData.stays);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stays));
      savePortalData('stays', stays);
    } catch (e) {
      console.error('Error saving stays to localStorage', e);
    }
  }, [stays]);

  const addStay = (data) => {
    const slugBase = (data.name || 'nova-estadia')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;
    const slug = data.slug || slugBase;

    const newStay = {
      id,
      slug,
      name: data.name || 'Nova Hospedagem',
      type: data.type || 'hotel',
      typeName: data.type === 'pousada' ? 'Pousada' : data.type === 'airbnb' ? 'Airbnb' : data.type === 'cabana' ? 'Cabana' : 'Hotel',
      badge: data.badge || (data.isPaid ? 'Anúncio Pago • Parceiro Oficial' : 'Hospedagem Recomendada'),
      isPaid: Boolean(data.isPaid),
      isFeatured: Boolean(data.isFeatured),
      rating: Number(data.rating) || 4.8,
      reviewsCount: Number(data.reviewsCount) || 12,
      tagline: data.tagline || 'Excelente opção de hospedagem na região',
      description: data.description || 'Ambiente confortável e bem localizado em Santa Cruz do Sul.',
      pricePerNight: data.pricePerNight || 'R$ 220',
      priceNote: data.priceNote || 'por noite',
      city: data.city || 'Santa Cruz do Sul',
      neighborhood: data.neighborhood || 'Centro',
      address: data.address || 'Santa Cruz do Sul - RS',
      distance: data.distance || 'Próximo aos principais eventos',
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
      gallery: Array.isArray(data.gallery) && data.gallery.length > 0 ? data.gallery : [
        data.coverImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop'
      ],
      amenities: Array.isArray(data.amenities) && data.amenities.length > 0 ? data.amenities : [
        'Wi-Fi Fibra',
        'Ar-Condicionado',
        'Estacionamento',
        'Café da Manhã'
      ],
      whatsapp: (data.whatsapp || '5551999998888').replace(/\D/g, ''),
      whatsappMessage: data.whatsappMessage || `Olá! Vi o anúncio no Portal Hoje Eu Vou e gostaria de consultar diárias.`,
      phone: data.phone || '(51) 3715-0000',
      bookingUrl: data.bookingUrl || '',
      hostName: data.hostName || 'Atendimento de Reservas',
      checkIn: data.checkIn || '14:00',
      checkOut: data.checkOut || '12:00',
      active: data.active !== false
    };

    setStays(prev => [newStay, ...prev]);
    return newStay;
  };

  const updateStay = (id, data) => {
    setStays(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ...data,
          amenities: Array.isArray(data.amenities) 
            ? data.amenities 
            : typeof data.amenities === 'string'
              ? data.amenities.split(',').map(a => a.trim()).filter(Boolean)
              : s.amenities,
          typeName: data.type === 'pousada' ? 'Pousada' : data.type === 'airbnb' ? 'Airbnb' : data.type === 'cabana' ? 'Cabana' : 'Hotel'
        };
      }
      return s;
    }));
  };

  const deleteStay = (id) => {
    setStays(prev => prev.filter(s => s.id !== id));
  };

  const togglePaidStay = (id) => {
    setStays(prev => prev.map(s => {
      if (s.id === id) {
        const nextPaid = !s.isPaid;
        return {
          ...s,
          isPaid: nextPaid,
          badge: nextPaid ? 'Anúncio Pago • Parceiro Oficial' : 'Hospedagem Recomendada'
        };
      }
      return s;
    }));
  };

  const getStayById = (id) => {
    return stays.find(s => s.id === id || s.slug === id);
  };

  const resetStaysToDefaults = () => {
    setStays(DEFAULT_STAYS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <StaysContext.Provider
      value={{
        stays,
        addStay,
        updateStay,
        deleteStay,
        togglePaidStay,
        getStayById,
        resetStaysToDefaults
      }}
    >
      {children}
    </StaysContext.Provider>
  );
};

export const useStays = () => {
  const context = useContext(StaysContext);
  if (!context) {
    throw new Error('useStays must be used within a StaysProvider');
  }
  return context;
};
