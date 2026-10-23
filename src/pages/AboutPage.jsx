import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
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
  Radio,
  Sun,
  Beer,
  Utensils,
  Trophy,
  Drama,
  HeartHandshake,
  Check
} from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from '../components/SocialIcons';

export const AboutPage = () => {
  const EDITORIAL_SECTIONS = [
    {
      title: 'Hoje Eu Vou... Ao Ar Livre & Natureza',
      desc: 'Os 6 km de caminhada e contemplação do Lago Dourado, as copas centenárias do Túnel Verde, os mirantes, o Parque da Gruta dos Índios e os passeios rurais entre Santa Cruz e Vera Cruz.',
      icon: Sun,
      color: 'bg-amber-100 text-amber-700'
    },
    {
      title: 'Hoje Eu Vou... Da Tradição & Festa',
      desc: 'A energia sem igual da Oktoberfest — a maior celebração alemã do Rio Grande do Sul —, as feiras de produtos coloniais, os festivais germânicos e a preservação viva das nossas raízes históricas.',
      icon: Beer,
      color: 'bg-orange-100 text-[#FF6D00]'
    },
    {
      title: 'Hoje Eu Vou... Dos Sabores & Cervejarias',
      desc: 'O polo de cervejarias artesanais premiadas da Rota Germânica, os bistrôs acolhedores, os cafés da Marechal Floriano, as tradicionais cucas coloniais e os cupons VIP exclusivos em parceiros.',
      icon: Utensils,
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Hoje Eu Vou... Do Esporte & Da Saúde',
      desc: 'Um guia completo de academias modernas, boxes de cross training, studios de pilates clínico e o calendário oficial de corridas de rua, rústicas e provas esportivas que movimentam o município.',
      icon: Trophy,
      color: 'bg-emerald-100 text-emerald-700'
    },
    {
      title: 'Hoje Eu Vou... Dos Palcos & Da Cultura',
      desc: 'A programação viva do histórico Teatro Mauá, cinema, mostras de artes, shows nacionais, stand-ups e eventos gratuitos de rua com música livre para toda a família.',
      icon: Drama,
      color: 'bg-purple-100 text-purple-700'
    },
    {
      title: 'Hoje Eu Vou... Da Inovação & Negócios',
      desc: 'Conferências e palestras corporativas de grande impacto — como o case oficial de Lúcia Helena Galvão —, capacitando líderes, empreendedores e universitários do Vale do Rio Pardo.',
      icon: GraduationCap,
      color: 'bg-blue-100 text-blue-700'
    },
    {
      title: 'Hoje Eu Vou... Da Solidariedade',
      desc: 'Apoio contínuo e sem custos a causas que tocam o coração da nossa comunidade: doações de sangue no Hemovida, apadrinhamento na Copame e campanhas do Banco de Alimentos.',
      icon: HeartHandshake,
      color: 'bg-rose-100 text-rose-600'
    },
    {
      title: 'Hoje Eu Vou... No Podcast Oficial',
      desc: 'Episódios semanais em áudio e videocast conectando o público aos bastidores de produtores, empresários, atletas e mentes criativas que fazem a região acontecer todos os dias.',
      icon: Radio,
      color: 'bg-slate-100 text-slate-800'
    }
  ];

  return (
    <div className="w-full bg-[#F8FAFC] text-slate-900 selection:bg-[#FF6D00] selection:text-white min-h-screen py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* 1. Hero Manifesto: Origem & Propósito */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-[#FF6D00] text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>O Portal Oficial de Entretenimento, Turismo &amp; Encontros</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Nossa missão é fazer você viver Santa Cruz do Sul e região por inteiro.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            O <strong>Hoje Eu Vou</strong> nasceu com um propósito claro: ser a vitrine viva de quem constrói e desfruta <strong>Santa Cruz do Sul, Vera Cruz e o Vale do Rio Pardo</strong>. Criado tanto para atender a quem mora aqui quanto para guiar quem nos visita, o portal reúne o que há de melhor em agenda de shows, gastronomia, turismo ao ar livre, esportes, bem-estar e negócios em um só lugar.
          </p>
        </div>

        {/* 2. Idealização e Curadoria Estratégica: Agência Respira Comunicação */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#FF6D00]/15 blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Idealização &amp; Gestão Oficial</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Um projeto estratégico com a curadoria da <span className="text-[#FF6D00]">Agência Respira</span>.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Com sólida experiência em comunicação, branding, marketing cultural e produção de grandes eventos no Rio Grande do Sul, a <strong>Agência Respira Comunicação</strong> concebeu o Hoje Eu Vou como uma solução estruturante para a cidade.
              </p>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                Nosso trabalho vai além da publicação: realizamos e promovemos conferências nacionais de prestígio — como a palestra magna de <strong>Lúcia Helena Galvão</strong> no Teatro Mauá —, mapeamos os melhores estabelecimentos gastronômicos e fitness, e criamos ferramentas de ponta com links exclusivos compartilháveis (ex: <code>hjeuvou.com.br/nome-do-evento</code>) e vídeos convite universais.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/agenda"
                  className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2"
                >
                  <span>Explorar a Agenda do Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://api.whatsapp.com/send?phone=5551999887766&text=Ol%C3%A1!%20Gostaria%20de%20conversar%20com%20a%20equipe%20da%20Ag%C3%AAncia%20Respira%20sobre%20o%20Hoje%20Eu%20Vou."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-bold border border-white/20 transition-all flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-emerald-400" />
                  <span>Falar com a Curadoria</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4 text-center">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Números do Ecossistema</span>
              <div className="space-y-3">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-[#FF6D00] block">140.000+</span>
                  <span className="text-xs text-slate-400">Impactos mensais no público da região</span>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-amber-400 block">100%</span>
                  <span className="text-xs text-slate-400">Curadoria local e independente</span>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">50+</span>
                  <span className="text-xs text-slate-400">Produtores, artistas e parceiros ativos</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Editorias Temáticas: O que você encontra no Hoje Eu Vou */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              As Nossas Editorias Temáticas
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
              Organizamos Santa Cruz do Sul e região em universos temáticos para que você encontre exatamente a experiência que procura.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDITORIAL_SECTIONS.map((sec, i) => {
              const IconComp = sec.icon;
              return (
                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${sec.color}`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {sec.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Sustentabilidade do Projeto & Área para o Trade (Produtores e Comércio) */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xs space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wider block">
              Sustentabilidade &amp; Parcerias com o Trade
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Como o Hoje Eu Vou apoia quem produz cultura e gastronomia
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Acreditamos que uma cidade vibrante se constrói fortalecendo quem investe nela. O portal funciona como um canal de distribuição e visibilidade mútua, com modelo sustentável:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#FF6D00] flex items-center justify-center font-bold">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Cadastro Gratuito de Eventos</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Qualquer produtor, artista ou entidade pode submeter gratuitamente seu evento cultural, show ou ação beneficente para divulgação em nossa agenda.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Planos de Mídia &amp; Cupons VIP</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Restaurantes, cervejarias, academias e hotéis contam com páginas dedicadas, banners hero dinâmicos e sistema de cupons que atraem clientes diretamente ao balcão e WhatsApp.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Radio className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Reinvestimento no Fomento</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Os recursos de patrocínio privado financiam a manutenção da plataforma, a cobertura de campo com videocasts e campanhas de valorização do turismo regional.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-900 block">Deseja cadastrar seu evento ou negócio?</span>
              <span className="text-xs text-slate-500">Nosso time responde rapidamente para integrar sua programação.</span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/cadastrar-evento"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
              >
                Cadastrar Evento
              </Link>
              <Link
                to="/anuncie"
                className="px-4 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs"
              >
                Anunciar Empresa
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
