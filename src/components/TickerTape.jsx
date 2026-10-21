import React from 'react';

export const TickerTape = () => {
  const items = [
    '39ª Oktoberfest de Santa Cruz do Sul',
    'Agenda Cultural do Fim de Semana',
    'Cervejarias Artesanais & Pubs no Centro',
    'Stock Car no Autódromo Internacional',
    'Passeios Sob o Túnel Verde',
    'Enart 2026 no Parque da Oktoberfest',
    'Festival Santa Cruz de Cinema',
    'Curadoria Oficial: Agência Respira Comunicação',
  ];

  const fullList = [...items, ...items];

  return (
    <div className="w-full bg-white border-y border-slate-200/80 py-2.5 overflow-hidden select-none">
      <div className="animate-ticker flex items-center">
        {fullList.map((text, i) => (
          <div key={i} className="flex items-center whitespace-nowrap mx-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
              {text}
            </span>
            <span className="mx-5 text-emerald-600 text-xs font-bold">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
