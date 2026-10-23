import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MapPin, 
  Car, 
  Bus, 
  Sun, 
  ShieldCheck, 
  HeartPulse, 
  AlertCircle, 
  Clock, 
  Info, 
  Building, 
  ExternalLink,
  Navigation,
  Compass
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const UsefulInfoPage = () => {
  const EMERGENCY_CONTACTS = [
    { title: 'SAMU (Urgência Médica)', phone: '192', desc: 'Atendimento móvel de emergência 24h', icon: HeartPulse, color: 'text-rose-600 bg-rose-50' },
    { title: 'Bombeiros Militares', phone: '193', desc: 'Resgate, combate a incêndios e emergências', icon: AlertCircle, color: 'text-red-600 bg-red-50' },
    { title: 'Brigada Militar (Polícia)', phone: '190', desc: 'Segurança pública e patrulhamento regional', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50' },
    { title: 'Guarda Municipal', phone: '153', desc: 'Segurança preventiva e fiscalização urbana', icon: ShieldCheck, color: 'text-indigo-600 bg-indigo-50' },
    { title: 'Hospital Santa Cruz (HSC)', phone: '(51) 3715-9900', desc: 'Pronto Atendimento geral e emergência', icon: Building, color: 'text-slate-700 bg-slate-100' },
    { title: 'Hospital Ana Nery', phone: '(51) 2106-4400', desc: 'Centro de oncologia e atendimento especializado', icon: Building, color: 'text-slate-700 bg-slate-100' },
    { title: 'UPA Esmeralda 24h', phone: '(51) 3719-7400', desc: 'R. Abrelino Pedroso, 400 - Atendimento 24h', icon: HeartPulse, color: 'text-emerald-700 bg-emerald-50' },
    { title: 'Prefeitura de Santa Cruz', phone: '(51) 3715-3331', desc: 'Praça da Bandeira, s/n - Centro', icon: Info, color: 'text-slate-700 bg-slate-100' }
  ];

  return (
    <div className="w-full bg-[#F8FAFC] text-slate-900 selection:bg-[#FF6D00] selection:text-white min-h-screen py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* 1. Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-[#FF6D00] text-xs font-black uppercase tracking-wider">
            <Info className="w-3.5 h-3.5" />
            <span>Guia de Utilidade Pública • Santa Cruz do Sul &amp; Vera Cruz</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Informações Úteis para Moradores &amp; Visitantes
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Tudo o que você precisa saber para planejar sua vinda, transitar com segurança e aproveitar o melhor que a nossa região tem a oferecer.
          </p>
        </div>

        {/* 2. Como Chegar */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF6D00] flex items-center justify-center">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Como Chegar em Santa Cruz do Sul</h2>
              <p className="text-xs text-slate-500">Localizada no coração do Rio Grande do Sul (Vale do Rio Pardo)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Car className="w-4 h-4 text-[#FF6D00]" />
                <span>De Carro (Rodovias)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                A 150 km de <strong>Porto Alegre</strong> via <strong>RSC-287</strong> (rodovia duplicada e concedida) ou <strong>BR-386</strong>. Acesso direto a Vera Cruz, Rio Pardo e Lajeado (60 km).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Bus className="w-4 h-4 text-[#FF6D00]" />
                <span>Estação Rodoviária</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Linhas diárias expressas conectando a capital Porto Alegre, Região Metropolitana, Serra Gaúcha e Fronteira Oeste. Endereço: Rua Ernesto Alves, 1341 - Centro.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Compass className="w-4 h-4 text-[#FF6D00]" />
                <span>Aeroporto Regional</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aeroporto de Santa Cruz do Sul (SCS), com pista asfaltada de 1.180m para aviação executiva, táxi aéreo e operações regionais no Bairro Linha Santa Cruz.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Telefones Úteis e Emergência */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Telefones &amp; Plantões de Emergência</h2>
              <p className="text-xs text-slate-500">Tenha estes contatos sempre à mão durante sua estadia</p>
            </div>
            <span className="text-xs font-semibold text-slate-400">Atendimento 24h</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EMERGENCY_CONTACTS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                      <IconComp className="w-4 h-4" />
                    </span>
                    <a
                      href={`tel:${item.phone.replace(/\D/g, '')}`}
                      className="text-xs font-black text-[#FF6D00] hover:underline"
                    >
                      Ligar
                    </a>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-base font-extrabold text-slate-900 font-mono">{item.phone}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Clima, Roteiro e Estacionamento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
              <Sun className="w-5 h-5 text-amber-500" />
              <span>Clima &amp; Melhores Épocas</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Santa Cruz do Sul possui as 4 estações bem marcadas. Em outubro, a cidade atinge seu ápice de visitação com a <strong>Oktoberfest</strong>. Durante o verão, o <strong>Lago Dourado</strong> é o ponto de encontro de ciclistas e corredores ao entardecer. No outono e inverno, as temperaturas amenas convidam a cafés coloniais e degustação de cervejas artesanais sob o aconchego do <strong>Túnel Verde</strong>.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
              <Car className="w-5 h-5 text-[#FF6D00]" />
              <span>Estacionamento Rotativo (Rapidinho)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Na área central (especialmente na Rua Marechal Floriano, Júlio de Castilhos e imediações), vigora o sistema de estacionamento rotativo tarifado. O ticket pode ser adquirido diretamente nos parquímetros, com monitores identificados nas calçadas ou através do aplicativo oficial do sistema no smartphone.
            </p>
          </div>
        </div>

        {/* 5. Central de Atendimento ao Turista */}
        <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-orange-400">Atendimento Oficial ao Turista</span>
            <h3 className="text-lg sm:text-xl font-bold">Centro de Atendimento ao Turista (CAT)</h3>
            <p className="text-xs text-slate-300">Localizado na entrada do Parque da Oktoberfest • Informações sobre hotéis, restaurantes e mapas impressos.</p>
          </div>
          <Link
            to="/hospedagens"
            className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shrink-0 shadow-md"
          >
            Ver Hotéis &amp; Hospedagens
          </Link>
        </div>

      </div>
    </div>
  );
};
