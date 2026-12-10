import React from 'react';
import { ADVERTISEMENTS } from '../data/advertisements';
import { Eye, Users, TrendingUp, Target, Check, ExternalLink, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const MediaKitPage = () => {
  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-12 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#ECE3D5] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold uppercase tracking-wider">
              Mídia Kit Comercial 2026
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Gestão Exclusiva: Agência Respira Comunicação
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            Anuncie para o público mais qualificado de Santa Cruz do Sul
          </h1>
          <p className="text-base text-stone-600 max-w-3xl leading-relaxed font-normal">
            Conecte seu restaurante, cervejaria, hotel, marca ou evento no momento exato em que o público decide o que fazer no final de semana. Espaços publicitários com alto impacto visual, vídeos na home e curadoria da Respira.
          </p>
        </div>

        {/* Numbers & Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-[#ECE3D5] shadow-xs text-center">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#0C5C32] block">180K+</span>
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider mt-1 block">Pageviews Mensais</span>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#ECE3D5] shadow-xs text-center">
            <span className="text-4xl sm:text-5xl font-extrabold text-stone-950 block">65K+</span>
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider mt-1 block">Leitores Únicos</span>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#ECE3D5] shadow-xs text-center">
            <span className="text-4xl sm:text-5xl font-extrabold text-amber-600 block">4.8%</span>
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider mt-1 block">CTR Médio em Anúncios</span>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#ECE3D5] shadow-xs text-center">
            <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 block">88%</span>
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider mt-1 block">Público do RS (A e B)</span>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="space-y-6">
          <div className="border-b border-[#ECE3D5] pb-3">
            <span className="text-xs font-bold text-[#0C5C32] uppercase tracking-widest block">
              Tabela Comercial
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Formatos & Planos de Veiculação
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVERTISEMENTS.mediaKitTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all bg-white border ${
                  tier.popular
                    ? 'border-[#0C5C32] shadow-xl ring-2 ring-[#0C5C32]/30'
                    : 'border-[#ECE3D5] shadow-xs hover:shadow-md'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#0C5C32] text-white text-[10px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                    Produto Mais Vendido
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-stone-950 leading-snug">{tier.name}</h3>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed font-normal">{tier.description}</p>
                  </div>

                  <div className="flex items-baseline gap-1 py-3 border-y border-[#ECE3D5]">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#0C5C32]">{tier.price}</span>
                    <span className="text-xs text-stone-500 font-medium">{tier.period}</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-bold uppercase text-stone-800 block tracking-wider">Itens Inclusos:</span>
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-stone-600 leading-tight">
                        <span className="text-[#0C5C32] font-bold shrink-0">✓</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href={`https://api.whatsapp.com/send?phone=5551999999999&text=${encodeURIComponent(`Olá! Gostaria de cotar o ${tier.name} no Portal de Eventos de Santa Cruz com a Respira.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wide text-center flex items-center justify-center gap-2 transition-all ${
                      tier.popular
                        ? 'bg-[#0C5C32] hover:bg-[#074825] text-white shadow-md'
                        : 'bg-stone-900 hover:bg-[#0C5C32] text-white'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-white shrink-0" />
                    <span>Contratar com a Respira</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Spotlight: Dedicated Establishment Pages */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#102217] text-white border border-emerald-900/80 shadow-2xl space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider rounded-full inline-block border border-amber-400/30">
              Oportunidade Comercial • Agência Respira
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Apresente o seu negócio com uma página oficial de alto padrão
            </h2>
            <p className="text-sm text-emerald-100/80 leading-relaxed font-normal">
              Muito mais que uma simples menção: criamos uma experiência imersiva para o seu bar, restaurante, cervejaria, hotel ou serviço, pronta para transformar visitantes do portal em clientes reais no seu WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-[#0D1C13] border border-emerald-900/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 font-bold text-lg">
                01
              </div>
              <h3 className="text-lg font-bold text-white">Logotipo Oficial em Destaque</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-normal">
                Sua marca corporativa ganha um espaço nobre de destaque no topo da página e nos cards do guia, fortalecendo sua identidade perante a comunidade e turistas.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1C13] border border-emerald-900/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 font-bold text-lg">
                02
              </div>
              <h3 className="text-lg font-bold text-white">Vídeo Tour com Produção Respira</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-normal">
                Mostre o ambiente interno, a cozinha, os chopes e a experiência do seu espaço com vídeo tour integrado ao YouTube, com reprodução direta no portal.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D1C13] border border-emerald-900/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 font-bold text-lg">
                03
              </div>
              <h3 className="text-lg font-bold text-white">Botão Direto de WhatsApp</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-normal">
                O cliente clica em "Reservar Mesa" ou "Pedir Informações" e abre uma conversa imediata no WhatsApp da sua empresa, com mensagem pré-configurada e métricas de conversão.
              </p>
            </div>
          </div>
        </div>

        {/* Agency Head Stamp */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-subtle grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <img
              src="./respira-logo-dark.svg"
              alt="Logo Respira Comunicação"
              className="h-9 object-contain mb-3"
            />
            <span className="text-lg font-bold text-slate-900">RESPIRA COMUNICAÇÃO</span>
            <span className="text-xs text-slate-500 font-medium">Agência Líder do Projeto</span>
          </div>

          <div className="md:col-span-8 space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              Criação das peças publicitárias inclusa
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Ao veicular no portal, a equipe criativa da <strong>Agência Respira Comunicação</strong> assume a criação visual de todos os banners estáticos, animados e adaptações para redes sociais, sem custo adicional.
            </p>
            <div className="pt-1">
              <a
                href="https://respiracomunicacao.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
              >
                <span>Conheça os cases e clientes atendidos pela Respira</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
