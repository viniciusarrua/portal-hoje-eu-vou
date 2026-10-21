import React, { createContext, useContext, useState, useEffect } from 'react';
import { BRANDING_OPTIONS } from '../data/brandingOptions';

const BrandingContext = createContext();

export const BrandingProvider = ({ children }) => {
  const [activeBrandId, setActiveBrandId] = useState(() => {
    return localStorage.getItem('portal_selected_brand') || 'hoje-eu-vou';
  });

  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);

  const activeBrand = BRANDING_OPTIONS.find(b => b.id === activeBrandId) || BRANDING_OPTIONS[0];

  const setBrand = (id) => {
    setActiveBrandId(id);
    localStorage.setItem('portal_selected_brand', id);
  };

  useEffect(() => {
    document.title = `${activeBrand.name} | ${activeBrand.tagline} - Santa Cruz do Sul`;
  }, [activeBrand]);

  return (
    <BrandingContext.Provider value={{
      activeBrand,
      activeBrandId,
      setBrand,
      isBrandModalOpen,
      setIsBrandModalOpen,
      allBrands: BRANDING_OPTIONS
    }}>
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => {
  const context = useContext(BrandingContext);
  if (!context) {
    throw new Error('useBranding must be used within a BrandingProvider');
  }
  return context;
};
