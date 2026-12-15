import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, Film, Ticket } from 'lucide-react'
import { formatDuration, formatPrice, mockMovies } from '../../data/mockMovies.js'

const dayFilters = ['Todos', 'Viernes', 'Sábado', 'Domingo']

function CarteleraGrid() {
  const [selectedDay, setSelectedDay] = useState('Todos')

  const movies = useMemo(() => {
    if (selectedDay === 'Todos') return mockMovies
    return mockMovies.filter((movie) =>
      movie.schedules.some((schedule) => schedule.day === selectedDay),
    )
  }, [selectedDay])

  return (
    <section id="cartelera" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              <Film size={16} />
              Cartelera
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Funciones de la semana
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Datos de ejemplo mientras se integra la API. Selecciona un día para
              filtrar las funciones disponibles.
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
                    ? 'border-gold-400 bg-gold-400 text-slate-950'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-gold-400/50 hover:text-gold-300'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <article
              key={movie.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-2xl hover:shadow-black/50"
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.poster}
                  alt={`Póster de ${movie.title}`}
                  className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-xs font-bold text-gold-300 backdrop-blur">
                  {movie.rating}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug text-white">
                  {movie.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-gold-400/90">
                  {movie.genre.join(' · ')}
                </p>

                <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} />
                    {formatDuration(movie.duration)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays size={14} />
                    {movie.schedules.length} funciones
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {movie.schedules.slice(0, 3).map((schedule) => (
                    <span
                      key={schedule.id}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300"
                    >
                      {schedule.day.slice(0, 3)} · {schedule.time}
                    </span>
                  ))}
                  {movie.schedules.length > 3 && (
                    <span className="rounded-md px-2 py-1 text-xs text-gold-400">
                      +{movie.schedules.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="text-sm text-slate-400">
                    Desde{' '}
                    <strong className="text-white">
                      {formatPrice(
                        Math.min(...movie.schedules.map((item) => item.price)),
                      )}
                    </strong>
                  </span>
                  <Link
                    to={`/pelicula/${movie.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-crimson-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-crimson-500"
                  >
                    <Ticket size={14} />
                    Boletos
                  </Link>
                </div>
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
    </section>
  )
}

export default CarteleraGrid
