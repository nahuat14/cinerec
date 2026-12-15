import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Film, Info, Ticket, X } from 'lucide-react'
import { formatDuration, mockMovies } from '../../data/mockMovies.js'

const dayFilters = ['Todos', 'Viernes', 'Sábado', 'Domingo']

const ratingStyles = {
  AA: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
  A: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
  B: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
  B15: 'border-orange-400/30 bg-orange-500/15 text-orange-300',
  C: 'border-red-400/30 bg-red-500/15 text-red-300',
}

function CarteleraGrid() {
  const [selectedDay, setSelectedDay] = useState('Todos')
  const [selectedMovie, setSelectedMovie] = useState(null)

  const movies = useMemo(() => {
    if (selectedDay === 'Todos') return mockMovies
    return mockMovies.filter((movie) =>
      movie.showtimes.some((showtime) => showtime.day === selectedDay),
    )
  }, [selectedDay])

  useEffect(() => {
    if (!selectedMovie) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedMovie(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedMovie])

  return (
    <section id="cartelera" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-crimson-400">
              <Film size={16} />
              Cartelera
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Funciones de la semana
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Selecciona tu película favorita y consulta los horarios disponibles
              en Tekax.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {dayFilters.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  selectedDay === day
                    ? 'border-crimson-500 bg-crimson-600 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-crimson-400/50 hover:text-white'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {movies.map((movie) => (
            <article key={movie.id} className="flex flex-col">
              <Link
                to={`/pelicula/${movie.id}`}
                aria-label={`Comprar boletos para ${movie.title}`}
                className="group relative aspect-[2/3] overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 shadow-xl shadow-black/40 ring-1 ring-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
                  <Film size={30} className="text-slate-500" />
                  <p className="text-sm font-semibold leading-snug text-slate-300">
                    {movie.title}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Póster próximamente
                  </p>
                </div>
                <img
                  src={movie.poster}
                  alt={`Póster de ${movie.title}`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                  className="relative h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-black/40 backdrop-blur-sm">
                    <Ticket size={14} />
                    Comprar boletos
                  </span>
                </div>
              </Link>

              <div className="mt-3.5 flex flex-1 flex-col">
                <Link
                  to={`/pelicula/${movie.id}`}
                  title={movie.title}
                  className="w-fit max-w-full"
                >
                  <h3 className="line-clamp-1 text-base font-semibold text-white transition hover:text-sky-300">
                    {movie.title}
                  </h3>
                </Link>

                <div className="mt-2">
                  <span
                    className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      ratingStyles[movie.rating] ??
                      'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    {movie.rating}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedMovie(movie)
                  }}
                  className="mt-2.5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                >
                  <Info size={14} />
                  Ver sinopsis
                </button>
              </div>
            </article>
          ))}
        </div>

        {movies.length === 0 && (
          <p className="mt-10 rounded-2xl border border-dashed border-white/10 p-10 text-center text-sm text-slate-400">
            No hay funciones programadas para {selectedDay}.
          </p>
        )}
      </div>

      {selectedMovie && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="movie-synopsis-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setSelectedMovie(null)}
          />

          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/70">
            <button
              type="button"
              onClick={() => setSelectedMovie(null)}
              aria-label="Cerrar sinopsis"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white"
            >
              <X size={16} />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              {selectedMovie.genre.join(' · ')}
            </p>
            <h3
              id="movie-synopsis-title"
              className="mt-2 pr-10 text-2xl font-black leading-tight text-white"
            >
              {selectedMovie.title}
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                  ratingStyles[selectedMovie.rating] ??
                  'border-white/15 bg-white/5 text-slate-300'
                }`}
              >
                {selectedMovie.rating}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} />
                {formatDuration(selectedMovie.duration)}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedMovie.synopsis}
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedMovie(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
              >
                Cerrar
              </button>
              <Link
                to={`/pelicula/${selectedMovie.id}`}
                onClick={() => setSelectedMovie(null)}
                className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-crimson-500"
              >
                <Ticket size={16} />
                Comprar boletos
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CarteleraGrid
