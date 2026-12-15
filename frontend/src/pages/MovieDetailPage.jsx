import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Star,
  Ticket,
  Users,
} from 'lucide-react'
import Button from '../components/common/Button.jsx'
import Modal from '../components/common/Modal.jsx'
import {
  formatDuration,
  formatPrice,
  getMovieById,
} from '../data/mockMovies.js'

const dayColors = {
  Viernes: 'border-crimson-500/40 bg-crimson-600/10',
  Sábado: 'border-gold-400/40 bg-gold-400/10',
  Domingo: 'border-sky-400/30 bg-sky-400/10',
}

function MovieDetailPage() {
  const { movieId } = useParams()
  const movie = getMovieById(movieId)
  const [selectedSchedule, setSelectedSchedule] = useState(null)

  if (!movie) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
        <h1 className="text-3xl font-black text-white">Película no encontrada</h1>
        <p className="mt-3 text-sm text-slate-400">
          La película que buscas no está en la cartelera actual.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-crimson-500"
        >
          <ArrowLeft size={16} />
          Volver a la cartelera
        </Link>
      </section>
    )
  }

  const schedulesByDay = movie.schedules.reduce((groups, schedule) => {
    const day = groups[schedule.day] ?? []
    day.push(schedule)
    groups[schedule.day] = day
    return groups
  }, {})

  const lowestPrice = Math.min(...movie.schedules.map((item) => item.price))

  return (
    <>
      <section className="relative border-b border-white/5">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${movie.backdropColor} opacity-80`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-gold-300"
          >
            <ArrowLeft size={16} />
            Volver a la cartelera
          </Link>

          <div className="mt-8 grid gap-10 pb-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
            <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60 lg:max-w-[300px]">
              <img
                src={movie.poster}
                alt={`Póster de ${movie.title}`}
                className="aspect-[2/3] w-full object-cover"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-300">
                  {movie.genre.join(' · ')}
                </span>
                <span className="rounded border border-white/25 px-2 py-0.5 text-xs font-bold text-slate-200">
                  Clasificación {movie.rating}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-300">
                  <Star size={13} className="fill-gold-400 text-gold-400" />
                  En cartelera
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                {movie.title}
              </h1>
              <p className="mt-2 text-base italic text-gold-300/90">
                {movie.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <Clock size={16} className="text-crimson-400" />
                  {formatDuration(movie.duration)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="text-crimson-400" />
                  Estreno: {movie.releaseDate}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Ticket size={16} className="text-crimson-400" />
                  Desde {formatPrice(lowestPrice)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-crimson-400" />
                  Cinerec Tekax
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {movie.synopsis}
              </p>

              <dl className="mt-6 grid max-w-xl gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Dirección
                  </dt>
                  <dd className="mt-1 text-slate-200">{movie.director}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Reparto
                  </dt>
                  <dd className="mt-1 text-slate-200">{movie.cast.join(', ')}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
          <CalendarDays size={16} />
          Horarios y salas
        </div>
        <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Elige tu función
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {Object.entries(schedulesByDay).map(([day, schedules]) => (
            <article
              key={day}
              className={`rounded-2xl border p-6 ${
                dayColors[day] ?? 'border-white/10 bg-white/5'
              }`}
            >
              <h3 className="text-lg font-bold text-white">{day}</h3>
              <ul className="mt-4 space-y-3">
                {schedules.map((schedule) => (
                  <li
                    key={schedule.id}
                    className="rounded-xl border border-white/10 bg-slate-950/50 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xl font-black text-gold-300">
                        {schedule.time}
                      </span>
                      <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-semibold text-slate-300">
                        {schedule.format}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} />
                        {schedule.room}
                      </span>
                      <span className="font-bold text-white">
                        {formatPrice(schedule.price)}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="mt-4 w-full"
                      onClick={() => setSelectedSchedule(schedule)}
                    >
                      <Ticket size={14} />
                      Seleccionar
                    </Button>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedSchedule)}
        onClose={() => setSelectedSchedule(null)}
        title="Resumen de función"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => setSelectedSchedule(null)}
            >
              Cancelar
            </Button>
            <Button variant="gold" onClick={() => setSelectedSchedule(null)}>
              Continuar compra
            </Button>
          </>
        }
      >
        {selectedSchedule && (
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Película
              </p>
              <p className="mt-1 font-bold text-white">{movie.title}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Día
                </p>
                <p className="mt-1 font-semibold text-white">
                  {selectedSchedule.day}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Hora
                </p>
                <p className="mt-1 font-semibold text-white">
                  {selectedSchedule.time}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Sala
                </p>
                <p className="mt-1 font-semibold text-white">
                  {selectedSchedule.room} · {selectedSchedule.format}
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-gold-400/30 bg-gold-400/10 p-4 text-sm">
              Precio por boleto:{' '}
              <strong className="text-gold-300">
                {formatPrice(selectedSchedule.price)}
              </strong>
              . La compra en línea se habilitará cuando se conecte el backend.
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

export default MovieDetailPage
