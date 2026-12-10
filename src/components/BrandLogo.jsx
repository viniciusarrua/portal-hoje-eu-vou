import React from 'react';

/**
 * BrandLogo - Renderiza a marca oficial HOJE EU VOU.
 * Utiliza o arquivo original fornecido (preto com ponto laranja) em fundos claros
 * e a versão com tipografia branca (ponto laranja preservado) em superfícies escuras.
 */
export const BrandLogo = ({ 
  variant = 'compact', 
  onDark = false, 
  className = '' 
}) => {
  const logoSrc = onDark ? './hoje-eu-vou-logo-white.png' : './hoje-eu-vou-logo.png';

  if (variant === 'compact') {
    return (
      <div className={`flex items-center select-none ${className}`}>
        <img
          src={logoSrc}
          alt="Hoje Eu Vou."
          className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
        />
      </div>
    );
  }

  if (variant === 'large') {
    return (
      <div className={`flex flex-col items-center text-center select-none ${className}`}>
        <img
          src={logoSrc}
          alt="Hoje Eu Vou."
          className="h-20 sm:h-28 w-auto object-contain mb-3"
        />
        <p className={`text-xs sm:text-sm font-semibold tracking-wider uppercase ${onDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Santa Cruz do Sul • Vera Cruz • Região
        </p>
      </div>
    );
  }

  // Default standard variant
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoSrc}
        alt="Hoje Eu Vou."
        className="h-11 sm:h-13 w-auto object-contain"
      />
    </div>
  );
};
