import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { LECTURES as DEFAULT_LECTURES } from '../data/lectures';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const LecturesContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_lectures_v1';

export const LecturesProvider = ({ children }) => {
  const [lectures, setLectures] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading lectures from localStorage', e);
    }
    return DEFAULT_LECTURES;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.lectures && Array.isArray(serverData.lectures) && serverData.lectures.length > 0) {
        const merged = [...serverData.lectures];
        DEFAULT_LECTURES.forEach(d => {
          if (!merged.some(m => m.id === d.id)) {
            if (d.isRespiraCase) merged.unshift(d);
            else merged.push(d);
          }
        });
        setLectures(merged);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lectures));
      savePortalData('lectures', lectures);
    } catch (e) {
      console.error('Error saving lectures to localStorage', e);
    }
  }, [lectures]);

  const addLecture = (data) => {
    const slugBase = (data.title || data.speakerName || 'nova-palestra')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;
    const slug = data.slug || slugBase;

    const newLecture = {
      id,
      slug,
      speakerSlug: data.speakerSlug || slugBase.replace(/-palestra$/, ''),
      title: data.title || 'Nova Palestra & Workshop',
      theme: data.theme || 'Desenvolvimento Profissional & Liderança',
      badge: data.badge || 'Palestra Confirmada',
      category: 'palestras',
      date: data.date || 'Em breve',
      isoDate: data.isoDate || new Date().toISOString().split('T')[0],
      time: data.time || '19:30',
      venue: data.venue || 'Auditório Central UNISC',
      address: data.address || 'Av. Independência, 2293 - Santa Cruz do Sul - RS',
      city: data.city || 'Santa Cruz do Sul',
      ticketPrice: data.ticketPrice || 'R$ 60 (Lote Promocional)',
      ticketUrl: data.ticketUrl || '',
      certificate: data.certificate || 'Certificado de participação incluso',
      targetAudience: data.targetAudience || 'Profissionais, estudantes e público geral',
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
      synopsis: data.synopsis || 'Descrição completa da palestra e seus objetivos.',
      topics: Array.isArray(data.topics) ? data.topics : (typeof data.topics === 'string' ? data.topics.split('\n').filter(Boolean) : []),
      speakerName: data.speakerName || 'Nome do Palestrante',
      speakerRole: data.speakerRole || 'Especialista & Palestrante Convidado',
      speakerPhoto: data.speakerPhoto || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
      speakerBio: data.speakerBio || 'Biografia e trajetória do palestrante.',
      speakerCredentials: Array.isArray(data.speakerCredentials) ? data.speakerCredentials : (typeof data.speakerCredentials === 'string' ? data.speakerCredentials.split('\n').filter(Boolean) : []),
      speakerContact: {
        whatsapp: data.speakerContact?.whatsapp || data.whatsapp || '',
        email: data.speakerContact?.email || data.email || '',
        instagram: data.speakerContact?.instagram || data.instagram || '',
        website: data.speakerContact?.website || data.website || '',
        bookingInfo: data.speakerContact?.bookingInfo || 'Contratações abertas para eventos corporativos.'
      },
      videoConviteUrl: data.videoConviteUrl || '',
      videoConviteId: data.videoConviteId || '',
      videoConviteNote: data.videoConviteNote || `Mensagem especial do palestrante ${data.speakerName || ''} para o público de Santa Cruz do Sul e região!`,
      organizer: data.organizer || 'Organização Oficial'
    };

    setLectures(prev => [newLecture, ...prev]);
    return newLecture;
  };

  const updateLecture = (id, updatedFields) => {
    setLectures(prev => prev.map(lec => {
      if (lec.id === id) {
        return {
          ...lec,
          ...updatedFields,
          topics: Array.isArray(updatedFields.topics)
            ? updatedFields.topics
            : (typeof updatedFields.topics === 'string' ? updatedFields.topics.split('\n').filter(Boolean) : lec.topics),
          speakerCredentials: Array.isArray(updatedFields.speakerCredentials)
            ? updatedFields.speakerCredentials
            : (typeof updatedFields.speakerCredentials === 'string' ? updatedFields.speakerCredentials.split('\n').filter(Boolean) : lec.speakerCredentials),
          speakerContact: {
            ...lec.speakerContact,
            ...(updatedFields.speakerContact || {}),
            whatsapp: updatedFields.whatsapp !== undefined ? updatedFields.whatsapp : lec.speakerContact?.whatsapp,
            email: updatedFields.email !== undefined ? updatedFields.email : lec.speakerContact?.email,
            instagram: updatedFields.instagram !== undefined ? updatedFields.instagram : lec.speakerContact?.instagram,
            website: updatedFields.website !== undefined ? updatedFields.website : lec.speakerContact?.website
          }
        };
      }
      return lec;
    }));
  };

  const deleteLecture = (id) => {
    setLectures(prev => prev.filter(lec => lec.id !== id));
  };

  const getLectureById = (id) => {
    if (!id) return null;
    return lectures.find(l => l.id === id || l.slug === id || l.speakerSlug === id);
  };

  const resetToDefaults = () => {
    setLectures(DEFAULT_LECTURES);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_LECTURES));
      savePortalData('lectures', DEFAULT_LECTURES);
    } catch (e) {
      console.error('Error resetting lectures to defaults', e);
    }
  };

  return (
    <LecturesContext.Provider value={{
      lectures,
      addLecture,
      updateLecture,
      deleteLecture,
      getLectureById,
      resetToDefaults
    }}>
      {children}
    </LecturesContext.Provider>
  );
};

export const useLectures = () => {
  const context = useContext(LecturesContext);
  if (!context) {
    throw new Error('useLectures must be used within a LecturesProvider');
  }
  return context;
};
