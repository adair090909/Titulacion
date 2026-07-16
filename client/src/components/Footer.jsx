import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import { MapPinned } from 'lucide-react'

function Footer() {
  const social = [
    { label: 'Facebook', href: 'https://www.facebook.com', icon: <FaFacebookF size={18} /> },
    { label: 'Instagram', href: 'https://www.instagram.com', icon: <FaInstagram size={18} /> },
    { label: 'TikTok', href: 'https://www.tiktok.com', icon: <FaTiktok size={18} /> },
    { label: 'WhatsApp', href: 'https://wa.me/593000000000', icon: <FaWhatsapp size={18} /> },
    { label: 'Google Maps', href: 'https://maps.google.com/?q=Quito', icon: <MapPinned size={18} /> },
  ]

  return (
    <footer className="mt-20 border-t border-emerald-200 bg-emerald-950 text-emerald-50">
      <div className="section-wrapper grid gap-10 py-12 md:grid-cols-3">
        <section>
          <h3 className="text-2xl font-bold">NutriTips</h3>
          <p className="mt-3 text-sm leading-relaxed text-emerald-100">
            Consultorio de nutricion y bienestar con enfoque integral en salud, educacion y acompanamiento profesional.
          </p>
          <p className="mt-4 text-sm text-emerald-200">Contacto: +593 99 000 0000 | hola@nutritips.com</p>
        </section>

        <section>
          <h3 className="text-xl font-bold">Enlaces legales</h3>
          <ul className="mt-4 space-y-2 text-sm text-emerald-100">
            <li>
              <Link className="focus-ring rounded hover:text-white" to="/aviso-de-privacidad">
                Aviso de privacidad
              </Link>
            </li>
            <li>
              <Link className="focus-ring rounded hover:text-white" to="/terminos-y-condiciones">
                Terminos y condiciones
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold">Redes sociales</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {social.map((item) => (
              <a
                key={item.label}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-emerald-800/70 px-4 py-2 text-sm text-white transition hover:bg-emerald-700"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-emerald-900 py-4 text-center text-xs text-emerald-200">
        Copyright {new Date().getFullYear()} NutriTips. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default Footer
