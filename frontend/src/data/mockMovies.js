const createShowtimes = (movieId, friday, saturday, sunday) => {
  const days = [
    ['Viernes', friday],
    ['Sábado', saturday],
    ['Domingo', sunday],
  ]

  return days.flatMap(([day, times], dayIndex) =>
    times.map((time, timeIndex) => ({
      id: movieId * 100 + dayIndex * 10 + timeIndex + 1,
      day,
      time,
      room: `Sala ${(timeIndex % 3) + 1}`,
      format: timeIndex % 2 === 0 ? '2D' : '3D',
      price: timeIndex % 2 === 0 ? 70 : 90,
    })),
  )
}

const movieCatalog = [
  {
    id: 1,
    slug: 'la-era-de-hielo-mundo-de-lava',
    title: 'La Era de Hielo: Mundo de Lava',
    tagline: 'El frío y el fuego chocan en una aventura prehistórica.',
    rating: 'AA',
    duration: 102,
    genre: ['Animación'],
    synopsis:
      'Cuando una erupción volcánica amenaza con derretir su mundo helado, la manada más querida del cine emprende una carrera contra el tiempo para encontrar un nuevo hogar y salvar a quienes más quiere.',
    poster: '/posters/La_era_de_hielo_Mundo_de_lava-Poster.webp',
    releaseDate: '2027-01-28',
    backdropColor: 'from-orange-700 via-slate-900 to-slate-950',
    director: 'Carlos Saldanha',
    cast: ['Ray Romano', 'John Leguizamo', 'Denis Leary', 'Queen Latifah', 'Simon Pegg'],
    formats: ['2D', '3D'],
    featured: true,
    showtimes: createShowtimes(
      1,
      ['13:00', '15:30', '18:00'],
      ['12:00', '14:30', '17:00'],
      ['12:30', '15:00', '17:30'],
    ),
  },
  {
    id: 2,
    slug: 'avengers-secret-wars',
    title: 'Avengers: Secret Wars',
    tagline: 'El multiverso se enfrenta a su batalla final.',
    rating: 'B',
    duration: 165,
    genre: ['Acción', 'Sci-Fi'],
    synopsis:
      'Los héroes más poderosos de la Tierra se reúnen para enfrentar una amenaza capaz de reescribir la realidad y poner a prueba todos los universos conocidos.',
    poster: '/posters/Avengers Secret Wars.jpg',
    releaseDate: '2027-05-07',
    backdropColor: 'from-crimson-900 via-slate-900 to-slate-950',
    director: 'Anthony y Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Hemsworth', 'Pedro Pascal', 'Vanessa Kirby'],
    formats: ['2D', '3D'],
    featured: false,
    showtimes: createShowtimes(
      2,
      ['14:00', '17:30', '21:00'],
      ['13:30', '17:00', '20:30'],
      ['13:30', '17:00', '20:00'],
    ),
  },
  {
    id: 3,
    slug: 'shrek-5',
    title: 'Shrek 5',
    tagline: 'El ogro más famoso vuelve a su pantano.',
    rating: 'AA',
    duration: 98,
    genre: ['Animación', 'Comedia'],
    synopsis:
      'Shrek, Fiona y sus amigos regresan a una nueva aventura llena de humor, magia y personajes entrañables que cambiarán el rumbo del reino para siempre.',
    poster: '/posters/P_ster_Shrek_5.webp',
    releaseDate: '2027-06-30',
    backdropColor: 'from-emerald-800 via-slate-900 to-slate-950',
    director: 'Walt Dohrn',
    cast: ['Mike Myers', 'Eddie Murphy', 'Cameron Diaz', 'Zendaya'],
    formats: ['2D', '3D'],
    featured: false,
    showtimes: createShowtimes(
      3,
      ['12:30', '15:00', '17:30'],
      ['12:00', '14:30', '17:00'],
      ['12:00', '14:30', '17:00'],
    ),
  },
  {
    id: 4,
    slug: 'the-batman-parte-2',
    title: 'The Batman: Parte II',
    tagline: 'Gotham nunca ha estado tan oscura.',
    rating: 'B15',
    duration: 158,
    genre: ['Acción', 'Crimen'],
    synopsis:
      'Batman continúa su lucha contra el crimen en una Gotham sumida en el caos, mientras un nuevo enemigo pone a prueba su determinación y sus propios límites.',
    poster: '/posters/the-batman-part-ii.webp',
    releaseDate: '2027-10-01',
    backdropColor: 'from-slate-800 via-slate-900 to-slate-950',
    director: 'Matt Reeves',
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Jeffrey Wright', 'Andy Serkis', 'Colin Farrell'],
    formats: ['2D'],
    featured: false,
    showtimes: createShowtimes(
      4,
      ['15:30', '19:00', '22:00'],
      ['14:30', '18:00', '21:30'],
      ['14:30', '18:00', '21:00'],
    ),
  },
  {
    id: 5,
    slug: 'spider-man-beyond-the-spider-verse',
    title: 'Spider-Man: Beyond the Spider-Verse',
    tagline: 'Su viaje por el multiverso llega a su destino.',
    rating: 'A',
    duration: 135,
    genre: ['Animación'],
    synopsis:
      'Miles Morales se enfrenta a su prueba más difícil mientras intenta proteger a las personas que ama y encontrar su propio camino como Spider-Man.',
    poster: '/posters/SpiderMan Beyond the SpiderVerse.jpg',
    releaseDate: '2027-06-04',
    backdropColor: 'from-indigo-900 via-slate-900 to-slate-950',
    director: 'Bob Persichetti y Justin K. Thompson',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac', 'Jake Johnson'],
    formats: ['2D', '3D'],
    featured: false,
    showtimes: createShowtimes(
      5,
      ['13:30', '16:30', '19:30'],
      ['12:30', '15:30', '18:30'],
      ['12:30', '15:30', '18:30'],
    ),
  },
  {
    id: 6,
    slug: 'sonic-4-la-pelicula',
    title: 'Sonic 4: La Película',
    tagline: 'La velocidad nunca fue tan divertida.',
    rating: 'A',
    duration: 112,
    genre: ['Aventura'],
    synopsis:
      'Sonic regresa con una nueva misión para detener a un villano decidido a dominar el mundo, acompañado por sus mejores amigos y un equipo que crece con cada desafío.',
    poster: '/posters/Sonic 4 La Película.jpg',
    releaseDate: '2027-03-19',
    backdropColor: 'from-blue-800 via-slate-900 to-slate-950',
    director: 'Jeff Fowler',
    cast: ['Ben Schwartz', 'Jim Carrey', 'Idris Elba', 'Keanu Reeves'],
    formats: ['2D'],
    featured: false,
    showtimes: createShowtimes(
      6,
      ['13:00', '15:30', '18:00'],
      ['12:00', '14:30', '17:00'],
      ['12:00', '14:30', '17:00'],
    ),
  },
  {
    id: 7,
    slug: 'frozen-3',
    title: 'Frozen III',
    tagline: 'Un nuevo invierno trae una nueva aventura.',
    rating: 'AA',
    duration: 108,
    genre: ['Animación', 'Fantasía'],
    synopsis:
      'Elsa, Anna y sus amigos viajan más allá de Arendelle para descubrir el origen de una misteriosa fuerza que amenaza con cambiar su reino.',
    poster: '/posters/Frozen III.jpg',
    releaseDate: '2027-11-24',
    backdropColor: 'from-cyan-800 via-slate-900 to-slate-950',
    director: 'Jennifer Lee y Marc Smith',
    cast: ['Idina Menzel', 'Kristen Bell', 'Josh Gad', 'Jonathan Groff'],
    formats: ['2D', '3D'],
    featured: false,
    showtimes: createShowtimes(
      7,
      ['12:30', '15:00', '17:30'],
      ['12:00', '14:30', '17:00'],
      ['12:00', '14:30', '17:00'],
    ),
  },
  {
    id: 8,
    slug: 'star-wars-starfighter',
    title: 'Star Wars: Starfighter',
    tagline: 'Una nueva generación toma los mandos.',
    rating: 'B',
    duration: 130,
    genre: ['Ciencia Ficción'],
    synopsis:
      'Una piloto rebelde y su escuadrón se embarcan en una peligrosa misión para proteger la galaxia y escribir un nuevo capítulo en la saga Star Wars.',
    poster: '/posters/Star_Wars,_Starfighter_poster.jpg',
    releaseDate: '2027-05-28',
    backdropColor: 'from-zinc-800 via-slate-900 to-slate-950',
    director: 'Shawn Levy',
    cast: ['Ryan Gosling', 'Elle Fanning', 'Mia Goth', 'Matt Smith'],
    formats: ['2D'],
    featured: false,
    showtimes: createShowtimes(
      8,
      ['14:30', '17:45', '21:00'],
      ['13:30', '17:00', '20:30'],
      ['13:30', '16:45', '20:00'],
    ),
  },
  {
    id: 9,
    slug: 'como-entrenar-a-tu-dragon-2',
    title: 'Cómo Entrenar a tu Dragón 2',
    tagline: 'El vuelo continúa.',
    rating: 'A',
    duration: 124,
    genre: ['Aventura'],
    synopsis:
      'Una nueva entrega de la amistad entre humanos y dragones, con una aventura llena de acción que llevará a sus protagonistas a descubrir un mundo desconocido.',
    poster: '/posters/Cómo Entrenar a tu Dragón 2.jpg',
    releaseDate: '2027-06-11',
    backdropColor: 'from-orange-800 via-slate-900 to-slate-950',
    director: 'Dean DeBlois',
    cast: ['Mason Thames', 'Nico Parker', 'Gerard Butler', 'Nick Frost'],
    formats: ['2D', '3D'],
    featured: false,
    showtimes: createShowtimes(
      9,
      ['13:30', '16:30', '19:30'],
      ['12:30', '15:30', '18:30'],
      ['12:30', '15:30', '18:30'],
    ),
  },
  {
    id: 10,
    slug: 'godzilla-x-kong-supernova',
    title: 'Godzilla x Kong: Supernova',
    tagline: 'Los titanes se enfrentan a una nueva amenaza.',
    rating: 'B',
    duration: 119,
    genre: ['Acción'],
    synopsis:
      'Godzilla y Kong deben unir fuerzas cuando una amenaza cósmica llega a la Tierra y pone en riesgo no solo su territorio, sino el futuro de la humanidad.',
    poster: '/posters/Godzilla x Kong Supernova.jpg',
    releaseDate: '2027-04-02',
    backdropColor: 'from-rose-900 via-slate-900 to-slate-950',
    director: 'Grant Sputore',
    cast: ['Rebecca Hall', 'Brian Tyree Henry', 'Dan Stevens', 'Kaylee Hottle'],
    formats: ['2D'],
    featured: false,
    showtimes: createShowtimes(
      10,
      ['15:00', '18:00', '21:00'],
      ['14:00', '17:00', '20:00'],
      ['14:00', '17:00', '19:45'],
    ),
  },
]

