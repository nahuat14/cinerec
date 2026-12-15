import ecosDelMayab from '../assets/posters/ecos-del-mayab.svg'
import corazonDeHenequen from '../assets/posters/corazon-de-henequen.svg'
import laCuevaSumergida from '../assets/posters/la-cueva-sumergida.svg'
import risaDeBarrio from '../assets/posters/risa-de-barrio.svg'

export const mockMovies = [
  {
    id: 1,
    slug: 'ecos-del-mayab',
    title: 'Ecos del Mayab',
    tagline: 'El pasado no duerme bajo la selva.',
    genre: ['Ciencia ficción', 'Suspenso'],
    duration: 118,
    rating: 'B',
    poster: ecosDelMayab,
    backdropColor: 'from-crimson-900 via-slate-900 to-slate-950',
    synopsis:
      'Una arqueóloga yucateca descubre una señal imposible en las ruinas de una zona prohibida. Al seguirla, despierta un sistema ancestral que conecta el pasado maya con una amenaza venida de las estrellas.',
    director: 'Valeria Canché',
    cast: ['Ana Pool', 'Diego Uc', 'Marisol Pech'],
    releaseDate: '2026-11-20',
    formats: ['2D', '3D'],
    featured: true,
    schedules: [
      { id: 101, day: 'Viernes', time: '16:00', room: 'Sala 1', format: '2D', price: 70 },
      { id: 102, day: 'Viernes', time: '19:00', room: 'Sala 1', format: '3D', price: 90 },
      { id: 103, day: 'Sábado', time: '17:30', room: 'Sala 2', format: '2D', price: 70 },
      { id: 104, day: 'Domingo', time: '20:15', room: 'Sala 1', format: '3D', price: 90 },
    ],
  },
  {
    id: 2,
    slug: 'corazon-de-henequen',
    title: 'Corazón de Henequén',
    tagline: 'Dos familias, una hacienda, un mismo destino.',
    genre: ['Drama', 'Romántico'],
    duration: 104,
    rating: 'A',
    poster: corazonDeHenequen,
    backdropColor: 'from-amber-800 via-slate-900 to-slate-950',
    synopsis:
      'En las haciendas henequeneras de principios del siglo XX, la hija de un hacendado y el hijo de un trabajador desafían las reglas sociales de su tiempo para defender un amor prohibido.',
    director: 'Ricardo Ceballos',
    cast: ['Camila Canul', 'Jorge Molina', 'Elena Cocom'],
    releaseDate: '2026-10-08',
    formats: ['2D'],
    featured: true,
    schedules: [
      { id: 201, day: 'Viernes', time: '17:00', room: 'Sala 2', format: '2D', price: 70 },
      { id: 202, day: 'Sábado', time: '15:00', room: 'Sala 2', format: '2D', price: 70 },
      { id: 203, day: 'Sábado', time: '21:00', room: 'Sala 2', format: '2D', price: 60 },
      { id: 204, day: 'Domingo', time: '18:00', room: 'Sala 2', format: '2D', price: 70 },
    ],
  },
  {
    id: 3,
    slug: 'la-cueva-sumergida',
    title: 'La Cueva Sumergida',
    tagline: 'Bajo el agua, Yucatán guarda sus secretos.',
    genre: ['Aventura', 'Familiar'],
    duration: 96,
    rating: 'AA',
    poster: laCuevaSumergida,
    backdropColor: 'from-teal-800 via-slate-900 to-slate-950',
    synopsis:
      'Un grupo de primos descubre un cenote oculto detrás de la casa de su abuela en Tekax. Lo que empieza como una tarde de exploración se convierte en una aventura para salvar el pueblo.',
    director: 'Sofía Dzul',
    cast: ['Mateo Chi', 'Lucía Balam', 'Don Eulogio Noh'],
    releaseDate: '2026-11-05',
    formats: ['2D'],
    featured: true,
    schedules: [
      { id: 301, day: 'Viernes', time: '15:30', room: 'Sala 3', format: '2D', price: 60 },
      { id: 302, day: 'Sábado', time: '13:00', room: 'Sala 3', format: '2D', price: 60 },
      { id: 303, day: 'Sábado', time: '16:30', room: 'Sala 3', format: '2D', price: 60 },
      { id: 304, day: 'Domingo', time: '12:00', room: 'Sala 3', format: '2D', price: 50 },
    ],
  },
  {
    id: 4,
    slug: 'risa-de-barrio',
    title: 'Risa de Barrio',
    tagline: 'La comedia más tekaxteca del año.',
    genre: ['Comedia'],
    duration: 92,
    rating: 'B',
    poster: risaDeBarrio,
    backdropColor: 'from-orange-800 via-slate-900 to-slate-950',
    synopsis:
      'Cuando el equipo de fútbol del barrio pierde su cancha, un grupo de vecinos improvisa un torneo ridículo para recaudar fondos. Las cosas salen mal, luego peor, y luego increíblemente bien.',
    director: 'Héctor Aké',
    cast: ['Pancho Chale', 'Doña Micaela', 'El Chino Tzuc'],
    releaseDate: '2026-09-25',
    formats: ['2D'],
    featured: false,
    schedules: [
      { id: 401, day: 'Viernes', time: '20:30', room: 'Sala 3', format: '2D', price: 60 },
      { id: 402, day: 'Sábado', time: '19:00', room: 'Sala 3', format: '2D', price: 60 },
      { id: 403, day: 'Domingo', time: '17:00', room: 'Sala 3', format: '2D', price: 60 },
    ],
  },
]

export const dulceriaCombo = [
  { id: 1, name: 'Palomitas Grandes', price: 55, tag: 'Clásico' },
  { id: 2, name: 'Combo Pareja', price: 120, tag: '2 refrescos + palomitas' },
  { id: 3, name: 'Nachos con Queso', price: 65, tag: 'Recién preparados' },
  { id: 4, name: 'Marquesita Yucateca', price: 45, tag: 'Especialidad local' },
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
