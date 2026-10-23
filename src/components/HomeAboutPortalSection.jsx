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
    <section className="bg-gradient-to-b from-white via-orange-50/20 to-white py-12 sm:py-16 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 sm:space-y-10">
        
        {/* Bloco de Apresentação: Título & Texto Emocional com Espaçamento Amplo */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-4xl lg:text-4xl font-black text-slate-950 tracking-tight leading-snug sm:leading-tight">
            O ponto de encontro de quem vive e ama a nossa terra.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal pt-1">
            Das manhãs no Lago Dourado aos grandes festivais, peças, provas esportivas e mesas cheias sob o Túnel Verde, nossa cidade respira vida. Quando Santa Cruz e região chamam, no fundo só existe uma resposta: <span className="font-extrabold text-[#FF6D00] uppercase tracking-wide">Hoje Eu Vou!</span>
          </p>
        </div>

        {/* Separador e Rótulo com respiro visual */}
        <div className="max-w-4xl mx-auto pt-6 border-t border-slate-200/70">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D00]" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              Categorias de Eventos na Agenda
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D00]" />
          </div>

          {/* Atalhos Rápidos das Categorias de Eventos da Agenda */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {/* Botão Primário: Ver Toda a Agenda */}
            <Link
              to="/agenda"
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95 shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Ver Toda a Agenda</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Atalho Acontecendo Hoje */}
            <button
              onClick={scrollToToday}
              className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300 shrink-0 cursor-pointer"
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
