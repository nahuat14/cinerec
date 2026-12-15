import { Link } from 'react-router-dom'
import { Clock, MapPin, Play, Star, Ticket } from 'lucide-react'
import { formatDuration } from '../../data/mockMovies.js'

function HeroSection({ movie }) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/5"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${
          movie?.backdropColor ?? 'from-crimson-900 via-slate-900 to-slate-950'
        }`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(251,191,36,0.18),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-300">
            <MapPin size={14} />
            Tekax, Yucatán
          </span>

          <h1 className="mt-6 text-balance text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            La magia del cine,{' '}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              en el corazón de Tekax
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Disfruta la mejor cartelera, dulcería tradicional yucateca y
            funciones para toda la familia. Tu cine local, ahora también en
            línea.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cartelera"
              className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson-900/50 transition hover:bg-crimson-500"
            >
              <Ticket size={18} />
              Ver cartelera
            </a>
            {movie && (
              <Link
                to={`/pelicula/${movie.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-6 py-3 text-sm font-semibold text-gold-300 transition hover:border-gold-300 hover:bg-gold-400/10"
              >
                <Play size={18} />
                Ver función destacada
              </Link>
            )}
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-400">
                Salas
              </dt>
              <dd className="mt-1 text-2xl font-black text-gold-400">3</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-400">
                Funciones hoy
              </dt>
              <dd className="mt-1 text-2xl font-black text-gold-400">12</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-400">
                Precio desde
              </dt>
              <dd className="mt-1 text-2xl font-black text-gold-400">$50</dd>
            </div>
          </dl>
        </div>

        {movie && (
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gold-400/20 blur-3xl" />
            <article className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/70 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={movie.poster}
                  alt={`Póster de ${movie.title}`}
                  className="aspect-[2/3] w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-gold-300 backdrop-blur">
                  <Star size={12} className="fill-gold-400 text-gold-400" />
                  Estreno destacado
                </span>
              </div>
              <div className="px-2 pb-1 pt-4">
                <h2 className="text-xl font-bold text-white">{movie.title}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} />
                    {formatDuration(movie.duration)}
                  </span>
                  <span className="rounded border border-white/20 px-1.5 py-0.5 font-semibold text-slate-300">
                    {movie.rating}
                  </span>
                  <span>{movie.genre.join(' · ')}</span>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroSection
