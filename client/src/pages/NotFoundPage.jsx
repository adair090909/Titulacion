import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="section-wrapper section-space">
      <article className="glass-card rounded-3xl p-8 text-center">
        <h1 className="text-5xl font-bold text-slate-900">404</h1>
        <p className="mt-4 text-slate-600">La pagina solicitada no existe.</p>
        <Link className="focus-ring mt-7 inline-flex rounded-full bg-emerald-700 px-5 py-2 font-semibold text-white" to="/">
          Ir al inicio
        </Link>
      </article>
    </section>
  )
}

export default NotFoundPage
