import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Tekax%2C%20Yucat%C3%A1n'

function UbicacionTekax() {
  return (
    <section id="ubicacion" className="scroll-mt-20 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            <MapPin size={16} />
            Ubicación
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Visítanos en el centro de Tekax
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
            Estamos a unos pasos del parque principal. Ven a disfrutar una
            función con toda la familia en un espacio cómodo y fresco.
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-4">
              <span className="rounded-xl bg-crimson-600/20 p-3 text-crimson-400">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Dirección</p>
                <p className="mt-0.5 text-sm text-slate-400">
                  Calle 50 #201, Centro, Tekax, Yucatán, C.P. 97980
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="rounded-xl bg-crimson-600/20 p-3 text-crimson-400">
                <Clock size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Horarios</p>
                <p className="mt-0.5 text-sm text-slate-400">
                  Lunes a domingo · 12:00 a 23:30 h
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="rounded-xl bg-crimson-600/20 p-3 text-crimson-400">
                <Phone size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Teléfono</p>
                <p className="mt-0.5 text-sm text-slate-400">(997) 123 4567</p>
              </div>
            </li>
          </ul>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-5 py-2.5 text-sm font-semibold text-gold-300 transition hover:border-gold-300 hover:bg-gold-400/10"
          >
            <ExternalLink size={16} />
            Cómo llegar
          </a>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-crimson-900/40 p-2 shadow-2xl shadow-black/50">
          <div className="relative flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-white/5 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px] p-8 text-center">
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(251,191,36,0.16),transparent_55%)]" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-crimson-600 text-white shadow-xl shadow-crimson-900/60">
              <MapPin size={30} />
            </span>
            <p className="relative mt-5 text-lg font-bold text-white">
              Cinerec Tekax
            </p>
            <p className="relative mt-1 text-sm text-slate-400">
              20.2012° N, 89.2853° O
            </p>
            <span className="relative mt-5 rounded-full border border-white/10 bg-slate-950/60 px-4 py-1.5 text-xs text-slate-400">
              Espacio reservado para el mapa interactivo
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UbicacionTekax
