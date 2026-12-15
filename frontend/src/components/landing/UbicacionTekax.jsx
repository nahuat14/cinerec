import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Share2,
} from 'lucide-react'

const mapsUrl = 'https://maps.app.goo.gl/pwFbivX1v66FnFTx6'
const facebookUrl =
  'https://www.facebook.com/CineRec-Tekax-153284821774867/'
const mapEmbedUrl =
  'https://maps.google.com/maps?q=CineRec%20Calle%2048%20175%20B%20Centro%2097970%20Tekax%20Yucatan&t=&z=16&ie=UTF8&iwloc=&output=embed'

function UbicacionTekax() {
  return (
    <section id="ubicacion" className="scroll-mt-20 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-crimson-400">
            <MapPin size={16} />
            Ubicación
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Visítanos en el centro de Tekax
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
            CineRec Tekax te espera en el corazón del municipio. Consulta la
            cartelera y disfruta tu función en un espacio cómodo para toda la
            familia.
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-4">
              <span className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-crimson-400">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  CineRec Tekax
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                  Calle 48 #175 B, Centro, C.P. 97970, Tekax, Yucatán.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-crimson-400">
                <Clock size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Horarios</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                  Lunes a domingo · 14:00 a 23:00 h
                  <span className="block text-xs text-slate-500">
                    Funciones según cartelera.
                  </span>
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-crimson-400">
                <MessageCircle size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Atención</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                  Taquilla en sucursal o mensajes directos a través de nuestra
                  página de Facebook.
                </p>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
                >
                  <Share2 size={14} />
                  Escríbenos por Facebook
                </a>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-crimson-900/40 transition hover:bg-crimson-500"
            >
              <ExternalLink size={16} />
              Cómo llegar
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook oficial de CineRec Tekax"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10"
            >
              <Share2 size={16} />
              Facebook oficial
            </a>
          </div>
        </div>

        <div className="relative min-h-[340px] w-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
          <iframe
            title="Ubicación de CineRec Tekax en Google Maps"
            src={mapEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 contrast-95"
          />
        </div>
      </div>
    </section>
  )
}

export default UbicacionTekax
