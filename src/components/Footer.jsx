import React from 'react';
import { Link } from 'react-router-dom';
import { useBranding } from '../context/BrandingContext';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, YoutubeIcon, FacebookIcon, LinkedinIcon } from './SocialIcons';
import { MapPin, Mail, ExternalLink, ShoppingBag } from 'lucide-react';

export const Footer = () => {
  const { activeBrandId, activeBrand } = useBranding();

  return (
    <footer className="w-full bg-[#0B0F19] border-t border-slate-800 text-slate-300">
      
      {/* 1. Institutional Partners Bar - Minimalist Monochrome on Dark */}
      <div className="border-b border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 bg-[#070A11]">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div>
              <span className="text-[11px] font-bold text-[#FF6D00] uppercase tracking-widest block">
                Aliança &amp; Fomento
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Iniciativas que apoiam a cultura e o turismo de Santa Cruz do Sul
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Parcerias institucionais de desenvolvimento local
            </span>
          </div>

          {/* Marcas Apoiadoras - Sem caixas envolventes, maiores e 100% padronizadas na cor branca */}
          <div className="grid grid-cols-2 sm:grid-cols-4 items-center justify-items-center gap-8 sm:gap-12 py-8">
            
            {/* Realização: Respira Comunicação */}
            <a
              href="https://respiracomunicacao.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-2 group transition-transform duration-300 hover:scale-105"
              title="Respira Comunicação • Realização & Gestão"
            >
              <img
                src="./respira-logo.svg"
                alt="Respira Comunicação"
                className="h-10 sm:h-12 md:h-14 max-w-[190px] sm:max-w-[230px] object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </a>

            {/* Parceiro: Sebrae RS */}
            <a
              href="https://sebraers.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-2 group transition-transform duration-300 hover:scale-105"
              title="Sebrae RS • Parceria Estratégica"
            >
              <img
                src="./logos-apoiadores/sebrae.svg"
                alt="Sebrae RS"
                className="h-9 sm:h-11 md:h-13 max-w-[140px] sm:max-w-[170px] object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </a>

            {/* Parceiro: CDL Santa Cruz */}
            <a
              href="https://cdlsantacruz.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-2 group transition-transform duration-300 hover:scale-105"
              title="CDL Santa Cruz do Sul • Apoio ao Comércio"
            >
              <img
                src="./logos-apoiadores/cdl-santa-cruz.webp"
                alt="CDL Santa Cruz do Sul"
                className="h-10 sm:h-12 md:h-14 max-w-[190px] sm:max-w-[230px] object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </a>

            {/* Parceiro: Prefeitura Municipal */}
            <a
              href="https://santacruz.rs.gov.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-2 group transition-transform duration-300 hover:scale-105"
              title="Prefeitura Municipal de Santa Cruz do Sul • Apoio Institucional"
            >
              <img
                src="./logos-apoiadores/prefeitura-santa-cruz.png"
                alt="Prefeitura Municipal de Santa Cruz do Sul"
                className="h-11 sm:h-13 md:h-15 max-w-[220px] sm:max-w-[260px] object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </a>

          </div>
        </div>
      </div>

      {/* 2. Main Footer Navigation Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block" title="Hoje Eu Vou.">
              <BrandLogo variant="compact" onDark={true} />
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm font-normal">
              O portal definitivo de eventos, shows, cinema, Lago Dourado, previsão do tempo, pontos turísticos e lazer de Santa Cruz do Sul, Vera Cruz e Vale do Rio Pardo. Criado e administrado com visão 360° pela <strong className="text-white">Agência Respira Comunicação</strong>.
            </p>

            {/* Social Icons - Clean dark circles with Brand Orange hover */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://instagram.com/respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#FF6D00] transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com/@respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#FF6D00] transition-colors"
                title="YouTube"
              >
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com/Respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#FF6D00] transition-colors"
                title="Facebook"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com/company/81310312"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#FF6D00] transition-colors"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Section: Agenda & Programação */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6D00] border-b border-slate-800 pb-2">
              Agenda &amp; Eventos
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><Link to="/agenda" className="hover:text-white transition-colors">Todos os Eventos</Link></li>
              <li><Link to="/agenda?cat=show" className="hover:text-white transition-colors">Música &amp; Shows</Link></li>
              <li><Link to="/agenda?cat=gratuitos" className="hover:text-white transition-colors">Rolê Free (Gratuitos)</Link></li>
              <li><Link to="/cinema" className="hover:text-white transition-colors">Cinema &amp; Filmes em Cartaz</Link></li>
              <li><Link to="/teatro" className="hover:text-white transition-colors">Teatro &amp; Stand Up</Link></li>
              <li><Link to="/categorias/oktoberfest-tradicao" className="hover:text-white transition-colors">Oktoberfest &amp; Tradição</Link></li>
              <li><Link to="/podcast" className="hover:text-white transition-colors">Podcast Hoje Eu Vou</Link></li>
            </ul>
          </div>

          {/* Section: Guia & Loja */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6D00] border-b border-slate-800 pb-2">
              Guia &amp; Loja
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><Link to="/pontos-turisticos" className="hover:text-white transition-colors">Pontos Turísticos &amp; Lago</Link></li>
              <li><Link to="/gastronomia" className="hover:text-white transition-colors">Gastronomia &amp; Bares</Link></li>
              <li><Link to="/estadia" className="hover:text-white transition-colors">Estadia (Hotéis, Pousadas &amp; Airbnb)</Link></li>
              <li><Link to="/blog" className="text-amber-400 hover:text-white font-semibold transition-colors">Blog Hoje Eu Vou</Link></li>
              <li><Link to="/loja" className="text-white hover:text-[#FF6D00] font-bold flex items-center gap-1.5 transition-colors"><ShoppingBag className="w-3.5 h-3.5 text-[#FF6D00]" /><span>Loja Oficial da Marca</span></Link></li>
              <li><Link to="/cadastrar-evento" className="hover:text-white transition-colors">Divulgar Evento Grátis</Link></li>
              <li><Link to="/anuncie" className="hover:text-white transition-colors">Anuncie Aqui (Mídia Kit)</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Painel Administrativo</Link></li>
            </ul>
          </div>

          {/* Section: Localização & Respira */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6D00] border-b border-slate-800 pb-2">
              Santa Cruz do Sul
            </h4>
            <div className="text-xs text-slate-400 space-y-2 leading-relaxed font-normal">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#FF6D00] shrink-0 mt-0.5" />
                <span>Santa Cruz do Sul • Vera Cruz • Vale do Rio Pardo, RS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#FF6D00] shrink-0" />
                <span>contato@respiracomunicacao.com.br</span>
              </div>
              <p className="pt-2 text-[11px] text-slate-500">
                Curadoria cultural e jornalística diária.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 {activeBrand.name}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5 font-medium text-slate-400">
            Criação e Gestão por
            <a href="https://respiracomunicacao.com.br" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-[#FF6D00] underline">
              Respira Comunicação
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};