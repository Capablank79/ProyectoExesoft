import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Section9() {
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 })

  const services = [
    {
      title: 'Consultoría Estratégica',
      description: 'Diagnóstico integral de tu postura de cumplimiento y recomendaciones ejecutivas para fortalecer tu defensa regulatoria.',
      features: ['Evaluación de brechas', 'Matriz de riesgo', 'Plan de acción 90 días'],
      icon: '🎯',
    },
    {
      title: 'Implementación de Controles',
      description: 'Diseño e implementación de frameworks de gobernanza, políticas y procesos alineados con la Ley 21.719.',
      features: ['Framework personalizado', 'Documentación completa', 'Training operacional'],
      icon: '⚙️',
    },
    {
      title: 'Gestión de Incidentes',
      description: 'Protocolos de respuesta rápida y comunicación efectiva ante brechas de datos o eventos de seguridad.',
      features: ['Protocolos 24/7', 'Comunicación regulatoria', 'Seguimiento post-incidente'],
      icon: '🛡️',
    },
    {
      title: 'Capacitación y Soporte',
      description: 'Programas de entrenamiento continuo para asegurar que tu equipo mantenga la postura de cumplimiento.',
      features: ['Workshops personalizados', 'Documentación visual', 'Soporte on-call'],
      icon: '📚',
    },
  ]

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.08),_transparent_70%)]" />

      <div className="relative z-10 w-full max-w-6xl">
        <h2 className="text-4xl font-bold text-text text-center mb-4">Nuestros Servicios</h2>
        <p className="text-center text-muted mb-16 max-w-2xl mx-auto">
          Soluciones integrales diseñadas para transformar el riesgo en ventaja competitiva.
        </p>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-2xl border border-border/30 bg-surface/50 backdrop-blur p-8 hover:border-brand/50 transition-all hover:shadow-lg hover:shadow-brand/20"
            >
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-text mb-4">{service.title}</h3>
              <p className="text-muted mb-6">{service.description}</p>
              <div className="space-y-2 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-brand rounded-full" />
                    <span className="text-sm text-text">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="text-brand font-semibold hover:text-glow transition group-hover:translate-x-2">
                Saber más →
              </button>
            </motion.div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="lg:hidden flex gap-6 overflow-x-auto pb-6">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              className="flex-shrink-0 w-80 rounded-2xl border border-border/30 bg-surface/50 backdrop-blur p-6"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-text mb-3">{service.title}</h3>
              <p className="text-sm text-muted mb-4">{service.description}</p>
              <button className="text-brand font-semibold text-sm">Saber más →</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

