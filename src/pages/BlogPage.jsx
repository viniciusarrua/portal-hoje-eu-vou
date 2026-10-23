import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Search, 
  ChevronRight, 
  Tag, 
  Share2, 
  Flame,
  MapPin,
  TrendingUp,
  MessageCircle
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/SocialIcons';

export const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const CATEGORIES = [
    { id: 'todos', label: 'Todos os Artigos' },
    { id: 'cultura', label: 'Cultura & Shows' },
    { id: 'turismo', label: 'Turismo & Passeios' },
    { id: 'gastronomia', label: 'Gastronomia & Cervejas' },
    { id: 'cidade', label: 'Santa Cruz & Região' }
  ];

  const ARTICLES = [
    {
      id: 'guia-lago-dourado-dicas',
      title: 'Guia Completo do Lago Dourado: Horários, Pista de 6 km e Como Aproveitar o Pôr do Sol',
      summary: 'Descubra os melhores horários para caminhadas, onde alugar bicicletas, regras para pets e dicas para tirar as melhores fotos no maior espelho d’água da região central.',
      category: 'turismo',
      categoryLabel: 'Turismo & Passeios',
      readTime: '5 min de leitura',
      date: '22 de Outubro de 2026',
      author: 'Redação Hoje Eu Vou',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      tags: ['Lago Dourado', 'Ar Livre', 'Família']
    },
    {
      id: 'preparativos-oktoberfest-novidades',
      title: 'Oktoberfest Santa Cruz: O Que Esperar da Gastronomia e dos Shows na Arena Principal',
      summary: 'A 39ª edição traz mais de 40 rótulos de chopp artesanal na Vila Típica, desfiles temáticos na Marechal Floriano e programação de palcos descentralizada.',
      category: 'cultura',
      categoryLabel: 'Cultura & Shows',
      readTime: '6 min de leitura',
      date: '20 de Outubro de 2026',
      author: 'Curadoria Cultural',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
      featured: false,
      tags: ['Oktoberfest', 'Música', 'Tradição']
    },
    {
      id: 'rota-cervejas-artesanais-santa-cruz',
      title: 'Rota Cervejeira de Santa Cruz: 5 Bares e Torneiras Imperdíveis no Centro',
      summary: 'Do tradicional Pocket Pub da Heilige aos brewpubs aconchegantes com gastronomia germânica moderna. Um roteiro a pé pelos melhores copos da cidade.',
      category: 'gastronomia',
      categoryLabel: 'Gastronomia & Cervejas',
      readTime: '4 min de leitura',
      date: '18 de Outubro de 2026',
      author: 'Equipe Gastronomia',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop',
      featured: false,
      tags: ['Cerveja Artesanal', 'Bares', 'Noite']
    },
    {
      id: 'teatro-maua-renascimento-cultural',
      title: 'O Palco Histórico do Teatro Mauá: Do Cinema de Arte aos Grandes Espetáculos Nacionais',
      summary: 'Conheça a história e a nova fase do Teatro Mauá, que reúne mostras de cinema independente, peças teatrais premiadas e apresentações musicais de gala.',
      category: 'cultura',
      categoryLabel: 'Cultura & Shows',
      readTime: '5 min de leitura',
      date: '15 de Outubro de 2026',
      author: 'Curadoria Teatral',
      image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1200&auto=format&fit=crop',
      featured: false,
      tags: ['Teatro Mauá', 'Arte', 'História']
    },
    {
      id: 'role-free-programacao-gratuita-domingos',
      title: 'Domingo na Rua: Como Aproveitar o Túnel Verde e as Praças com Entrada Franca',
      summary: 'Feiras de artesanato, apresentações de bandas locais e piqueniques comunitários transformam os fins de semana em Santa Cruz do Sul e Vera Cruz.',
      category: 'cidade',
      categoryLabel: 'Santa Cruz & Região',
      readTime: '4 min de leitura',
      date: '12 de Outubro de 2026',
      author: 'Equipe Editorial',
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop',
      featured: false,
      tags: ['Rolê Free', 'Túnel Verde', 'Gratuito']
    },
    {
      id: 'lucia-helena-galvao-case-respira',
      title: 'Palestra Magna de Prof.ª Lúcia Helena Galvão: Reflexões Sobre Filosofia e Vida Cotidiana',
      summary: 'Um mergulho na palestra magna trazida a Santa Cruz do Sul com produção executiva da Respira Comunicação, reunindo centenas de participantes.',
      category: 'cultura',
      categoryLabel: 'Cultura & Shows',
      readTime: '7 min de leitura',
      date: '10 de Outubro de 2026',
      author: 'Comunicação Respira',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200&auto=format&fit=crop',
      featured: false,
      tags: ['Palestras', 'Filosofia', 'Desenvolvimento']
    }
  ];

  const filteredArticles = ARTICLES.filter(art => {
    const matchesCat = selectedCategory === 'todos' || art.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const featuredArticle = ARTICLES.find(a => a.featured) || ARTICLES[0];

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Breadcrumbs */}
      <nav className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-slate-900 transition-colors">Início</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold">Blog Hoje Eu Vou</span>
        </div>
      </nav>

      {/* 2. Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-20 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-orange-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FF6D00] text-xs font-bold tracking-wider uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Editorial • Notícias &amp; Histórias</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Blog <span className="text-[#FF6D00]">Hoje Eu Vou.</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              O diário cultural, turístico e gastronômico de Santa Cruz do Sul, Vera Cruz e Vale do Rio Pardo. Roteiros especiais, cobertura dos bastidores de grandes eventos e dicas exclusivas para viver o melhor da cidade.
            </p>

            {/* Redes Sociais no Topo do Blog */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-slate-400 font-semibold">Acompanhe nas redes:</span>
              <a
                href="https://instagram.com/respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com/Respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Facebook"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com/@respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="YouTube"
              >
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filters & Search Bar */}
      <section className="border-b border-slate-200 bg-white sticky top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full md:w-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artigos ou tags..."
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#FF6D00]"
            />
          </div>

        </div>
      </section>

      {/* 4. Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* 4.1 Featured Post (Shown when on "todos" and without active search query) */}
        {selectedCategory === 'todos' && searchQuery === '' && featuredArticle && (
          <section className="group bg-slate-950 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 transition-all hover:border-amber-400/80">
            <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                  <Flame className="w-3 h-3" />
                  Destaque da Semana
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="font-bold text-amber-400">{featuredArticle.categoryLabel}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featuredArticle.readTime}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-white leading-snug group-hover:text-amber-400 transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {featuredArticle.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {featuredArticle.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-2.5 py-0.5 rounded-md bg-white/10 text-slate-300 font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  <span className="block font-semibold text-white">{featuredArticle.author}</span>
                  <span className="text-[11px] text-slate-500">{featuredArticle.date}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6D00] group-hover:translate-x-1 transition-transform">
                  <span>Ler Matéria</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4.2 Articles Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'Artigo Encontrado' : 'Artigos Encontrados'}
            </h3>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#FF6D00] hover:underline"
              >
                Limpar busca
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredArticles.map(article => (
              <article
                key={article.id}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-lg hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                        {article.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-slate-400" />{article.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-400" />{article.readTime}</span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 leading-snug group-hover:text-[#FF6D00] transition-colors line-clamp-2">
                      {article.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                      {article.summary}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-2">
                      {article.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-5 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px]">{article.author}</span>
                  <span className="font-bold text-[#FF6D00] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Ler Mais <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4.3 Suggest a Story CTA */}
        <section className="bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 rounded-3xl p-6 sm:p-10 border border-orange-200/80 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FF6D00] text-white flex items-center justify-center mx-auto shadow-sm">
            <MessageCircle className="w-6 h-6" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Tem uma pauta cultural ou novidade na sua região?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Envie sugestões de cobertura, novidades gastronômicas ou histórias inspiradoras de Santa Cruz e Vera Cruz para a equipe de redação da Agência Respira Comunicação.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/cadastrar-evento"
              className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs"
            >
              Divulgar Meu Evento
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=5551999999999&text=Ol%C3%A1!%20Tenho%20uma%20sugest%C3%A3o%20de%20pauta%20para%20o%20Blog%20do%20Hoje%20Eu%20Vou."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-bold transition-all"
            >
              Sugerir Pauta no WhatsApp
            </a>
          </div>
        </section>

      </main>

    </div>
  );
};

export default BlogPage;
