import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'
import { motion } from 'framer-motion'

export default function Section5() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.5 })

  useEffect(() => {
    if (!inView || !containerRef.current) return

    gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
    )
  }, [inView])

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-gradient-to-b from-background via-surface/30 to-background flex items-center justify-center overflow-hidden px-6"
    >
      {/* Bright gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.15),_transparent_60%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-glow/20 rounded-full blur-3xl" />
      </div>

      <div ref={containerRef} className="relative z-10 text-center max-w-4xl space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/EXESOFT-logo.png"
            alt="EXESOFT"
            className="h-32 mx-auto mb-8 drop-shadow-2xl"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text leading-tight"
        >
          Tu socio estratégico en protección de datos.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl sm:text-2xl text-muted leading-relaxed max-w-2xl mx-auto"
        >
          No somos un proveedor más. Somos un aliado estratégico que transforma el riesgo regulatorio en ventaja competitiva.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
        >
          <div className="flex items-center gap-3 text-lg text-muted">
            <span className="w-2 h-2 bg-brand rounded-full" />
            <span>15+ años implementando Ley 21.719</span>
          </div>
          <div className="flex items-center gap-3 text-lg text-muted">
            <span className="w-2 h-2 bg-glow rounded-full" />
            <span>100% de proyectos exitosos</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

