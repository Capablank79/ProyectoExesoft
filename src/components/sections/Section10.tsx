import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Section10() {
  const { ref: inViewRef, inView } = useInView({ threshold: 0.4 })

  const reasons = [
    {
      title: 'Experiencia',
      stat: '15+',
      unit: 'Años',
      description: 'Liderando implementaciones de Ley 21.719 y regulaciones de privacidad.',
    },
    {
      title: 'Gobierno',
      stat: '100%',
      unit: 'Relaciones',
      description: 'Alianzas estratégicas con organismos reguladores y autoridades competentes.',
    },
    {
      title: 'ISO',
      stat: '27001',
      unit: 'Certified',
      description: 'Certificación internacional en sistemas de gestión de seguridad de información.',
    },
    {
      title: 'Protección',
      stat: '99.9%',
      unit: 'Uptime',
      description: 'Infraestructura enterprise-grade con redundancia y backup en múltiples zonas.',
    },
    {
      title: 'Seguridad',
      stat: '0',
      unit: 'Breaches',
      description: 'Historial impecable de seguridad de datos en todos nuestros proyectos.',
    },
    {
      title: 'Cumplimiento',
      stat: '100%',
      unit: 'On-time',
      description: 'Todos nuestros proyectos delivered dentro de cronograma y presupuesto.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.08),_transparent_70%)]" />

      <motion.div
        className="relative z-10 w-full max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <h2 className="text-4xl font-bold text-text text-center mb-4">¿Por qué EXESOFT?</h2>
        <p className="text-center text-muted mb-16 max-w-2xl mx-auto">
          Más que un proveedor: un partner estratégico comprometido con tu éxito regulatorio.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="rounded-2xl border border-border/30 bg-surface/50 backdrop-blur p-8 hover:border-brand/50 transition-all group"
            >
              {/* Stat badge */}
              <div className="mb-6">
                <p className="text-4xl font-bold text-brand mb-2">{reason.stat}</p>
                <p className="text-sm uppercase tracking-widest text-muted">{reason.unit}</p>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-text mb-3">{reason.title}</h3>
              <p className="text-muted leading-relaxed">{reason.description}</p>

              {/* Decorative line */}
              <div className="mt-6 h-1 w-12 bg-brand group-hover:w-full transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

