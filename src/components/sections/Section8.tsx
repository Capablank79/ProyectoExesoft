import { useRef, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Section8() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 })

  const stages = [
    { num: 1, name: 'Assessment', desc: 'Evaluación de estado actual' },
    { num: 2, name: 'Discovery', desc: 'Mapeo de procesos y brechas' },
    { num: 3, name: 'Governance', desc: 'Diseño de marcos de cumplimiento' },
    { num: 4, name: 'Implementation', desc: 'Implementación de controles' },
    { num: 5, name: 'Training', desc: 'Capacitación del equipo' },
    { num: 6, name: 'Validation', desc: 'Validación y auditoría' },
    { num: 7, name: 'Continuous Improvement', desc: 'Monitoreo continuo' },
  ]

  useEffect(() => {
    if (!inView || !containerRef.current) return

    const circles = containerRef.current.querySelectorAll('.stage-circle')
    const lines = containerRef.current.querySelectorAll('.stage-line')

    circles.forEach((circle, idx) => {
      gsap.fromTo(
        circle,
        { scale: 0.3, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          delay: idx * 0.12,
          ease: 'back.out',
        }
      )
    })

    lines.forEach((line, idx) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.4,
          delay: idx * 0.12 + 0.1,
          ease: 'power2.out',
          transformOrigin: 'left center',
        }
      )
    })
  }, [inView])

  return (
    <section ref={inViewRef} className="relative min-h-screen bg-background flex items-center justify-center overflow-hidden px-6 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(77,163,255,0.08),_transparent_70%)]" />

      <div ref={containerRef} className="relative z-10 w-full max-w-6xl">
        <h2 className="text-4xl font-bold text-text text-center mb-4">Nuestra Metodología</h2>
        <p className="text-center text-muted mb-16 max-w-2xl mx-auto">
          7 etapas estructuradas para transformar tu organización en una operación resiliente y compliant.
        </p>

        {/* Timeline horizontal scroll friendly */}
        <div className="flex gap-4 overflow-x-auto pb-8 items-stretch">
          {stages.map((stage, idx) => (
            <div key={stage.name} className="flex-shrink-0 flex flex-col items-center min-w-max">
              {/* Circle */}
              <div className="stage-circle relative mb-8">
                <div className="w-20 h-20 rounded-full bg-brand/20 border-2 border-brand flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand">{stage.num}</span>
                </div>
              </div>

              {/* Stage info */}
              <div className="text-center mb-4 max-w-xs">
                <h3 className="text-lg font-bold text-text mb-2">{stage.name}</h3>
                <p className="text-sm text-muted">{stage.desc}</p>
              </div>

              {/* Line to next (except last) */}
              {idx < stages.length - 1 && (
                <div className="stage-line absolute top-10 left-full w-12 h-1 bg-gradient-to-r from-brand to-glow" />
              )}
            </div>
          ))}
        </div>

        {/* Desktop version (hidden on mobile) */}
        <div className="hidden lg:block mt-20 space-y-6">
          <div className="grid grid-cols-7 gap-4">
            {stages.map((stage) => (
              <div key={stage.name} className="text-center">
                <div className="w-16 h-16 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-brand">{stage.num}</span>
                </div>
                <h3 className="font-semibold text-text text-sm mb-2">{stage.name}</h3>
                <p className="text-xs text-muted">{stage.desc}</p>
              </div>
            ))}
          </div>
          <div className="h-1 bg-gradient-to-r from-brand via-glow to-brand mt-8" />
        </div>
      </div>
    </section>
  )
}

