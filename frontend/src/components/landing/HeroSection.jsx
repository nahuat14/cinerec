import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Ticket, Volume2, VolumeX } from 'lucide-react'

function HeroSection({ movie }) {
  const videoRef = useRef(null)
  const [isMuted, setIsMuted] = useState(true)

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
    if (video.paused) {
      video.play().catch(() => {})
    }
  }

  const ticketsHref = movie ? `/pelicula/${movie.id}` : '#cartelera'

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-white/5 bg-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#04070f] via-slate-950 to-crimson-900/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(225,29,72,0.16),transparent_50%)]" />
      <div className="absolute right-0 top-0 h-[32rem] w-[32rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-crimson-600/10 blur-[120px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <span
            className="animate-fade-up-cinema inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300 backdrop-blur-sm"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-crimson-500 shadow-[0_0_10px_rgba(225,29,72,0.9)]" />
            ESTRENO EN CARTELERA • TEKAX, YUCATÁN
          </span>

          <h1
            className="animate-fade-up-cinema mt-7 max-w-2xl text-balance text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '120ms' }}
          >
            Disfruta de los mejores estrenos del cine en Tekax
          </h1>

          <p
            className="animate-fade-up-cinema mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            Vive la emoción de la pantalla grande con los lanzamientos más
            esperados de 2027. Consulta horarios y asegura tus boletos sin
            filas.
          </p>

          <div
            className="animate-fade-up-cinema mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '360ms' }}
          >
            <Link
              to={ticketsHref}
              className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson-900/50 transition hover:bg-crimson-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Ticket size={18} />
              Comprar boletos
            </Link>
            <a
              href="#cartelera"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Ver cartelera
            </a>
          </div>
        </div>

        <div
          className="animate-trailer-cinema relative mx-auto w-full max-w-xl"
          style={{ animationDelay: '200ms' }}
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-crimson-700/15 blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-2 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.95)] backdrop-blur-sm">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
              <video
                ref={videoRef}
                src="/trailer-era-de-hielo.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35" />

              <span className="pointer-events-none absolute left-4 top-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-500" />
                TRÁILER OFICIAL • LA ERA DE HIELO: MUNDO DE LAVA
              </span>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                aria-pressed={!isMuted}
                title={isMuted ? 'Activar sonido' : 'Silenciar'}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-black/40 backdrop-blur-md transition hover:border-white/30 hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {isMuted ? 'Activar sonido' : 'Silenciar'}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-sm font-semibold text-white">
              {movie?.title ?? 'La Era de Hielo: Mundo de Lava'}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Estreno: 28 de enero • Solo en cines
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