export const mockMovies = movieCatalog.map((movie) => ({
  ...movie,
  schedules: movie.showtimes,
}))

export const dulceriaCombo = [
  {
    id: 1,
    name: 'Combo Pareja',
    description: 'Combo Pareja con palomitas grandes y 2 refrescos por $145',
    summary: 'Palomitas grandes + 2 refrescos grandes.',
    price: 145,
    savings: 'Ahorra $25',
    badge: 'AHORRA $25',
    includes: ['Palomitas grandes', '2 refrescos grandes'],
    image: '/dulceria/combo-pareja.png',
    gradient: 'from-amber-500 via-orange-500 to-orange-700',
  },
  {
    id: 2,
    name: 'Combo Nachos',
    description:
      'Combo Nachos con queso cheddar, jalapeños y refresco grande por $115',
    summary: 'Nachos con queso cheddar y jalapeños + refresco grande.',
    price: 115,
    savings: 'Ahorra $15',
    badge: 'AHORRA $15',
    includes: ['Nachos con queso cheddar y jalapeños', 'Refresco grande'],
    image: '/dulceria/combo-nachos.png',
    gradient: 'from-red-600 via-crimson-700 to-crimson-900',
  },
  {
    id: 3,
    name: 'Combo Amigos',
    description:
      'Combo Amigos con 2 palomitas grandes, 3 refrescos y hot dog o nachos por $230',
    summary: '2 palomitas grandes + 3 refrescos + 1 hot dog o nachos.',
    price: 230,
    savings: 'Ahorra $40',
    badge: 'AHORRA $40',
    includes: [
      '2 palomitas grandes',
      '3 refrescos grandes',
      '1 hot dog o nachos a elección',
    ],
    image: '/dulceria/combo-amigos.png',
    gradient: 'from-cyan-500 via-sky-600 to-indigo-700',
  },
  {
    id: 4,
    name: 'Combo Individual',
    description:
      'Combo Individual con palomitas medianas y refresco mediano por $95',
    summary: 'Palomitas medianas + refresco mediano.',
    price: 95,
    savings: 'Ahorra $10',
    badge: 'AHORRA $10',
    includes: ['Palomitas medianas', 'Refresco mediano'],
    image: '/dulceria/combo-individual.png',
    gradient: 'from-emerald-500 via-green-600 to-emerald-800',
  },
  {
    id: 5,
    name: 'Combo Dulce & Icee',
    description:
      'Combo Dulce & Icee con palomitas acarameladas y bebida congelada Icee por $110',
    summary: 'Palomitas acarameladas + bebida congelada Icee.',
    price: 110,
    savings: 'Ahorra $15',
    badge: 'AHORRA $15',
    includes: ['Palomitas acarameladas', 'Bebida congelada Icee'],
    image: '/dulceria/combo-dulce-icee.png',
    gradient: 'from-fuchsia-600 via-purple-600 to-violet-800',
  },
  {
    id: 6,
    name: 'Marquesita Especial Cinerec',
    description:
      'Marquesita Especial Cinerec crujiente con queso de bola y Nutella por $55',
    summary: 'Marquesita crujiente con queso de bola y Nutella.',
    price: 55,
    savings: 'Especialidad local',
    badge: 'ESPECIALIDAD LOCAL',
    includes: ['Marquesita crujiente', 'Queso de bola', 'Nutella'],
    image: '/dulceria/marquesita-especial-cinerec.png',
    gradient: 'from-yellow-500 via-amber-700 to-stone-800',
  },
]

export function getMovieById(movieId) {
  return mockMovies.find((movie) => String(movie.id) === String(movieId))
}

export function getFeaturedMovies() {
  return mockMovies.filter((movie) => movie.featured)
}

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return `${hours}h ${String(rest).padStart(2, '0')}m`
}

export function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(price)
}
