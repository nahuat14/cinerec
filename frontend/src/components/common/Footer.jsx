import { Link } from 'react-router-dom'
import { AtSign, Clock, MapPin, Phone, Share2 } from 'lucide-react'
import logo from '../../assets/logo-cinerec.svg'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <img src={logo} alt="Cinerec" className="h-10 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            El cine de Tekax, Yucatán. Cartelera local, dulcería y las mejores
            historias en pantalla grande.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Facebook de Cinerec"
              className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-gold-400/50 hover:text-gold-300"
            >
              <Share2 size={18} />
            </a>
            <a
              href="#"
              aria-label="Instagram de Cinerec"
              className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-gold-400/50 hover:text-gold-300"
            >
              <AtSign size={18} />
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
              <span>Calle 50 #201, Centro, Tekax, Yucatán, C.P. 97980</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-crimson-400" />
              <span>(997) 123 4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={18} className="shrink-0 text-crimson-400" />
              <span>Lunes a domingo · 12:00 a 23:30 h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-slate-500">
        © {currentYear} Cinerec Tekax. Proyecto en desarrollo.
      </div>
    </footer>
  )
}

export default Footer
