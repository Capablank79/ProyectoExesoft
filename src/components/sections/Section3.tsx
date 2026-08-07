import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Section3() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 })

  const timeline = [
    { step: 'Empresa', icon: '🏢' },
    { step: 'Clientes', icon: '👥' },
    { step: 'Datos', icon: '📊' },
    { step: 'Brecha', icon: '⚠️' },
    { step: 'Incidente', icon: '🔴' },
    { step: 'Denuncia', icon: '📋' },
    { step: 'Fiscalización', icon: '🔍' },
    { step: 'Sanción', icon: '⚡' },
  ]

  useEffect(() => {
    if (!inView || !containerRef.current) return

    const items = containerRef.current.querySelectorAll('.timeline-item')

    items.forEach((item, idx) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: idx % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          delay: idx * 0.15,
        }
      )
    })
  }, [inView])

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(77,163,255,0.08),_transparent_80%)]" />

      <div ref={containerRef} className="relative z-10 max-w-3xl w-full">
        <h2 className="text-4xl font-bold text-text mb-16 text-center">
          El camino hacia el riesgo
        </h2>

        <div className="space-y-6">
          {timeline.map((item, idx) => (
            <div
              key={item.step}
              className="timeline-item flex items-center gap-6 group cursor-pointer"
            >
              {/* Line */}
              <div className="w-1 h-20 bg-gradient-to-b from-brand via-glow to-brand/20 group-hover:h-24 transition-all" />

              {/* Content */}
              <div className="flex-1 bg-surface/50 backdrop-blur rounded-2xl p-6 border border-border/30 group-hover:border-brand/50 transition-all">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{item.icon}</span>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-muted">Paso {idx + 1}</p>
                    <h3 className="text-2xl font-bold text-text">{item.step}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final warning */}
        <div className="mt-16 text-center p-8 rounded-2xl border-2 border-red-500/30 bg-red-500/10">
          <p className="text-lg text-red-400 font-semibold">
            Cada paso expone tu organización a mayor riesgo regulatorio.
          </p>
        </div>
      </div>
    </section>
  )
}

