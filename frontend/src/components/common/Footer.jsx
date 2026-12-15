import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle, Share2 } from 'lucide-react'
import logo from '../../assets/logo-cinerec.svg'

const currentYear = new Date().getFullYear()
const mapsUrl = 'https://maps.app.goo.gl/pwFbivX1v66FnFTx6'
const facebookUrl =
  'https://www.facebook.com/CineRec-Tekax-153284821774867/'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <img
            src={logo}
            alt="CineRec Tekax"
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            CineRec Tekax, tu cine en el corazón de Tekax, Yucatán. Cartelera,
            dulcería y las mejores historias en pantalla grande.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook oficial de CineRec Tekax"
              className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-gold-400/50 hover:text-gold-300"
            >
              <Share2 size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/" className="transition hover:text-white">
                Inicio
              </Link>
            </li>
            <li>
              <Link
                to={{ pathname: '/', hash: '#cartelera' }}
                className="transition hover:text-white"
              >
                Cartelera
              </Link>
            </li>
            <li>
              <Link
                to={{ pathname: '/', hash: '#dulceria' }}
                className="transition hover:text-white"
              >
                Dulcería
              </Link>
            </li>
            <li>
              <Link to="/admin" className="transition hover:text-white">
                Panel de administración
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-crimson-400" />
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Calle 48 #175 B, Centro, Tekax, Yucatán
                <span className="block text-xs text-slate-500">
                  C.P. 97970
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-crimson-400" />
              <span>
                Lunes a domingo · 14:00 a 23:00 h
                <span className="block text-xs text-slate-500">
                  Funciones según cartelera.
                </span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle
                size={18}
                className="mt-0.5 shrink-0 text-crimson-400"
              />
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Taquilla en sucursal o mensajes por Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-slate-500">
        © {currentYear} CineRec Tekax. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default Footer
