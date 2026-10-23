import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, MapPin, ArrowRight, Compass, ShieldCheck, Users } from 'lucide-react';

export const HomeAboutPortalSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/30 to-white py-14 sm:py-20 border-b border-slate-200/80">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute top-1/2 right-10 w-80 h-80 rounded-full bg-amber-200/40 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        
        {/* Bairrismo Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-[#FF6D00] text-xs font-black uppercase tracking-wider shadow-2xs">
          <Heart className="w-3.5 h-3.5 fill-current text-rose-500 animate-pulse" />
          <span>O Coração Cultural, Social &amp; Esportivo de Santa Cruz do Sul</span>
        </div>

        {/* Main Emotional Heading */}
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight sm:leading-tight">
            Nossa terra tem vida, tradição e encontros em cada esquina.
          </h2>
          <div className="w-20 h-1 rounded-full bg-[#FF6D00] mx-auto" />
        </div>

        {/* Narrative Paragraph with Bairrismo & Soul */}
        <div className="space-y-4 max-w-3xl mx-auto text-slate-700 text-sm sm:text-base sm:leading-relaxed font-normal">
          <p>
            Santa Cruz do Sul não é apenas onde moramos: é o abraço acolhedor sob as copas do <strong>Túnel Verde</strong>, o aroma das cucas quentes saindo do forno, o brinde alegre com chopp artesanal e a vibração calorosa de um povo que tem orgulho das suas raízes germânicas e sabe celebrar a vida. Dos pavilhões da <strong>Oktoberfest</strong> aos palcos do <strong>Teatro Mauá</strong>, das manhãs ensolaradas de corrida no <strong>Lago Dourado</strong> aos pubs e academias que movimentam o centro e os bairros, nossa terra pulsa com energia própria.
          </p>
          <p>
            O <strong>Hoje Eu Vou</strong> nasceu desse amor genuíno pelo nosso chão. Nossa finalidade é aproximar você dos melhores shows, festivais, peças teatrais, rotas gastronômicas, provas esportivas, palestras corporativas e campanhas solidárias — fortalecendo os produtores locais e valorizando quem faz a nossa região acontecer todos os dias.
          </p>
        </div>

        {/* Climax Quote - Sentimento & "Hoje Eu Vou" */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white shadow-xl border border-slate-800 max-w-2xl mx-auto relative overflow-hidden group">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-[#FF6D00]/20 blur-xl group-hover:bg-[#FF6D00]/30 transition-all" />
          
          <p className="relative text-sm sm:text-lg font-medium text-slate-200 italic leading-relaxed">
            &ldquo;A vida de verdade acontece do lado de fora, ao lado de quem a gente ama. E quando a nossa cidade chama com música, esporte, teatro e amigos ao redor da mesa, no fundo do coração só existe uma resposta:&rdquo;
          </p>
          
          <div className="relative pt-4 flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-4xl font-black text-[#FF6D00] tracking-tight uppercase drop-shadow-sm">
              Hoje Eu Vou!
            </span>
            <Sparkles className="w-6 h-6 text-amber-400" />
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/agenda"
            className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-extrabold shadow-md transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
          >
            <span>Ver Agenda de Eventos &amp; Shows</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/saude"
            className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 transition-all shadow-xs flex items-center gap-2"
          >
            <Compass className="w-4 h-4 text-[#FF6D00]" />
            <span>Guia de Saúde &amp; Academias</span>
          </Link>

          <Link
            to="/estabelecimentos"
            className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 transition-all shadow-xs flex items-center gap-2"
          >
            <span>Gastronomia &amp; Comércio Local</span>
          </Link>
        </div>

      </div>
    </section>
  );
};
