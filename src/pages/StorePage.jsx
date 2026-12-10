import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Check, 
  Truck, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  ExternalLink, 
  Info, 
  X, 
  Heart,
  MessageCircle,
  Tag
} from 'lucide-react';

export const STORE_PRODUCTS = [
  {
    id: 'camiseta-preta',
    name: 'Camiseta Oficial Preta "Hoje Eu Vou."',
    category: 'Vestuário',
    categorySlug: 'vestuario',
    price: 89.90,
    installments: '3x de R$ 29,97 sem juros',
    image: './produtos/camiseta preta.png',
    badge: 'Mais Vendido',
    description: 'Camiseta premium em algodão nobre 100% penteado fio 30.1. Modelagem contemporânea com serigrafia de alta definição da logo oficial da marca e detalhe em relevo no ponto laranja.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    defaultSize: 'M',
    features: [
      '100% Algodão nobre penteado 30.1',
      'Gola redonda canelada reforçada 2.5cm',
      'Costura ombro a ombro reforçada',
      'Não desbota e não encolhe após lavagem'
    ]
  },
  {
    id: 'camiseta-branca',
    name: 'Camiseta Oficial Branca "Hoje Eu Vou."',
    category: 'Vestuário',
    categorySlug: 'vestuario',
    price: 89.90,
    installments: '3x de R$ 29,97 sem juros',
    image: './produtos/camiseta branca.png',
    badge: 'Edição Especial',
    description: 'Camiseta clássica com caimento suave, toque sedoso e a icônica tipografia "Hoje Eu Vou." em contraste preto com ponto laranja de alta densidade.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    defaultSize: 'M',
    features: [
      '100% Algodão nobre penteado macio',
      'Acabamento com pesponto duplo',
      'Conforto térmico para curtir shows e eventos',
      'Modelagem unissex street'
    ]
  },
  {
    id: 'moletom-canguru',
    name: 'Moletom Canguru Premium "Hoje Eu Vou."',
    category: 'Vestuário',
    categorySlug: 'vestuario',
    price: 189.90,
    installments: '3x de R$ 63,30 sem juros',
    image: './produtos/moletom.png',
    badge: 'Destaque de Inverno',
    description: 'Moletom flanelado 3 cabos de altíssima gramatura, capuz anatômico forrado com cordão e bolso canguru. Essencial para as noites de festival, Oktoberfest e o inverno do Vale do Rio Pardo.',
    sizes: ['P', 'M', 'G', 'GG'],
    defaultSize: 'G',
    features: [
      'Algodão com interior peluciado térmico',
      'Capuz anatômico com forro duplo',
      'Bolso canguru frontal com reforço',
      'Ribanas caneladas de alta elasticidade'
    ]
  },
  {
    id: 'bone-trucker',
    name: 'Boné Trucker Oficial "Hoje Eu Vou."',
    category: 'Acessórios',
    categorySlug: 'acessorios',
    price: 69.90,
    installments: '2x de R$ 34,95 sem juros',
    image: './produtos/boné.png',
    badge: 'Colecionável',
    description: 'Boné com aba curva estruturada e bordado frontal 3D da marca. Regulagem traseira snapback que adapta confortavelmente em qualquer cabeça.',
    sizes: ['Tamanho Único Ajustável'],
    defaultSize: 'Tamanho Único Ajustável',
    features: [
      'Fecho Snapback de alta resistência',
      'Bordado frontal de alta precisão 3D',
      'Estrutura frontal estruturada indeformável',
      'Aba curva com 6 costuras reforçadas'
    ]
  },
  {
    id: 'bolsa-ecobag',
    name: 'Eco Bag Tote Oficial "Hoje Eu Vou."',
    category: 'Acessórios',
    categorySlug: 'acessorios',
    price: 49.90,
    installments: 'À vista via PIX ou Cartão',
    image: './produtos/bolsa.png',
    badge: 'Ecológico',
    description: 'Bolsa tote bag sustentável em lona de algodão cru reforçado de 280g. Perfeita para feiras, piqueniques no Lago Dourado, praia ou compras urbanas.',
    sizes: ['Tamanho Único (40cm x 38cm)'],
    defaultSize: 'Tamanho Único (40cm x 38cm)',
    features: [
      'Lona 100% Algodão Cru 280g',
      'Alças de ombro reforçadas de 65cm',
      'Capacidade de carga até 12kg',
      'Estampa serigráfica à base d’água ecológica'
    ]
  },
  {
    id: 'caneca-ceramica',
    name: 'Caneca Colecionável "Hoje Eu Vou."',
    category: 'Colecionáveis',
    categorySlug: 'colecionaveis',
    price: 39.90,
    installments: 'À vista via PIX ou Cartão',
    image: './produtos/caneca.png',
    badge: 'Café & Chá',
    description: 'Caneca de cerâmica resinada classe AAA com capacidade para 325ml. Acabamento brilhante impecável, resistente a micro-ondas e lava-louças.',
    sizes: ['325 ml'],
    defaultSize: '325 ml',
    features: [
      'Cerâmica esmaltada brilhante de alta densidade',
      'Resistente a micro-ondas e lava-louças',
      'Alça ergonômica anatômica confortável',
      'Impressão fotográfica de alta nitidez'
    ]
  },
  {
    id: 'pack-adesivos',
    name: 'Cartela de Adesivos Oficiais "Hoje Eu Vou."',
    category: 'Colecionáveis',
    categorySlug: 'colecionaveis',
    price: 19.90,
    installments: 'À vista via PIX',
    image: './produtos/adesivos.png',
    badge: 'Pack 5 Unidades',
    description: 'Cartela completa com 5 adesivos em vinil fosco premium, à prova d’água e com proteção UV. Ideal para notebooks, garrafas térmicas, cuias e carros.',
    sizes: ['Pack com 5 adesivos sortidos'],
    defaultSize: 'Pack com 5 adesivos sortidos',
    features: [
      'Vinil automotivo fosco premium',
      'Proteção contra raios solares UV e água',
      'Corte eletrônico de contorno preciso',
      'Não deixa cola nem resíduos na remoção'
    ]
  }
];

