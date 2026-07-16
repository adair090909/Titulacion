import { Link } from 'react-router-dom'

function TermsPage() {
  return (
    <section className="section-wrapper section-space">
      <article className="glass-card rounded-3xl p-8">
        <h1 className="text-4xl font-bold text-slate-900">Terminos y condiciones</h1>
        <p className="mt-4 text-slate-600">
          El contenido publicado en NutriTips es informativo y no sustituye atencion medica de urgencia. Las recomendaciones nutricionales personalizadas se ofrecen durante consulta profesional.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-slate-900">Condiciones de uso</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-600">
          <li>Usar el sitio de manera responsable y legal.</li>
          <li>Proporcionar datos veridicos en formularios.</li>
          <li>Respetar derechos de autor del contenido publicado.</li>
        </ol>

        <p className="mt-6 text-slate-600">
          NutriTips puede actualizar estos terminos para mejorar el servicio y mantener cumplimiento normativo.
        </p>

        <Link className="focus-ring mt-8 inline-flex rounded-full bg-emerald-700 px-5 py-2 font-semibold text-white" to="/">
          Volver al inicio
        </Link>
      </article>
    </section>
  )
}

export default TermsPage
