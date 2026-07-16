import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaStar } from 'react-icons/fa6'
import { CalendarCheck2, CheckCircle2, Leaf, MapPinned, Sparkles, Target } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import {
  clientLogos,
  galleryImages,
  missionVision,
  nutritionTips,
  plans,
  schedules,
  services,
  testimonials,
} from '../data/siteData'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const socialButtons = [
  { label: 'Facebook', href: 'https://www.facebook.com', icon: <FaFacebookF /> },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: <FaInstagram /> },
  { label: 'TikTok', href: 'https://www.tiktok.com', icon: <FaTiktok /> },
  { label: 'WhatsApp', href: 'https://wa.me/593000000000', icon: <FaWhatsapp /> },
  { label: 'Google Maps', href: 'https://maps.google.com/?q=Quito', icon: <MapPinned size={16} /> },
]

const iconByKey = {
  target: Target,
  sparkles: Sparkles,
}

const initialForm = {
  nombre: '',
  correo: '',
  telefono: '',
  mensaje: '',
}

function HomePage() {
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState({ type: '', text: '' })

  const healthySteps = useMemo(
    () => [
      'Beber suficiente agua.',
      'Consumir frutas y verduras.',
      'Incluir proteinas.',
      'Reducir alimentos ultraprocesados.',
      'Realizar actividad fisica.',
    ],
    [],
  )

  const specialties = useMemo(
    () => [
      'Nutricion deportiva',
      'Nutricion clinica',
      'Nutricion infantil',
      'Nutricion para adultos mayores',
      'Control de peso',
      'Alimentacion vegetariana',
      'Educacion nutricional',
    ],
    [],
  )

  const validateForm = () => {
    const { nombre, correo, telefono, mensaje } = formData
    if (!nombre.trim() || !correo.trim() || !telefono.trim() || !mensaje.trim()) {
      return 'Completa todos los campos del formulario.'
    }

    const emailOk = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/u.test(correo)
    if (!emailOk) {
      return 'Ingresa un correo valido.'
    }

    if (mensaje.trim().length < 12) {
      return 'El mensaje debe tener al menos 12 caracteres.'
    }

    return ''
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setResult({ type: '', text: '' })

    const error = validateForm()
    if (error) {
      setResult({ type: 'error', text: error })
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.message || 'No se pudo enviar tu mensaje.')
      }

      setResult({ type: 'success', text: 'Mensaje enviado con exito. Te responderemos pronto.' })
      setFormData(initialForm)
    } catch (submitError) {
      setResult({ type: 'error', text: submitError.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section id="inicio" className="section-wrapper section-space grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            <Leaf size={15} />
            Nutricion y bienestar integral
          </p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight text-slate-900 sm:text-5xl md:text-6xl">
            Alimenta tu bienestar con un plan hecho para tu vida.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            En NutriTips transformamos habitos con ciencia, cercania y acompanamiento profesional. Disenamos estrategias sostenibles para que comer saludable sea simple, practico y real.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#planes"
              className="focus-ring rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02] hover:bg-emerald-800"
            >
              Conoce nuestros planes
            </a>
            <a
              href="#contacto"
              className="focus-ring rounded-full border border-emerald-700 bg-white/70 px-6 py-3 text-sm font-semibold text-emerald-800 transition hover:scale-[1.02]"
            >
              Agenda una consulta
            </a>
          </div>
        </Reveal>

        <motion.figure
          className="glass-card relative overflow-hidden rounded-[2rem]"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80"
            alt="Mesa con alimentos saludables para una dieta equilibrada"
            className="h-full min-h-[340px] w-full object-cover"
          />
          <figcaption className="absolute bottom-4 left-4 rounded-xl bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700">
            Habitos sostenibles para toda la vida
          </figcaption>
        </motion.figure>
      </section>

      <section id="nosotros" className="section-wrapper section-space">
        <Reveal>
          <SectionTitle
            eyebrow="Sobre Nosotros"
            title="NutriTips nace para acercar la nutricion basada en evidencia"
            description="Combinamos educacion nutricional, acompanamiento constante y estrategias personalizadas para impulsar bienestar, alimentacion consciente y habitos saludables duraderos."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal className="glass-card rounded-3xl p-6 md:p-8" delay={0.1}>
            <h3 className="text-2xl font-bold text-slate-900">Nuestra historia</h3>
            <p className="mt-4 text-slate-600">
              Iniciamos como un proyecto educativo para ayudar a familias y deportistas a comprender su alimentacion. Hoy somos una clinica nutricional moderna que prioriza la confianza, el equilibrio y una experiencia de usuario impecable en cada consulta.
            </p>
            <p className="mt-4 text-slate-600">
              Creemos que comer mejor no significa vivir con restricciones extremas. Significa aprender, adaptar y sostener decisiones inteligentes para tu salud fisica y mental.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
              alt="Nutricionista conversando con paciente en consulta"
              className="h-full min-h-[320px] w-full rounded-3xl object-cover shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Mision y Vision"
          title="Guiamos procesos de cambio que se sienten humanos y medibles"
          description="Trabajamos con empatia, educacion y herramientas claras para mejorar tu salud y tu relacion con la comida."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {missionVision.map((item, index) => {
            const Icon = iconByKey[item.icon]
            return (
              <Reveal key={item.title} delay={index * 0.12} className="glass-card rounded-3xl p-7">
                <Icon className="text-emerald-700" size={30} />
                <h3 className="mt-4 text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section id="servicios" className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Servicios"
          title="Atencion nutricional profesional para distintas necesidades"
          description="Programas clinicos, deportivos y preventivos con tecnologia, acompanamiento y objetivos claros."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.name} delay={(index % 4) * 0.08} className="glass-card overflow-hidden rounded-3xl">
              <img src={service.image} alt={service.name} className="h-40 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">{service.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                <p className="mt-4 text-sm font-semibold text-emerald-700">{service.price}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="planes" className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Planes Nutricionales"
          title="Elige un plan de acompanamiento segun tu objetivo"
          description="Todos los planes incluyen seguimiento profesional y enfoque practico para resultados sostenibles."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.06} className="glass-card rounded-3xl p-6">
              <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
              <p className="mt-2 text-sm text-slate-500">Duracion: {plan.duration}</p>
              <p className="mt-3 text-2xl font-bold text-emerald-700">{plan.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 text-emerald-700" size={15} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="consejos" className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Consejos de Nutricion"
          title="Pequenas acciones diarias para grandes resultados"
          description="Usa estas recomendaciones como una guia practica para construir un estilo de vida saludable."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {nutritionTips.map((tip, index) => (
            <Reveal key={tip} delay={(index % 4) * 0.05} className="glass-card rounded-2xl p-5">
              <p className="text-sm font-semibold text-slate-700">{tip}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal className="glass-card rounded-3xl p-6">
            <h3 className="text-2xl font-bold text-slate-900">Pasos para mantener una alimentacion saludable</h3>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-600">
              {healthySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="glass-card rounded-3xl p-6" delay={0.1}>
            <h3 className="text-2xl font-bold text-slate-900">Especialidades de NutriTips</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
              {specialties.map((specialty) => (
                <li key={specialty}>{specialty}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Clientes"
          title="Marcas y aliados que confian en nuestro equipo"
          description="Trabajamos con gimnasios, clinicas, escuelas y organizaciones enfocadas en salud integral."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clientLogos.map((logo) => (
            <Reveal key={logo} className="glass-card rounded-2xl p-5 text-center text-sm font-semibold text-slate-700">
              {logo}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Galeria"
          title="Experiencias reales de alimentacion saludable"
          description="Swiper muestra escenas de consulta, recetas, actividad fisica y bienestar diario."
        />

        <Reveal>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 2800, disableOnInteraction: false }}
            loop
            spaceBetween={18}
            breakpoints={{
              320: { slidesPerView: 1.1 },
              768: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.1 },
            }}
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={`${image}-${index}`}>
                <article className="overflow-hidden rounded-3xl bg-white/70 shadow-soft">
                  <img
                    src={image}
                    alt={`Galeria NutriTips ${index + 1}`}
                    className="h-64 w-full object-cover"
                  />
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </section>

      <section className="section-wrapper section-space">
        <SectionTitle
          eyebrow="Testimonios"
          title="Historias de cambio de nuestros pacientes"
          description="Resultados reales que reflejan confianza, constancia y acompanamiento profesional."
        />

        <Reveal>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{
              900: { slidesPerView: 2 },
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article className="glass-card h-full rounded-3xl p-6">
                  <img
                    src={testimonial.photo}
                    alt={`Fotografia de ${testimonial.name}`}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{testimonial.name}</h3>
                  <p className="mt-3 text-sm text-slate-600">{testimonial.comment}</p>
                  <div className="mt-4 flex gap-1 text-amber-500" aria-label="5 estrellas">
                    {Array.from({ length: testimonial.stars }).map((_, index) => (
                      <FaStar key={`${testimonial.name}-star-${index}`} />
                    ))}
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </section>

      <section className="section-wrapper section-space grid gap-8 lg:grid-cols-2">
        <Reveal className="glass-card rounded-3xl p-6">
          <h3 className="text-2xl font-bold text-slate-900">Video de habitos saludables</h3>
          <div className="mt-4 overflow-hidden rounded-2xl">
            <iframe
              title="Video de nutricion"
              className="h-64 w-full md:h-80"
              src="https://www.youtube.com/embed/xyQY8a-ng6g"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <video className="mt-4 w-full rounded-2xl" controls preload="metadata" poster="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80">
            <source src="https://cdn.coverr.co/videos/coverr-mixing-fresh-vegetables-1579/1080p.mp4" type="video/mp4" />
            Tu navegador no soporta el elemento de video.
          </video>
        </Reveal>

        <Reveal className="glass-card rounded-3xl p-6" delay={0.1}>
          <h3 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <CalendarCheck2 className="text-emerald-700" />
            Horarios de atencion
          </h3>
          <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-100 bg-white">
            <table className="w-full border-collapse text-left text-sm" aria-label="Tabla de horarios">
              <thead className="bg-emerald-100 text-emerald-900">
                <tr>
                  <th className="px-4 py-3">Dia</th>
                  <th className="px-4 py-3">Horario</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map(([day, schedule]) => (
                  <tr key={day} className="border-t border-emerald-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{day}</td>
                    <td className="px-4 py-3 text-slate-600">{schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="section-wrapper section-space grid gap-8 lg:grid-cols-2">
        <Reveal className="glass-card rounded-3xl p-6">
          <h3 className="text-2xl font-bold text-slate-900">Ubicacion del consultorio</h3>
          <p className="mt-3 text-slate-600">Encuentranos en una zona centrica y de facil acceso.</p>
          <div className="mt-4 overflow-hidden rounded-2xl">
            <iframe
              title="Mapa del consultorio NutriTips"
              src="https://www.google.com/maps?q=Quito%20Ecuador&output=embed"
              className="h-72 w-full border-0"
              loading="lazy"
            ></iframe>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialButtons.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                aria-label={item.label}
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal id="contacto" className="glass-card rounded-3xl p-6" delay={0.1}>
          <h3 className="text-2xl font-bold text-slate-900">Formulario de contacto</h3>
          <p className="mt-3 text-slate-600">Envianos tu mensaje y te contactaremos para agendar una asesoria nutricional.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-semibold text-slate-700" htmlFor="nombre">
              Nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              aria-label="Nombre"
              className="focus-ring w-full rounded-xl border border-emerald-200 bg-white px-4 py-3"
              value={formData.nombre}
              onChange={handleChange}
            />

            <label className="block text-sm font-semibold text-slate-700" htmlFor="correo">
              Correo
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              aria-label="Correo"
              className="focus-ring w-full rounded-xl border border-emerald-200 bg-white px-4 py-3"
              value={formData.correo}
              onChange={handleChange}
            />

            <label className="block text-sm font-semibold text-slate-700" htmlFor="telefono">
              Telefono
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              aria-label="Telefono"
              className="focus-ring w-full rounded-xl border border-emerald-200 bg-white px-4 py-3"
              value={formData.telefono}
              onChange={handleChange}
            />

            <label className="block text-sm font-semibold text-slate-700" htmlFor="mensaje">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              aria-label="Mensaje"
              rows="4"
              className="focus-ring w-full rounded-xl border border-emerald-200 bg-white px-4 py-3"
              value={formData.mensaje}
              onChange={handleChange}
            ></textarea>

            <button
              type="submit"
              className="focus-ring inline-flex min-w-[160px] items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-65"
              disabled={loading}
            >
              {loading ? 'Enviando...' : 'Enviar'}
            </button>

            {result.text ? (
              <p className={`text-sm font-semibold ${result.type === 'error' ? 'text-red-700' : 'text-emerald-700'}`}>
                {result.text}
              </p>
            ) : null}
          </form>
        </Reveal>
      </section>

      <section className="section-wrapper pb-10">
        <p className="text-center text-sm text-slate-500">
          Tambien puedes seguirnos en
          {' '}
          <a className="font-semibold text-emerald-700 underline" href="https://www.instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          {', '}
          <a className="font-semibold text-emerald-700 underline" href="https://www.facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
          {' y visitar nuestra ubicacion en '}
          <a className="font-semibold text-emerald-700 underline" href="https://maps.google.com/?q=Quito" target="_blank" rel="noreferrer">
            Google Maps
          </a>
          .
        </p>
      </section>
    </>
  )
}

export default HomePage
