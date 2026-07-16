import { Link } from 'react-router-dom'

function PrivacyPage() {
  return (
    <section className="section-wrapper section-space">
      <article className="glass-card rounded-3xl p-8">
        <h1 className="text-4xl font-bold text-slate-900">Aviso de privacidad</h1>
        <p className="mt-4 text-slate-600">
          En NutriTips protegemos tus datos personales. La informacion enviada en el formulario de contacto se utiliza exclusivamente para responder solicitudes y coordinar citas.
        </p>
        <h2 className="mt-8 text-2xl font-bold text-slate-900">Uso de la informacion</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          <li>Responder mensajes y consultas nutricionales.</li>
          <li>Dar seguimiento a solicitudes de citas.</li>
          <li>Mejorar la atencion al paciente.</li>
        </ul>
        <p className="mt-6 text-slate-600">
          No compartimos informacion con terceros no autorizados y no almacenamos datos en base de datos desde este formulario web.
        </p>
        <Link className="focus-ring mt-8 inline-flex rounded-full bg-emerald-700 px-5 py-2 font-semibold text-white" to="/">
          Volver al inicio
        </Link>
      </article>
    </section>
  )
}

export default PrivacyPage
