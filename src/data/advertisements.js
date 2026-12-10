export const ADVERTISEMENTS = {
  topBillboard: {
    id: 'top-billboard-1',
    advertiserId: 'heilige-pocket',
    internalUrl: '/anunciante/heilige-pocket',
    sponsor: 'Cervejaria Heilige',
    tagline: 'A Cerveja Mais Premiada de Santa Cruz do Sul',
    title: 'Visite o Heilige Pocket Pub no Centro: Chopp Fresco & Gastronomia Alemã',
    ctaText: 'Ver Cardápio & Página do Estabelecimento',
    ctaUrl: 'https://heilige.com.br',
    whatsapp: '5551999154422',
    whatsappMessage: 'Olá! Encontrei a Heilige no Portal de Santa Cruz e gostaria de informações sobre mesas e chopes.',
    badge: 'Patrocinador Master',
    bgGradient: 'from-amber-950/90 via-slate-900 to-amber-900/80',
    borderColor: 'border-amber-500/40',
    logo: './logos/heilige-logo.svg',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop',
    impressions: '124.500+',
    ctr: '4.8%'
  },
  inFeedNative: [
    {
      id: 'native-ad-1',
      advertiserId: 'sicredi-vale',
      internalUrl: '/anunciante/sicredi-vale',
      sponsor: 'Sicredi Vale do Rio Pardo',
      category: 'Finanças & Negócios',
      badge: 'Parceiro Oficial',
      title: 'Com o Sicredi, você tem cashback em ingressos e vantagens exclusivas',
      description: 'Abra sua conta pelo app em 3 minutos e garanta benefícios em toda a rede cultural e gastronômica de Santa Cruz do Sul.',
      ctaText: 'Conhecer Soluções & WhatsApp',
      ctaUrl: 'https://sicredi.com.br',
      whatsapp: '555137198000',
      whatsappMessage: 'Olá! Vim pelo Portal de Eventos de Santa Cruz e gostaria de conhecer as vantagens e soluções do Sicredi.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop',
      accentColor: 'from-emerald-600 to-teal-800'
    },
    {
      id: 'native-ad-2',
      advertiserId: 'hotel-aguas-claras',
      internalUrl: '/anunciante/hotel-aguas-claras',
      sponsor: 'Hotel & Spa Águas Claras Santa Cruz',
      category: 'Hospedagem & Conforto',
      badge: 'Hospede-se Bem',
      title: 'Hospedagem Premium no Centro durante a Oktoberfest e Grandes Eventos',
      description: 'Café colonial farto, piscina aquecida e a 5 minutos a pé do Parque da Oktoberfest. Faça sua reserva antecipada com tarifa especial.',
      ctaText: 'Ver Quartos & Reservar via WhatsApp',
      ctaUrl: 'https://hotelaguasclaras.com.br',
      whatsapp: '5551999187000',
      whatsappMessage: 'Olá! Gostaria de consultar tarifas e disponibilidade no Hotel Águas Claras pelo Portal de Santa Cruz.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
      accentColor: 'from-sky-600 to-indigo-800'
    }
  ],
  sidebarAd: {
    id: 'sidebar-ad-1',
    internalUrl: '/anuncie',
    sponsor: 'Respira Comunicação',
    tagline: 'Agência Head do Projeto',
    title: 'Sua marca em destaque para milhares de pessoas que buscam o que fazer na cidade',
    description: 'Anuncie nos formatos mais nobres do portal de eventos oficial de Santa Cruz do Sul com gestão estratégica de tráfego e métricas em tempo real.',
    ctaText: 'Falar com Atendimento Respira',
    ctaUrl: 'https://respiracomunicacao.com.br',
    whatsapp: '5551999999999',
    whatsappMessage: 'Olá! Gostaria de informações sobre os planos de anúncio no Portal de Eventos de Santa Cruz.',
    badge: 'Mídia Kit 2026'
  },
  mediaKitTiers: [
    {
      name: 'Página Exclusiva do Estabelecimento',
      price: 'R$ 890',
      period: '/ano',
      popular: true,
      description: 'Página dedicada e permanente para o seu bar, restaurante ou hotel no portal, com logotipo oficial, tour em vídeo interno e conversão direta no WhatsApp.',
      features: [
        'Página própria exclusiva (ex: portal/anunciante/seu-local)',
        'Logotipo oficial da sua empresa em destaque no cabeçalho',
        'Vídeo Tour interno institucional com reprodução instantânea',
        'Galeria de fotos em alta resolução do seu espaço e pratos',
        'Botão direto de WhatsApp para reservas e pedidos',
        'Cardápio/Serviços com preços e destaques da casa',
        'Selo Oficial de Estabelecimento Verificado pela Respira',
        'Presença no Guia Permanente "Onde Comer & Ir"'
      ]
    },
    {
      name: 'Plano Master / Billboard',
      price: 'R$ 2.490',
      period: '/mês',
      popular: false,
      description: 'Visibilidade máxima com Super Billboard no topo de todas as páginas, logo no player de vídeos e selo de apresentador oficial.',
      features: [
        'Super Billboard Topo (Desktop e Mobile)',
        'Página Exclusiva de Estabelecimento inclusa',
        'Selo "Apresentador Oficial" no cabeçalho e rodapé',
        '3 Artigos publieditoriais no Blog por mês',
        'Card de Anúncio Nativo fixo no Feed de eventos',
        'Relatório mensal de impressões, cliques e conversões',
        'Criação das peças pela equipe de design da Respira'
      ]
    },
    {
      name: 'Plano Destaque Categoria',
      price: 'R$ 1.290',
      period: '/mês',
      popular: false,
      description: 'Ideal para bares, cervejarias, hotéis e restaurantes que desejam dominar uma categoria específica da cidade.',
      features: [
        'Banner em destaque na categoria escolhida (ex: Gastronomia)',
        'Página Exclusiva de Estabelecimento inclusa',
        '1 Card Nativo no feed intercalado de eventos',
        'Presença no Guia Permanente de Onde Comer ou O que Fazer',
        'Link direto para WhatsApp e cardápio online',
        'Relatório quinzenal de desempenho'
      ]
    },
    {
      name: 'Impulsionamento Pontual de Evento',
      price: 'R$ 490',
      period: '/evento',
      popular: false,
      description: 'Para produtores culturais e casas de shows que precisam lotar um evento nos próximos 15 dias.',
      features: [
        'Destaque no carrossel Hero da página inicial por 10 dias',
        'Disparo em destaque na Newsletter semanal para 12.000 inscritos',
        'Story com link nos perfis sociais integrados ao portal',
        'Botão direto de compra de ingressos com tracking UTM'
      ]
    }
  ]
};
