import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Activity, UtensilsCrossed, GraduationCap, MapPin, ArrowRight, Clock } from 'lucide-react';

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

  return (
    <section className="bg-gradient-to-b from-white via-orange-50/25 to-white py-6 sm:py-8 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        
        {/* Title & Short Emotional/Bairrista Text */}
        <div className="max-w-3xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-slate-950 tracking-tight leading-snug">
            O ponto de encontro de quem vive e ama a nossa terra.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Das manhãs no Lago Dourado aos grandes festivais, peças, provas esportivas e mesas cheias sob o Túnel Verde, nossa cidade respira vida. Quando Santa Cruz e região chamam, no fundo só existe uma resposta: <span className="font-extrabold text-[#FF6D00] uppercase">Hoje Eu Vou!</span>
          </p>
        </div>

        {/* Quick Direct-Access Launchpad - Direct to events & services */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <Link
            to="/agenda"
            className="px-4 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-extrabold shadow-xs transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95"
          >
            <Calendar className="w-4 h-4" />
            <span>Agenda &amp; Shows</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={scrollToToday}
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300"
          >
            <Clock className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Acontecendo Hoje</span>
          </button>

          <Link
            to="/saude"
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300"
          >
            <Activity className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Saúde &amp; Academias</span>
          </Link>

          <Link
            to="/estabelecimentos"
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Gastronomia &amp; Comércio</span>
          </Link>

          <Link
            to="/agenda?cat=palestras"
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Palestras &amp; Negócios</span>
          </Link>

          <Link
            to="/pontos-turisticos"
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-200 transition-all shadow-2xs flex items-center gap-1.5 hover:border-orange-300"
          >
            <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Turismo &amp; Roteiros</span>
          </Link>
        </div>

      </div>
    </section>
  );
};
