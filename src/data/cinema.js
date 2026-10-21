export const CINEMAS = [
  {
    id: 'cine-max-shopping',
    name: 'Cine Max Shopping Santa Cruz',
    shortName: 'Cine Max Shopping',
    mall: 'Max Shopping Center',
    address: 'Rua Sete de Setembro, 36 / Rua Marechal Deodoro, 555 - Centro',
    city: 'Santa Cruz do Sul - RS',
    phone: '(51) 3715-6000',
    website: 'https://www.cinemaxshopping.com.br',
    ticketUrl: 'https://www.ingresso.com/cinema/santa-cruz-do-sul/cine-max-shopping',
    rooms: '3 Salas Digitais (3D RealD e Som Dolby Digital 7.1)',
    features: ['Poltronas Reclináveis Premium', 'Bomboniere Completa', 'Estacionamento no Shopping', 'Acesso PCD'],
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'cine-santa-cruz',
    name: 'Cine Santa Cruz (Shopping Santa Cruz)',
    shortName: 'Cine Santa Cruz',
    mall: 'Shopping Santa Cruz',
    address: 'Rua Marechal Deodoro, 555 - Centro, Santa Cruz do Sul - RS',
    city: 'Santa Cruz do Sul - RS',
    phone: '(51) 3719-5000',
    website: 'https://shoppingsantacruz.com.br/cinema',
    ticketUrl: 'https://shoppingsantacruz.com.br/cinema',
    rooms: '2 Salas Stadium com Projeção a Laser 4K',
    features: ['Projeção Laser 4K Ultra HD', 'Som Surround 7.1', 'Combo Pipoca Artesanal', 'Ar Condicionado Central'],
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop'
  }
];

export const MOVIES = [
  {
    id: 'ainda-estou-aqui',
    title: 'Ainda Estou Aqui',
    originalTitle: 'I\'m Still Here',
    director: 'Walter Salles',
    cast: 'Fernanda Torres, Selton Mello, Fernanda Montenegro',
    genre: 'Drama Histórico / Biografia',
    duration: '2h 15min',
    rating: '14',
    ratingColor: 'bg-amber-500 text-slate-950',
    synopsis: 'No início dos anos 1970, o Brasil enfrenta o endurecimento da ditadura militar. No Rio de Janeiro, a família Paiva precisa se reinventar após o desaparecimento do ex-deputado Rubens Paiva, liderada pela coragem inabalável de Eunice Paiva. Aclamado no Festival de Veneza.',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'jNQXAC9IVRw',
    status: 'Em Cartaz',
    badge: 'Destaque Nacional Premiado',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 1 VIP',
        sessions: [
          { time: '16:00', format: '2D Nacional', price: 'R$ 32,00' },
          { time: '18:45', format: '2D Nacional', price: 'R$ 36,00' },
          { time: '21:15', format: '2D Nacional', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 2 Stadium',
        sessions: [
          { time: '17:30', format: '2D Digital', price: 'R$ 30,00' },
          { time: '20:15', format: '2D Digital', price: 'R$ 34,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'gladiador-2',
    title: 'Gladiador II',
    originalTitle: 'Gladiator II',
    director: 'Ridley Scott',
    cast: 'Paul Mescal, Pedro Pascal, Denzel Washington',
    genre: 'Ação / Épico / Aventura',
    duration: '2h 28min',
    rating: '16',
    ratingColor: 'bg-rose-600 text-white',
    synopsis: 'Anos após testemunhar a morte do herói Maximus, Lucius é forçado a entrar no Coliseu depois que sua terra natal é conquistada pelos imperadores tiranos que agora governam Roma com punho de ferro.',
    poster: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'fJ9rUzIMcZQ',
    status: 'Em Cartaz',
    badge: 'Superprodução Épica',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 2 Dolby 7.1',
        sessions: [
          { time: '15:15', format: '3D Dublado', price: 'R$ 34,00' },
          { time: '18:15', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '21:00', format: '2D Legendado', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      }
    ]
  },
  {
    id: 'wicked',
    title: 'Wicked: Parte 1',
    originalTitle: 'Wicked',
    director: 'Jon M. Chu',
    cast: 'Cynthia Erivo, Ariana Grande, Jeff Goldblum',
    genre: 'Musical / Fantasia / Família',
    duration: '2h 40min',
    rating: '10',
    ratingColor: 'bg-blue-500 text-white',
    synopsis: 'A história não contada das bruxas de Oz. Elphaba, uma jovem incompreendida por sua pele verde incomum, e Glinda, uma garota popular e privilegiada, tornam-se amigas improváveis na Universidade de Shiz antes de seus destinos divergirem.',
    poster: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: '7wtfhZwyrcc',
    status: 'Em Cartaz',
    badge: 'Musical do Ano',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 3',
        sessions: [
          { time: '14:30', format: '2D Dublado', price: 'R$ 30,00' },
          { time: '17:40', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '20:45', format: '2D Legendado', price: 'R$ 34,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 1 Stadium',
        sessions: [
          { time: '15:00', format: '3D Dublado', price: 'R$ 32,00' },
          { time: '18:00', format: '2D Dublado', price: 'R$ 30,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'rob-selvagem',
    title: 'Robô Selvagem',
    originalTitle: 'The Wild Robot',
    director: 'Chris Sanders',
    cast: 'Lupita Nyong\'o, Pedro Pascal, Kit Connor',
    genre: 'Animação / Aventura / Família',
    duration: '1h 42min',
    rating: 'Livre',
    ratingColor: 'bg-emerald-600 text-white',
    synopsis: 'Um robô náufrago em uma ilha desabitada precisa aprender a se adaptar aos arredores hostis, construindo relacionamentos com os animais nativos e tornando-se a mãe adotiva de um filhote de ganso órfão.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'jNQXAC9IVRw',
    status: 'Em Cartaz',
    badge: 'Animação Favorita da Família',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 1 VIP',
        sessions: [
          { time: '13:45', format: '2D Dublado', price: 'R$ 28,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 2 Stadium',
        sessions: [
          { time: '14:00', format: '2D Dublado', price: 'R$ 26,00' },
          { time: '15:45', format: '2D Dublado', price: 'R$ 28,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  }
];
