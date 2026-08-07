import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  "Empresa",
  "Clientes",
  "Datos",
  "Brecha",
  "Incidente",
  "Denuncia",
  "Fiscalización",
  "Sanción"
]

export default function Section3() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animar la línea vertical
      gsap.fromTo(lineRef.current, 
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1
          }
        }
      )

      // Animar cada paso
      stepsRef.current.forEach((step) => {
        if (!step) return
        gsap.fromTo(step,
          { opacity: 0, x: -50, filter: "blur(10px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            scrollTrigger: {
              trigger: step,
              start: "top 70%",
              end: "bottom 50%",
              scrub: 1
            }
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="w-full min-h-[200vh] bg-background relative py-32">
      <div className="max-w-2xl mx-auto relative h-full flex flex-col justify-between">
        
        {/* Línea vertical central */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
          <div 
            ref={lineRef}
            className="w-full h-full bg-gradient-to-b from-primary via-glow to-red-500 origin-top"
          ></div>
        </div>

        {/* Pasos */}
        <div className="flex flex-col justify-between h-full gap-32 relative z-10 pl-16 md:pl-0">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              ref={el => stepsRef.current[idx] = el}
              className={`flex items-center w-full ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
            >
              <div className={`
                glass px-8 py-6 rounded-2xl md:w-5/12
                ${idx >= 3 ? 'border-red-500/30 bg-red-500/5' : ''}
              `}>
                <h3 className={`text-[24px] md:text-[32px] font-semibold tracking-tight ${idx >= 3 ? 'text-red-400' : 'text-white'}`}>
                  {step}
                </h3>
              </div>
              
              {/* Punto en la línea (sólo visible en desktop para alinear correctamente o manejado distinto) */}
              <div className="hidden md:block absolute left-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full -translate-x-1/2" style={{ top: `calc(${(idx / (steps.length - 1)) * 100}% + 24px)` }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
