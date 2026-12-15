import { Link } from 'react-router-dom'
import { Menu, Ticket, X } from 'lucide-react'
import logo from '../../assets/logo-cinerec.svg'
import useToggle from '../../hooks/useToggle.js'

const navLinks = [
  { label: 'Inicio', to: '/', hash: '#inicio' },
  { label: 'Cartelera', to: '/', hash: '#cartelera' },
  { label: 'Dulcería', to: '/', hash: '#dulceria' },
  { label: 'Ubicación', to: '/', hash: '#ubicacion' },
]

function Navbar() {
  const { value: menuOpen, toggle: toggleMenu, setFalse: closeMenu } = useToggle()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <img src={logo} alt="Cinerec" className="h-9 w-auto" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={{ pathname: link.to, hash: link.hash }}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-gold-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            Admin
          </Link>
          <Link
            to={{ pathname: '/', hash: '#cartelera' }}
            className="inline-flex items-center gap-2 rounded-full bg-crimson-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-crimson-900/40 transition hover:bg-crimson-500"
          >
            <Ticket size={16} />
            Comprar boletos
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 transition hover:bg-white/5 hover:text-white md:hidden"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 pb-5 pt-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={{ pathname: link.to, hash: link.hash }}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/admin"
                onClick={closeMenu}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-gold-300"
              >
                Panel Admin
              </Link>
            </li>
          </ul>
          <Link
            to={{ pathname: '/', hash: '#cartelera' }}
            onClick={closeMenu}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-crimson-500"
          >
            <Ticket size={16} />
            Comprar boletos
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
