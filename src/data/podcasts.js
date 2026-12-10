export const PODCAST_SHOW = {
  title: 'Podcast Hoje Eu Vou',
  tagline: 'Os bastidores dos eventos, roteiros e histórias de Santa Cruz do Sul, Vera Cruz e Região',
  host: 'Produção e Curadoria Oficial: Agência Respira Comunicação',
  description: 'Toda semana um novo episódio conectando você aos bastidores dos grandes shows, festivais, roteiro do Lago Dourado, novidades de Vera Cruz e a vida cultural do Vale do Rio Pardo. Conversas descontraídas com quem faz a nossa região acontecer.',
  coverImage: './hoje-eu-vou-logo.png',
  stats: {
    episodes: 5,
    listeners: '14.8k+',
    rating: '5.0'
  },
  platforms: [
    { name: 'Spotify', url: 'https://spotify.com' },
    { name: 'Apple Podcasts', url: 'https://apple.com/podcasts' },
    { name: 'YouTube Music', url: 'https://youtube.com' },
    { name: 'Deezer', url: 'https://deezer.com' }
  ]
};

export const PODCAST_EPISODES = [
  {
    id: 'ep-05-oktoberfest-bastidores',
    number: '01',
    title: 'A reinvenção da Oktoberfest de Santa Cruz',
    summary: 'Mergulhe no planejamento da maior festa alemã do RS! Entrevistamos a coordenação geral dos pavilhões, as soberanas eleitas e mestres cervejeiros para revelar novidades, horários dos shows e o que você não pode perder.',
    date: '15 de Outubro de 2026',
    duration: '07 min',
    guests: 'Coordenação da Assemp & Mestres Cervejeiros Locais',
    city: 'Santa Cruz do Sul',
    category: 'Oktoberfest & Shows',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    audioUrl: './podcasts/a-reinvencao-da-oktoberfest-de-santa-cruz.mp3',
    mediaType: 'audio',
    mediaFormat: 'mp3',
    youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'Estrutura inédita da Arena de Shows Nacionais',
      'Mais de 40 estilos de chopp artesanal e industrial',
      'Desfiles alegóricos no Túnel Verde',
      'Segurança e acessibilidade no Parque da Oktoberfest'
    ],
    isFeatured: true
  },
  {
    id: 'ep-engenharia-invisivel-oktoberfest',
    number: '02',
    title: 'A engenharia invisível da Oktoberfest',
    summary: 'Os bastidores de infraestrutura, logística, operação de palco e organização que fazem a maior festa alemã do RS acontecer todos os anos.',
    date: '20 de Outubro de 2026',
    duration: '06 min',
    guests: 'Equipe Técnica e Organização da Oktoberfest',
    city: 'Santa Cruz do Sul',
    category: 'Oktoberfest & Bastidores',
    coverImage: 'https://images.unsplash.com/photo-1575444758702-4a6b9222336e?q=80&w=800&auto=format&fit=crop',
    audioUrl: './podcasts/a-engenharia-invisivel-da-oktoberfest.mp3',
    mediaType: 'audio',
    mediaFormat: 'mp3',
    youtubeUrl: '',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'Planejamento operacional do Parque da Oktoberfest',
      'Logística de abastecimento, segurança e energia',
      'Montagem da arena de shows e pavilhões típicos'
    ],
    isFeatured: true
  },
  {
    id: 'ep-04-lago-dourado-fenomeno',
    number: '04',
    title: 'O Fenômeno do Lago Dourado: Como a Pista de 6km se Tornou o Ponto de Encontro do Pôr do Sol',
    summary: 'A história e a transformação do Lago Dourado no principal cartão-postal esportivo e familiar do Vale do Rio Pardo. Dicas de ciclismo, corrida e como aproveitar o melhor pôr do sol da região.',
    date: '02 de Outubro de 2026',
    duration: '36 min',
    guests: 'Lideranças de Grupos de Ciclismo & Secretaria de Esporte',
    city: 'Santa Cruz do Sul',
    category: 'Roteiros & Lazer',
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'Pista sinalizada de 6 km e sua manutenção',
      'Roda de chimarrão e encontro comunitário nos finais de semana',
      'Dicas para quem quer começar a pedalar ou caminhar',
      'Planos de melhorias e novas atrações ao redor da represa'
    ],
    isFeatured: true
  },
  {
    id: 'ep-03-vera-cruz-feira-da-producao',
    number: '03',
    title: 'Vera Cruz em Pauta: A Força da Feira da Produção e o Roteiro das Cascatas',
    summary: 'Conversamos com os idealizadores da 15ª Feira da Produção de Vera Cruz sobre as famosas cucas coloniais, o fortalecimento da agroindústria e o potencial turístico da Cascata da Ferraz.',
    date: '24 de Setembro de 2026',
    duration: '42 min',
    guests: 'Produtores de Vera Cruz & Guias de Ecoturismo de Ferraz',
    city: 'Vera Cruz',
    category: 'Região & Ecoturismo',
    coverImage: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=800&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'Segredos das cucas premiadas de Vera Cruz',
      'As cachoeiras e trilhas ecológicas de Ferraz',
      'Atrações culturais e musicais na Praça José Bonifácio',
      'Integração de lazer entre Vera Cruz e Santa Cruz'
    ],
    isFeatured: false
  },
  {
    id: 'ep-02-cervejarias-artesanais-rota',
    number: '02',
    title: 'Cultura Cervejeira do Vale: O Segredo das Cervejarias Premiadas de Santa Cruz',
    summary: 'Como Santa Cruz do Sul se consolidou como polo de cervejas artesanais premiadas internacionalmente. Um papo com mestres cervejeiros da Heilige e Hunsrück sobre novos lançamentos e gastronomia.',
    date: '10 de Setembro de 2026',
    duration: '51 min',
    guests: 'Mestres Cervejeiros da Heilige & Hunsrück Taproom',
    city: 'Santa Cruz do Sul',
    category: 'Gastronomia & Cerveja',
    coverImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'A premiação no World Beer Cup e festivais nacionais',
      'Harmonização de chopp artesanal com queijos e charcutaria colonial',
      'O conceito de pocket pub e taproom na cidade',
      'Os estilos preferidos do público do Vale do Rio Pardo'
    ],
    isFeatured: false
  },
  {
    id: 'ep-01-festival-cinema-santa-cruz',
    number: '01',
    title: 'A Cena Cultural de Santa Cruz: Do Festival de Cinema no Mauá aos Rolês Gratuitos',
    summary: 'No episódio de estreia, discutimos o protagonismo do Festival Santa Cruz de Cinema no Teatro Mauá, a programação dos cinemas locais e a vibração dos domingos de rua aberta no Túnel Verde.',
    date: '28 de Agosto de 2026',
    duration: '39 min',
    guests: 'Curadores do Festival de Cinema & Produtores Culturais Independentes',
    city: 'Santa Cruz do Sul',
    category: 'Cinema & Cultura',
    coverImage: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    youtubeUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    spotifyUrl: 'https://open.spotify.com',
    topics: [
      'A evolução do Festival de Cinema de Santa Cruz',
      'Mostra de filmes nacionais e debate com grandes atores',
      'Como valorizar artistas locais e grupos de teatro',
      'A importância de espaços como o Túnel Verde para a convivência'
    ],
    isFeatured: false
  }
];
