import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown } from 'lucide-react'

export default function Section11() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 })

  const faqs = [
    {
      question: '¿Cuál es el primer paso del proceso?',
      answer:
        'Realizamos un diagnóstico ejecutivo de tu organización, evaluando procesos, sistemas y cumplimiento actual. Este análisis produce un informe con hallazgos críticos y un plan de acción estructurado de 90 días.',
    },
    {
      question: '¿Cuánto tiempo toma implementar?',
      answer:
        'Depende de tu complejidad y envergadura. Organizaciones pequeñas: 3 meses. Medianas: 4-6 meses. Grandes: 6-12 meses. Incluye assessment, diseño, implementación, capacitación y validación.',
    },
    {
      question: '¿Qué cubre exactamente el servicio?',
      answer:
        'Cubrimos todo: governance, políticas, procesos, sistemas, capacitación, documentación y soporte continuo. También incluimos protocolos de incidentes, comunicación regulatoria y auditoría interna.',
    },
    {
      question: '¿Trabajan con empresas pequeñas?',
      answer:
        'Sí. Adaptamos nuestra metodología a cualquier tamaño y presupuesto. Tenemos planes desde diagnóstico básico hasta implementación completa. El objetivo es que cualquier empresa cumpla con la Ley 21.719.',
    },
    {
      question: '¿Ofrecen soporte post-implementación?',
      answer:
        'Sí. Incluimos 12 meses de soporte post-implementación con monitoreo continuo, actualizaciones de políticas y asistencia en cambios regulatorios. Opciones de soporte extendido también disponibles.',
    },
    {
      question: '¿Qué garantías tienen?',
      answer:
        'Garantizamos cumplimiento 100% con la Ley 21.719 según el scope acordado. Si hay brechas post-implementación causadas por nuestro trabajo, realizamos correcciones sin costo adicional.',
    },
  ]

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(77,163,255,0.08),_transparent_70%)]" />

      <div className="relative z-10 w-full max-w-3xl">
        <h2 className="text-4xl font-bold text-text text-center mb-4">Preguntas Frecuentes</h2>
        <p className="text-center text-muted mb-16">
          Resolvemos tus dudas sobre la Ley 21.719 y nuestro proceso de implementación.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.05 }}
              className="group"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full rounded-2xl border border-border/30 bg-surface/50 backdrop-blur p-6 text-left transition-all hover:border-brand/50 hover:bg-surface/80"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-text pr-4">{faq.question}</h3>
                  <ChevronDown
                    size={24}
                    className={`text-brand flex-shrink-0 transition-transform duration-300 ${
                      openIdx === idx ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-b-2xl border border-t-0 border-border/30 bg-surface/30 p-6 pt-0 text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted mb-6">¿No encuentras la respuesta que buscas?</p>
          <button className="bg-brand text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-glow transition">
            Contacta a Nuestro Equipo
          </button>
        </motion.div>
      </div>
    </section>
  )
}

