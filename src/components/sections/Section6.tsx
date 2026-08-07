import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'
import { motion } from 'framer-motion'

export default function Section6() {
  const { ref: inViewRef, inView } = useInView({ threshold: 0.4 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView || !containerRef.current) return

    const cards = containerRef.current.querySelectorAll('.dashboard-card')
    cards.forEach((card, idx) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, delay: idx * 0.15, ease: 'power3.out' }
      )
    })
  }, [inView])

  const metrics = [
    { label: 'Indicador de Riesgo', value: 'CRÍTICO', color: 'text-red-400', bg: 'bg-red-500/10' },
    { label: 'Nivel de Madurez', value: '28%', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { label: 'Cumplimiento Legal', value: '35%', color: 'text-orange-400', bg: 'bg-orange-500/10' },
    { label: 'Controles Implementados', value: '12/89', color: 'text-green-400', bg: 'bg-green-500/10' },
  ]

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.08),_transparent_70%)]" />

      <div ref={containerRef} className="relative z-10 w-full max-w-5xl">
        <h2 className="text-4xl font-bold text-text text-center mb-4">
          Estado Actual de tu Organización
        </h2>
        <p className="text-center text-muted mb-16 max-w-2xl mx-auto">
          Nuestro diagnóstico te proporciona un análisis ejecutivo completo de tu postura de cumplimiento.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              className={`dashboard-card rounded-2xl p-8 border border-border/30 backdrop-blur-sm hover:border-brand/50 transition-all group cursor-pointer overflow-hidden`}
              whileHover={{ y: -5 }}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 ${metric.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <p className="text-sm uppercase tracking-widest text-muted mb-4">
                  {metric.label}
                </p>
                <p className={`text-4xl font-bold ${metric.color}`}>{metric.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-brand/30 bg-brand/10 text-center">
          <p className="text-lg text-text font-semibold">
            Necesitas implementar cambios estratégicos inmediatos.
          </p>
          <p className="text-muted mt-2">
            Solicita un diagnóstico ejecutivo gratuito para un plan de acción específico.
          </p>
        </div>
      </div>
    </section>
  )
}

