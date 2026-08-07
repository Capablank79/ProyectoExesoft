import { motion } from 'framer-motion'
import ContactForm from './ContactForm'

const services = [
  {
    title: 'Gobierno de datos',
    description: 'Definimos roles, políticas y criterios de tratamiento para que el cumplimiento sea auditable y operativo.'
  },
  {
    title: 'Gestión de incidentes',
    description: 'Diseñamos protocolos claros para responder rápido, contener riesgos y mantener continuidad.'
  },
  {
    title: 'Respuesta regulatoria',
    description: 'Transformamos los requisitos legales en procesos documentados y trazables para su empresa.'
  }
]

const steps = [
  {
    label: 'Diagnóstico',
    copy: 'Mapeamos procesos, datos y brechas para obtener una fotografía real del estado actual.'
  },
  {
    label: 'Priorización',
    copy: 'Definimos acciones críticas, responsables y plazos para reducir riesgo de forma inmediata.'
  },
  {
    label: 'Acompañamiento',
    copy: 'Implementamos controles y documentación con seguimiento continuo para sostener resultados.'
  }
]

export default function ProductionLanding() {
  return (
    <div className="bg-background text-text">
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,174,239,0.18),_transparent_35%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-brand">
                Privacidad, cumplimiento y continuidad
              </div>
              <div className="flex flex-col gap-6">
                <img src="/EXESOFT-logo.png" alt="EXESOFT" className="h-60 w-auto max-w-[560px] sm:h-72 lg:h-80" />
                <p className="text-sm uppercase tracking-[0.35em] text-brand">Consultoría en cumplimiento y gestión de datos</p>
              </div>
              <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                Convertimos los requisitos regulatorios en controles operativos claros y escalables.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                Diagnóstico, estrategia y acompañamiento estructurado para cumplir con la Ley 21.719 sin frenar la operación.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="#contacto" className="rounded-full bg-brand px-8 py-4 text-center text-base font-semibold text-white transition hover:bg-brand/90">
                  Solicitar diagnóstico ejecutivo
                </a>
                <a href="#como-trabajamos" className="rounded-full border border-brand/30 bg-white/5 px-8 py-4 text-center text-base font-semibold text-text transition hover:bg-white/10">
                  Ver metodología
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-[32px] border border-border/70 bg-surface/90 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl"
            >
              <div className="space-y-6">
                <div className="rounded-3xl border border-brand/20 bg-brand/10 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-brand">Estado actual</p>
                  <p className="mt-4 text-4xl font-semibold text-text">95%</p>
                  <p className="mt-2 text-base text-muted">de las empresas aún no cuentan con un programa formal de privacidad y cumplimiento.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {['Inventario de datos', 'Protocolos de respuesta', 'Controles internos', 'Evidencia documental'].map((item) => (
                    <div key={item} className="rounded-3xl border border-white/10 bg-[#0A1325] p-5 text-base text-muted">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand">Qué hacemos</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-text sm:text-4xl">
              Estrategia de cumplimiento con resultados medibles.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((item) => (
              <div key={item.title} className="glass rounded-3xl border border-white/10 p-8">
                <h3 className="text-xl font-semibold text-text">{item.title}</h3>
                <p className="mt-4 text-base leading-8 text-muted font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como-trabajamos" className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-brand/20 bg-surface/90 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand">Cómo trabajamos</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">
                Tres etapas para avanzar con seguridad.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Acompañamos la transición hacia una operación segura y regulada, con controles y reportes claros.
              </p>
            </div>
            <div className="grid gap-4">
              {steps.map((step) => (
                <div key={step.label} className="rounded-3xl border border-white/10 bg-[#091126] p-8">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-background">
                      {step.label.charAt(0)}
                    </div>
                    <h3 className="text-xl font-semibold text-text">{step.label}</h3>
                  </div>
                  <p className="mt-4 text-base leading-7 text-muted font-light">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-border/50 bg-[#06101f] p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand">Diagnóstico inicial</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">
                Detectamos brechas clave para actuar con rapidez.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Generamos un informe ejecutivo con los hallazgos, prioridades y recomendaciones de corto plazo.
              </p>
            </div>
            <div id="contacto">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
