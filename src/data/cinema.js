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
    id: 'lilo-e-stitch',
    title: 'Lilo & Stitch',
    originalTitle: 'Lilo & Stitch (Live-Action)',
    director: 'Dean Fleischer Camp',
    cast: 'Maia Kealoha, Chris Sanders, Zach Galifianakis, Sydney Agudong, Billy Magnussen',
    genre: 'Aventura / Família / Fantasia',
    duration: '1h 48min',
    rating: 'L',
    ratingColor: 'bg-emerald-500 text-white',
    synopsis: 'A emocionante jornada de uma garotinha havaiana órfã chamada Lilo e seu incomum animal de estimação, Stitch — uma criatura alienígena geneticamente modificada que escapou para a Terra. Juntos, eles descobrem a força inquebrável do Ohana: família significa nunca abandonar ou esquecer.',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: '7Ym_FhB5t4c',
    status: 'Em Cartaz',
    badge: 'Maior Bilheteria do Ano',
    tag: 'Fenômeno Família',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 1 VIP',
        sessions: [
          { time: '14:00', format: '3D Dublado', price: 'R$ 34,00' },
          { time: '16:30', format: '2D Dublado', price: 'R$ 30,00' },
          { time: '19:00', format: '2D Dublado', price: 'R$ 32,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 1 Stadium 4K',
        sessions: [
          { time: '14:30', format: '2D Dublado', price: 'R$ 28,00' },
          { time: '17:15', format: '3D Dublado', price: 'R$ 32,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'como-treinar-o-seu-dragao',
    title: 'Como Treinar o Seu Dragão',
    originalTitle: 'How to Train Your Dragon (Live-Action)',
    director: 'Dean DeBlois',
    cast: 'Mason Thames, Nico Parker, Gerard Butler, Nick Frost, Julian Dennison',
    genre: 'Aventura Épica / Fantasia / Ação',
    duration: '2h 05min',
    rating: '10',
    ratingColor: 'bg-blue-500 text-white',
    synopsis: 'Na mítica ilha de Berk, onde vikings e dragões são inimigos jurados há gerações, o jovem Soluço desafia séculos de tradição ao resgatar e fazer amizade com Banguela, o temível dragão Fúria da Noite. Uma recriação live-action grandiosa e emocionante com efeitos visuais revolucionários.',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'fJ9rUzIMcZQ',
    status: 'Em Cartaz',
    badge: 'Superprodução Épica',
    tag: 'Efeitos Visuais 3D',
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
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 2 Stadium',
        sessions: [
          { time: '16:00', format: '2D Dublado', price: 'R$ 30,00' },
          { time: '19:45', format: '3D Dublado', price: 'R$ 34,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'superman-2025',
    title: 'Superman',
    originalTitle: 'Superman (DC Studios)',
    director: 'James Gunn',
    cast: 'David Corenswet, Rachel Brosnahan, Nicholas Hoult, Edi Gathegi, Nathan Fillion, Skyler Gisondo',
    genre: 'Ação / Super-Herói / Ficção Científica',
    duration: '2h 15min',
    rating: '12',
    ratingColor: 'bg-amber-500 text-slate-950',
    synopsis: 'Clark Kent busca conciliar sua herança extraterrestre de Krypton com sua criação humana no interior do Kansas. Guiado pela verdade, justiça e bondade em um mundo cínico, Superman precisa enfrentar os esquemas maquiavélicos de Lex Luthor e restabelecer a esperança na humanidade.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'jNQXAC9IVRw',
    status: 'Em Cartaz',
    badge: 'Nova Era DC Studios',
    tag: 'Blockbuster Global',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 1 VIP',
        sessions: [
          { time: '15:30', format: '3D Dublado', price: 'R$ 36,00' },
          { time: '18:30', format: '2D Dublado', price: 'R$ 34,00' },
          { time: '21:30', format: '2D Legendado', price: 'R$ 38,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 1 Stadium 4K',
        sessions: [
          { time: '18:00', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '20:45', format: '2D Legendado', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'um-filme-minecraft',
    title: 'Um Filme Minecraft',
    originalTitle: 'A Minecraft Movie',
    director: 'Jared Hess',
    cast: 'Jack Black, Jason Momoa, Emma Myers, Danielle Brooks, Jennifer Coolidge, Sebastian Eugene Hansen',
    genre: 'Aventura / Fantasia / Comédia',
    duration: '1h 45min',
    rating: '10',
    ratingColor: 'bg-blue-500 text-white',
    synopsis: 'Quatro desajustados são repentinamente puxados através de um portal misterioso direto para o Overworld: um bizarro e cúbico país das maravilhas que prospera com a imaginação. Para voltar para casa, eles precisarão dominar este mundo enquanto embarcam em uma jornada mágica com o lendário construtor Steve.',
    poster: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: '7wtfhZwyrcc',
    status: 'Em Cartaz',
    badge: 'Fenômeno da Cultura Pop',
    tag: 'Sucesso Infanto-Juvenil',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 3 3D',
        sessions: [
          { time: '14:15', format: '2D Dublado', price: 'R$ 30,00' },
          { time: '16:45', format: '3D Dublado', price: 'R$ 34,00' },
          { time: '19:15', format: '2D Dublado', price: 'R$ 32,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 2 Stadium',
        sessions: [
          { time: '15:00', format: '2D Dublado', price: 'R$ 28,00' },
          { time: '17:30', format: '2D Dublado', price: 'R$ 30,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'o-agente-secreto',
    title: 'O Agente Secreto',
    originalTitle: 'O Agente Secreto',
    director: 'Kleber Mendonça Filho',
    cast: 'Wagner Moura, Maria Fernanda Cândido, Gabriel Leone, Alice Carvalho, Hermila Guedes',
    genre: 'Suspense Político / Drama / Histórico',
    duration: '2h 22min',
    rating: '16',
    ratingColor: 'bg-red-500 text-white',
    synopsis: 'Recife, 1977. Marcelo, um respeitado professor universitário fugindo de um passado misterioso em São Paulo, chega à capital pernambucana em busca de refúgio durante o Carnaval, mas logo se vê imerso em uma rede tensa de espionagem, vigilância e conspirações da época da ditadura. Fenômeno de crítica e maior bilheteria nacional do ano.',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'jNQXAC9IVRw',
    status: 'Em Cartaz',
    badge: 'Destaque Premiado Nacional',
    tag: 'Cinema Brasileiro',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 1 VIP',
        sessions: [
          { time: '17:45', format: '2D Nacional', price: 'R$ 36,00' },
          { time: '20:30', format: '2D Nacional', price: 'R$ 38,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 1 Stadium 4K',
        sessions: [
          { time: '18:15', format: '2D Nacional', price: 'R$ 32,00' },
          { time: '21:00', format: '2D Nacional', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'f1-o-filme',
    title: 'F1: O Filme',
    originalTitle: 'F1',
    director: 'Joseph Kosinski',
    cast: 'Brad Pitt, Damson Idris, Kerry Condon, Javier Bardem, Tobias Menzies, Sarah Niles',
    genre: 'Ação / Drama Esportivo / Alta Velocidade',
    duration: '2h 18min',
    rating: '12',
    ratingColor: 'bg-amber-500 text-slate-950',
    synopsis: 'Sonny Hayes (Brad Pitt), um lendário piloto aposentado da Fórmula 1 após um acidente catastrófico na década de 1990, é convencido a voltar às pistas pelo dono de uma escuderia em crise para ser o mentor de um jovem prodígio audacioso. Filmado em GPs reais da Fórmula 1 com imersão sem precedentes.',
    poster: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'fJ9rUzIMcZQ',
    status: 'Em Cartaz',
    badge: 'Velocidade Pura nas Pistas',
    tag: 'Som Dolby Atmos',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 2 Dolby 7.1',
        sessions: [
          { time: '16:15', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '19:30', format: '2D Legendado', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      }
    ]
  },
  {
    id: 'quarteto-fantastico',
    title: 'Quarteto Fantástico: Primeiros Passos',
    originalTitle: 'The Fantastic Four: First Steps',
    director: 'Matt Shakman',
    cast: 'Pedro Pascal, Vanessa Kirby, Joseph Quinn, Ebon Moss-Bachrach, Ralph Ineson, Julia Garner',
    genre: 'Ação / Aventura / Ficção Científica',
    duration: '2h 10min',
    rating: '12',
    ratingColor: 'bg-amber-500 text-slate-950',
    synopsis: 'Ambientado em uma vibrante Nova York retrofuturista dos anos 1960, a primeira família da Marvel precisa unir suas novas habilidades extraordinárias para proteger a Terra da iminente chegada do devorador de mundos Galactus e de seu enigmático arauto, o Surfista Prateado.',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: '7wtfhZwyrcc',
    status: 'Em Cartaz',
    badge: 'Marvel Studios • Nova Fase',
    tag: 'Ficção Cósmica',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 3 3D',
        sessions: [
          { time: '15:00', format: '3D Dublado', price: 'R$ 34,00' },
          { time: '18:00', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '20:45', format: '2D Legendado', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 1 Stadium 4K',
        sessions: [
          { time: '17:00', format: '3D Dublado', price: 'R$ 32,00' },
          { time: '20:00', format: '2D Dublado', price: 'R$ 30,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  },
  {
    id: 'invocacao-do-mal-4',
    title: 'Invocação do Mal 4: O Último Ritual',
    originalTitle: 'The Conjuring: Last Rites',
    director: 'Michael Chaves',
    cast: 'Patrick Wilson, Vera Farmiga, Ben Hardy, Mia Tomlinson',
    genre: 'Terror Sobrenatural / Mistério / Suspense',
    duration: '1h 56min',
    rating: '16',
    ratingColor: 'bg-red-500 text-white',
    synopsis: 'O capítulo final da mais aclamada franquia de terror dos cinemas modernos. Ed e Lorraine Warren assumem seu último e mais aterrorizante caso de investigação paranormal, enfrentando forças demoníacas ancestrais ligadas a um ritual macabro que colocará à prova o limite de sua fé e proteção familiar.',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    trailerYoutubeId: 'jNQXAC9IVRw',
    status: 'Em Cartaz',
    badge: 'Capítulo Final da Franquia',
    tag: 'Terror nos Cinemas',
    cinemas: [
      {
        cinemaId: 'cine-max-shopping',
        cinemaName: 'Cine Max Shopping Santa Cruz',
        room: 'Sala 2 Dolby 7.1',
        sessions: [
          { time: '19:15', format: '2D Dublado', price: 'R$ 32,00' },
          { time: '21:45', format: '2D Legendado', price: 'R$ 36,00' }
        ],
        bookingUrl: 'https://www.cinemaxshopping.com.br'
      },
      {
        cinemaId: 'cine-santa-cruz',
        cinemaName: 'Cine Santa Cruz',
        room: 'Sala 2 Stadium',
        sessions: [
          { time: '20:30', format: '2D Dublado', price: 'R$ 30,00' }
        ],
        bookingUrl: 'https://shoppingsantacruz.com.br/cinema'
      }
    ]
  }
];
