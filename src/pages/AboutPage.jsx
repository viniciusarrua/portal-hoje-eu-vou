import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  Building2, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Compass, 
  GraduationCap, 
  Radio
} from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from '../components/SocialIcons';

export const AboutPage = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-slate-900 selection:bg-[#FF6D00] selection:text-white min-h-screen py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* 1. Hero Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-[#FF6D00] text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>O Portal Oficial de Entretenimento, Cultura &amp; Negócios</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Nascemos para conectar quem ama e vive a nossa terra.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            O <strong>Hoje Eu Vou</strong> é a plataforma definitiva de conexão cultural, gastronômica, esportiva e turística de <strong>Santa Cruz do Sul, Vera Cruz e todo o Vale do Rio Pardo</strong>. Aqui, a programação viva da nossa região ganha visibilidade, os produtores encontram seu público e as pessoas encontram motivos diários para celebrar.
          </p>
        </div>

        {/* 2. Curadoria Agência Respira Comunicação */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#FF6D00]/15 blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Idealização &amp; Gestão Oficial</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Uma realização com o selo de qualidade da <span className="text-[#FF6D00]">Agência Respira</span>.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Com anos de atuação no mercado gaúcho, a <strong>Agência Respira Comunicação</strong> une estratégia, curadoria cultural e produção executiva de alto nível. De grandes conferências nacionais — como a palestra de <strong>Lúcia Helena Galvão</strong> no Teatro Mauá — à gestão de marcas renomadas e campanhas beneficentes, a Respira idealizou o Hoje Eu Vou para ser o canal oficial de quem movimenta a economia criativa da região.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/agenda?cat=palestras"
                  className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2"
                >
                  <span>Ver Cases &amp; Palestras</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://api.whatsapp.com/send?phone=5551999887766&text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20equipe%20da%20Ag%C3%AAncia%20Respira%20sobre%20o%20Hoje%20Eu%20Vou."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-bold border border-white/20 transition-all flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-emerald-400" />
                  <span>Falar com a Respira</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 text-center">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Nosso Impacto</span>
              <div className="space-y-3">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-[#FF6D00] block">140k+</span>
                  <span className="text-xs text-slate-400">Impressões mensais de público local</span>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-amber-400 block">100%</span>
                  <span className="text-xs text-slate-400">Focado em Santa Cruz, Vera Cruz &amp; Região</span>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">50+</span>
                  <span className="text-xs text-slate-400">Produtores e parceiros cadastrados</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Pilares de Atuação do Portal */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              O que move o ecossistema do Hoje Eu Vou
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
              Cobrimos de ponta a ponta todas as áreas que enriquecem a experiência de morar ou visitar a nossa cidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF6D00] flex items-center justify-center font-bold">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Agenda &amp; Espetáculos</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Shows de grande porte, peças no Teatro Mauá, cinema, festivais cervejeiros e programações gratuitas de rua atualizadas diariamente.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Gastronomia &amp; Tradição</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Cervejarias da Rota Germânica, cafés charmosos sob o Túnel Verde, restaurantes típicos e cupons de vantagens exclusivos para os clientes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Saúde, Esportes &amp; Corridas</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                O melhor roteiro de academias, boxes de cross training, pilates e o calendário oficial de rústicas e meias maratonas da região.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Palestras &amp; Negócios</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Grandes nomes do cenário corporativo nacional em conferências e workshops para transformar empresas e lideranças locais.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Ações Sociais &amp; Solidariedade</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Apoio contínuo e visibilidade sem custo para instituições nobres como Copame, Banco de Alimentos e campanhas de doação de sangue.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Podcast &amp; Histórias</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Episódios semanais em áudio e vídeo com os bastidores dos produtores, músicos, empresários e personalidades da região.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Chamada para Produtores e Anunciantes (B2B) */}
        <div className="rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-orange-200 p-8 sm:p-12 text-center space-y-5">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black text-[#FF6D00] uppercase tracking-wider">
              Área para Produtores, Espaços e Empresas
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
              Quer ver o seu evento ou negócio no Hoje Eu Vou?
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Disponibilizamos páginas exclusivas com URL direta compartilhável (ex: <code>hjeuvou.com.br/seu-evento</code>), sistema de Vídeo Convite, cupons promocionais e suporte de divulgação.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/anuncie"
              className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2"
            >
              <span>Conhecer Planos de Mídia &amp; Divulgação</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://api.whatsapp.com/send?phone=5551999887766&text=Ol%C3%A1!%20Sou%20produtor%20de%20eventos%20e%20gostaria%20de%20anunciar%20no%20Hoje%20Eu%20Vou."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-300 shadow-2xs transition-all flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 fill-emerald-500" />
              <span>Falar Diretamente pelo WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
