import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Film,
  LayoutDashboard,
  Pencil,
  Plus,
  Ticket,
} from 'lucide-react'
import Button from '../components/common/Button.jsx'
import {
  formatDuration,
  formatPrice,
  mockMovies,
} from '../data/mockMovies.js'

const totalSchedules = mockMovies.reduce(
  (total, movie) => total + movie.schedules.length,
  0,
)

const stats = [
  {
    label: 'Películas activas',
    value: mockMovies.length,
    icon: Film,
    accent: 'text-gold-400 bg-gold-400/10',
  },
  {
    label: 'Funciones programadas',
    value: totalSchedules,
    icon: CalendarDays,
    accent: 'text-crimson-400 bg-crimson-600/10',
  },
  {
    label: 'Salas disponibles',
    value: new Set(
      mockMovies.flatMap((movie) => movie.schedules.map((s) => s.room)),
    ).size,
    icon: LayoutDashboard,
    accent: 'text-sky-400 bg-sky-400/10',
  },
]

function AdminDashboard() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            <LayoutDashboard size={16} />
            Administración
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Panel de Cinerec
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Vista preliminar con datos de ejemplo. Aquí se gestionarán películas,
            horarios, dulcería y reservas cuando se integre la API.
          </p>
        </div>
        <Button variant="gold">
          <Plus size={16} />
          Nueva película
        </Button>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <article key={stat.label} className="glass rounded-2xl p-6">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.accent}`}
              >
                <Icon size={22} />
              </div>
              <p className="mt-5 text-3xl font-black text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
          <h2 className="text-lg font-bold text-white">Cartelera actual</h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Ticket size={14} />
            {totalSchedules} funciones
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Película</th>
                <th className="px-6 py-3.5 font-semibold">Género</th>
                <th className="px-6 py-3.5 font-semibold">Duración</th>
                <th className="px-6 py-3.5 font-semibold">Funciones</th>
                <th className="px-6 py-3.5 font-semibold">Desde</th>
                <th className="px-6 py-3.5 text-right font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockMovies.map((movie) => (
                <tr
                  key={movie.id}
                  className="transition hover:bg-white/[0.03]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={movie.poster}
                        alt=""
                        className="h-14 w-10 rounded-md object-cover"
                      />
                      <div>
                        <Link
                          to={`/pelicula/${movie.id}`}
                          className="font-semibold text-white transition hover:text-gold-300"
                        >
                          {movie.title}
                        </Link>
                        <p className="text-xs text-slate-500">
                          Clasificación {movie.rating}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {movie.genre.join(', ')}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {formatDuration(movie.duration)}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {movie.schedules.length}
                  </td>
                  <td className="px-6 py-4 font-semibold text-gold-300">
                    {formatPrice(
                      Math.min(...movie.schedules.map((item) => item.price)),
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-gold-400/50 hover:text-gold-300"
                    >
                      <Pencil size={13} />
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard
