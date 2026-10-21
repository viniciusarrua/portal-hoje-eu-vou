import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { EVENTS } from '../data/events';
import { EventCard } from '../components/EventCard';
import { SidebarAdBox } from '../components/AdBanner';
import { ADVERTISEMENTS } from '../data/advertisements';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const CategoryPage = ({ onPlayVideo }) => {
  const { slug } = useParams();
  const currentCategory = CATEGORIES.find(c => c.slug === slug) || CATEGORIES[1];

  const categoryEvents = EVENTS.filter(e => {
    if (currentCategory.id === 'todos') return true;
    if (currentCategory.id === 'gratuitos') return e.isFree === true || e.category === 'gratuitos';
    if (currentCategory.id === 'cinema') return e.category === 'cultura' || e.category === 'cinema';
    return e.category === currentCategory.id;
  });

  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-10 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/agenda"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#0C5C32] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para todas as categorias</span>
        </Link>

        {/* Category Header */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#ECE3D5] shadow-sm space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#0C5C32]/10 text-[#0C5C32] text-xs font-bold uppercase tracking-wider inline-block">
            Categoria em Destaque
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            {currentCategory.name}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 max-w-2xl leading-relaxed font-normal">
            {currentCategory.description}
          </p>
        </div>

        {currentCategory.id === 'cinema' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#102217] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-400/30 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                Cine Max Shopping • Cine Santa Cruz
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Ver Programação Completa de Cinema & Filmes de Hoje
              </h3>
              <p className="text-xs text-emerald-100/70">
                Acesse horários de todas as salas, salas VIP, trailers oficiais e compra de ingressos.
              </p>
            </div>
            <Link
              to="/cinema"
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold shrink-0 transition-all shadow-md"
            >
              Abrir Salas de Cinema
            </Link>
          </div>
        )}

        {/* Content & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-100">
              <span className="font-semibold text-slate-700">{categoryEvents.length} eventos nesta categoria</span>
              <span>Santa Cruz do Sul - RS</span>
            </div>

            {categoryEvents.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#FBFBFA] border border-slate-200 space-y-3">
                <p className="text-lg font-bold text-slate-800">Nenhum evento cadastrado no momento.</p>
                <Link
                  to="/agenda"
                  className="px-5 py-2.5 rounded-xl bg-[#0D6838] text-white text-xs font-bold inline-block"
                >
                  Ver outras categorias
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoryEvents.map(event => (
                  <EventCard key={event.id} event={event} onPlayVideo={onPlayVideo} />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <SidebarAdBox ad={ADVERTISEMENTS.sidebarAd} />

            <div className="p-6 bg-[#FBFBFA] border border-slate-200/80 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200/70 pb-2">
                Outras Categorias
              </h3>
              <div className="space-y-1">
                {CATEGORIES.filter(c => c.id !== 'todos').map(cat => (
                  <Link
                    key={cat.id}
                    to={`/categorias/${cat.slug}`}
                    className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      cat.slug === slug
                        ? 'bg-[#0D6838] text-white font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
