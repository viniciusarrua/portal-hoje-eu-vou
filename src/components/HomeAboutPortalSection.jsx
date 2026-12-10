import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Music, 
  Trophy, 
  Presentation, 
  HeartHandshake, 
  Drama, 
  Gift, 
  Beer,
  ArrowRight
} from 'lucide-react';

export const HomeAboutPortalSection = () => {
  const scrollToToday = (e) => {
    e.preventDefault();
    const target = document.getElementById('eventos-hoje');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#eventos-hoje';
    }
  };

  const AGENDA_CATEGORIES = [
    { label: 'Música & Shows', path: '/agenda?cat=show', icon: Music },
    { label: 'Esportes & Corridas', path: '/agenda?cat=esportes', icon: Trophy },
    { label: 'Palestras & Workshops', path: '/agenda?cat=palestras', icon: Presentation },
    { label: 'Ações Sociais & Doações', path: '/agenda?cat=acoes-sociais', icon: HeartHandshake },
    { label: 'Teatro & Cultura', path: '/agenda?cat=cultura', icon: Drama },
    { label: 'Oktoberfest & Tradição', path: '/categorias/oktoberfest-tradicao', icon: Beer },
    { label: 'Rolê Free (Gratuitos)', path: '/agenda?cat=gratuitos', icon: Gift },
  ];

  return (
    <section className="bg-white py-8 sm:py-10 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Bloco de Apresentação */}
        <div className="max-w-3xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            O guia de quem vive e acompanha Santa Cruz e região.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Das manhãs no Lago Dourado aos festivais, peças, provas esportivas e programação no Túnel Verde: quando Santa Cruz e região chamam, você encontra tudo em um só lugar no <span className="font-bold text-[#FF6D00]">Hoje Eu Vou</span>.
          </p>
        </div>

        {/* Atalhos Rápidos das Categorias de Eventos da Agenda */}
        <div className="max-w-4xl mx-auto pt-5 border-t border-slate-200">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 block mb-3.5">
            Categorias na Agenda
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* Botão Primário: Ver Toda a Agenda */}
            <Link
              to="/agenda"
              className="px-4 py-2 rounded-lg bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Ver Toda a Agenda</span>
            </Link>

            {/* Atalho Acontecendo Hoje */}
            <button
              onClick={scrollToToday}
              className="px-3.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold border border-slate-200 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#FF6D00]" />
              <span>Acontecendo Hoje</span>
            </button>

            {/* Categorias Oficiais da Agenda */}
            {AGENDA_CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              return (
                <Link
                  key={cat.label}
                  to={cat.path}
                  className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-2 hover:border-orange-300 hover:text-[#FF6D00] shrink-0"
                >
                  <IconComp className="w-4 h-4 text-[#FF6D00] shrink-0" />
                  <span>{cat.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
