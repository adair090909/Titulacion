import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/siteData'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass =
    'focus-ring rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-800'

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/40 transition ${
        scrolled ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="section-wrapper flex min-h-[74px] items-center justify-between" aria-label="Principal">
        <Link to="/" className="focus-ring flex items-center gap-2 rounded-md text-2xl font-bold text-emerald-800">
          NutriTips
        </Link>

        <button
          type="button"
          aria-label="Abrir menu"
          className="focus-ring inline-flex rounded-lg border border-emerald-200 p-2 text-emerald-800 md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={linkClass}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <NavLink to="/aviso-de-privacidad" className={linkClass}>
              Privacidad
            </NavLink>
          </li>
        </ul>
      </nav>

      {open ? (
        <div className="border-t border-emerald-100 bg-white/95 md:hidden">
          <ul className="section-wrapper space-y-1 py-3">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`${linkClass} block`} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <NavLink to="/aviso-de-privacidad" className={`${linkClass} block`} onClick={() => setOpen(false)}>
                Aviso de privacidad
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/terminos-y-condiciones"
                className={`${linkClass} block`}
                onClick={() => setOpen(false)}
              >
                Terminos
              </NavLink>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
