import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { SOCIAL_ACTIONS as DEFAULT_SOCIAL_ACTIONS } from '../data/socialActions';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const SocialActionsContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_social_actions_v1';

export const SocialActionsProvider = ({ children }) => {
  const [socialActions, setSocialActions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading social actions from localStorage', e);
    }
    return DEFAULT_SOCIAL_ACTIONS;
  });

  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.socialActions && Array.isArray(serverData.socialActions) && serverData.socialActions.length > 0) {
        setSocialActions(serverData.socialActions);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(socialActions));
      savePortalData('socialActions', socialActions);
    } catch (e) {
      console.error('Error saving social actions to localStorage', e);
    }
  }, [socialActions]);

  const addSocialAction = (data) => {
    const slugBase = (data.title || data.organization || 'nova-acao-social')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const id = data.id || `${slugBase}-${Date.now().toString().slice(-4)}`;
    const slug = data.slug || slugBase;

    const newAction = {
      id,
      slug,
      title: data.title || 'Nova Campanha Social Solidária',
      shortTitle: data.shortTitle || data.title || 'Campanha Social',
      organization: data.organization || 'Entidade Solidária de Santa Cruz do Sul',
      cause: data.cause || 'Assistência Social & Solidariedade',
      category: 'acoes-sociais',
      badge: data.badge || 'Ação Social da Comunidade',
      urgencyLevel: data.urgencyLevel || 'Campanha Ativa',
      dateLabel: data.dateLabel || 'Atendimento Contínuo',
      city: data.city || 'Santa Cruz do Sul',
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1200&auto=format&fit=crop',
      synopsis: data.synopsis || 'Descrição breve dos objetivos da campanha e seu impacto na vida das pessoas.',
      description: data.description || 'Texto completo detalhando o histórico da entidade, a causa e como a comunidade pode ajudar.',
      requirements: Array.isArray(data.requirements) ? data.requirements : (typeof data.requirements === 'string' ? data.requirements.split('\n').filter(Boolean) : []),
      donationLocations: Array.isArray(data.donationLocations) ? data.donationLocations : [
        {
          place: data.locationPlace || 'Sede da Entidade',
          address: data.locationAddress || 'Santa Cruz do Sul - RS',
          schedule: data.locationSchedule || 'Horário comercial',
          phone: data.phone || '',
          whatsapp: data.whatsapp || ''
        }
      ],
      howToHelp: Array.isArray(data.howToHelp) ? data.howToHelp : (typeof data.howToHelp === 'string' ? data.howToHelp.split('\n').filter(Boolean) : []),
      pixKey: data.pixKey || '',
      contact: {
        phone: data.contact?.phone || data.phone || '',
        whatsapp: data.contact?.whatsapp || data.whatsapp || '',
        email: data.contact?.email || data.email || '',
        instagram: data.contact?.instagram || data.instagram || ''
      },
      videoConviteUrl: data.videoConviteUrl || '',
      videoConviteId: data.videoConviteId || '',
      videoConviteNote: data.videoConviteNote || `Mensagem oficial da equipe da ${data.organization || 'campanha'} convidando você a participar!`
    };

    setSocialActions(prev => [newAction, ...prev]);
    return newAction;
  };

  const updateSocialAction = (id, updatedFields) => {
    setSocialActions(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          ...updatedFields,
          requirements: Array.isArray(updatedFields.requirements)
            ? updatedFields.requirements
            : (typeof updatedFields.requirements === 'string' ? updatedFields.requirements.split('\n').filter(Boolean) : item.requirements),
          howToHelp: Array.isArray(updatedFields.howToHelp)
            ? updatedFields.howToHelp
            : (typeof updatedFields.howToHelp === 'string' ? updatedFields.howToHelp.split('\n').filter(Boolean) : item.howToHelp),
          contact: {
            ...item.contact,
            ...(updatedFields.contact || {}),
            phone: updatedFields.phone !== undefined ? updatedFields.phone : item.contact?.phone,
            whatsapp: updatedFields.whatsapp !== undefined ? updatedFields.whatsapp : item.contact?.whatsapp,
            email: updatedFields.email !== undefined ? updatedFields.email : item.contact?.email,
            instagram: updatedFields.instagram !== undefined ? updatedFields.instagram : item.contact?.instagram
          }
        };
      }
      return item;
    }));
  };

  const deleteSocialAction = (id) => {
    setSocialActions(prev => prev.filter(item => item.id !== id));
  };

  const getSocialActionById = (id) => {
    if (!id) return null;
    return socialActions.find(item => item.id === id || item.slug === id);
  };

  const resetToDefaults = () => {
    setSocialActions(DEFAULT_SOCIAL_ACTIONS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SOCIAL_ACTIONS));
      savePortalData('socialActions', DEFAULT_SOCIAL_ACTIONS);
    } catch (e) {
      console.error('Error resetting social actions to defaults', e);
    }
  };

  return (
    <SocialActionsContext.Provider value={{
      socialActions,
      addSocialAction,
      updateSocialAction,
      deleteSocialAction,
      getSocialActionById,
      resetToDefaults
    }}>
      {children}
    </SocialActionsContext.Provider>
  );
};

export const useSocialActions = () => {
  const context = useContext(SocialActionsContext);
  if (!context) {
    throw new Error('useSocialActions must be used within a SocialActionsProvider');
  }
  return context;
};