export const StorePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSizes, setSelectedSizes] = useState({
    'camiseta-preta': 'M',
    'camiseta-branca': 'M',
    'moletom-canguru': 'G',
    'bone-trucker': 'Tamanho Único Ajustável',
    'bolsa-ecobag': 'Tamanho Único (40cm x 38cm)',
    'caneca-ceramica': '325 ml',
    'pack-adesivos': 'Pack com 5 adesivos sortidos'
  });
  const [activeModalProduct, setActiveModalProduct] = useState(null);

  const categories = [
    { id: 'all', label: 'Todos os Produtos' },
    { id: 'vestuario', label: 'Vestuário' },
    { id: 'acessorios', label: 'Acessórios' },
    { id: 'colecionaveis', label: 'Colecionáveis' }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? STORE_PRODUCTS
    : STORE_PRODUCTS.filter(p => p.categorySlug === selectedCategory);

  const handleSelectSize = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const getWhatsAppBuyUrl = (product) => {
    const chosenSize = selectedSizes[product.id] || product.defaultSize;
    const message = `Olá! Gostaria de comprar o produto oficial "${product.name}" (Tamanho/Opção: ${chosenSize}) por R$ ${product.price.toFixed(2).replace('.', ',')} no Portal Hoje Eu Vou. Como posso efetuar o pagamento e retirada/entrega?`;
    return `https://api.whatsapp.com/send?phone=5551999999999&text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      
      {/* 1. Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Início</Link>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-[#FF6D00] font-bold">Loja Oficial Hoje Eu Vou</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6D00]/15 border border-[#FF6D00]/30 text-[#FF6D00] text-xs font-bold uppercase tracking-wider">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Coleção Oficial 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Vista a marca dos melhores rolês de Santa Cruz do Sul.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Produtos originais com design exclusivo, acabamento premium e curadoria visual da marca <strong>Hoje Eu Vou.</strong> Garanta suas peças para curtir shows, festivais e o dia a dia na cidade.
            </p>
          </div>

          {/* Quick trust perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[#FF6D00] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-xs font-bold text-white block">Entrega em Santa Cruz &amp; Região</strong>
                <span className="text-[11px] text-slate-400">Retirada gratuita ou envio rápido</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[#FF6D00] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-xs font-bold text-white block">Qualidade 100% Garantida</strong>
                <span className="text-[11px] text-slate-400">Tecidos nobres e estampas duráveis</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[#FF6D00] shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-xs font-bold text-white block">Atendimento Direto no WhatsApp</strong>
                <span className="text-[11px] text-slate-400">Tire dúvidas e compre em minutos</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Category Filter Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 font-medium">
            Exibindo <strong>{filteredProducts.length}</strong> produtos oficiais
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const currentSize = selectedSizes[product.id] || product.defaultSize;

            return (
              <div
                key={product.id}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-slate-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Product Card Top: Image with Badge */}
                <div>
                  <div className="relative aspect-square w-full bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden cursor-pointer"
                    onClick={() => setActiveModalProduct(product)}
                  >
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold tracking-wide uppercase shadow-2xs z-10">
                        {product.badge}
                      </span>
                    )}

                    <span className="absolute top-3 right-3 text-[10px] font-bold text-slate-500 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-200 z-10">
                      {product.category}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 
                        onClick={() => setActiveModalProduct(product)}
                        className="text-sm font-bold text-slate-900 leading-snug group-hover:text-[#FF6D00] transition-colors line-clamp-2 cursor-pointer"
                        title={product.name}
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Interactive Size Selector */}
                    {product.sizes && product.sizes.length > 1 && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                          Tamanho: <strong className="text-slate-900">{currentSize}</strong>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSelectSize(product.id, size)}
                              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                                currentSize === size
                                  ? 'bg-[#FF6D00] text-white shadow-2xs'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Price Block */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xs font-bold text-slate-500">R$</span>
                        <span className="text-2xl font-black text-slate-900 tracking-tight">
                          {product.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500 block">
                        {product.installments}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Product Card Actions */}
                <div className="p-5 pt-0 space-y-2">
                  <a
                    href={getWhatsAppBuyUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                    title="Comprar produto agora"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Comprar pelo WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveModalProduct(product)}
                    className="w-full py-2 text-[11px] font-bold text-slate-600 hover:text-slate-900 text-center transition-colors"
                  >
                    Ver detalhes e medidas
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* 3. Fast Details Quickview Modal */}
      {activeModalProduct && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
          onClick={() => setActiveModalProduct(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              
              {/* Product Big Image */}
              <div className="bg-slate-50 p-8 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-slate-200">
                <img
                  src={activeModalProduct.image}
                  alt={activeModalProduct.name}
                  className="max-h-80 w-auto object-contain hover:scale-105 transition-transform"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase">
                      {activeModalProduct.category}
                    </span>
                    {activeModalProduct.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#FF6D00] text-[10px] font-extrabold uppercase">
                        {activeModalProduct.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {activeModalProduct.name}
                  </h3>

                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-xs font-bold text-slate-500">R$</span>
                    <span className="text-3xl font-black text-slate-900 tracking-tight">
                      {activeModalProduct.price.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">
                    {activeModalProduct.installments}
                  </span>

                  <p className="text-xs text-slate-600 leading-relaxed pt-2">
                    {activeModalProduct.description}
                  </p>

                  {/* Size Selector in modal */}
                  {activeModalProduct.sizes && activeModalProduct.sizes.length > 1 && (
                    <div className="pt-2">
                      <span className="text-xs font-bold text-slate-900 block mb-1">
                        Selecione seu tamanho:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeModalProduct.sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => handleSelectSize(activeModalProduct.id, sz)}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                              (selectedSizes[activeModalProduct.id] || activeModalProduct.defaultSize) === sz
                                ? 'bg-[#FF6D00] text-white shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Product bullet specs */}
                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-900 block uppercase tracking-wider">
                      Especificações Técnicas:
                    </span>
                    {activeModalProduct.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={getWhatsAppBuyUrl(activeModalProduct)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Concluir Pedido no WhatsApp</span>
                  </a>
                  <span className="text-[10px] text-slate-400 text-center block mt-2">
                    Retirada em Santa Cruz do Sul ou entrega em domicílio.
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default StorePage;