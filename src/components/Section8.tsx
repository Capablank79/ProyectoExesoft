import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const methodology = [
  "Assessment",
  "Discovery",
  "Governance",
  "Implementation",
  "Training",
  "Validation",
  "Continuous Improvement"
]

export default function Section8() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.step-item')
      
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + wrapperRef.current?.offsetWidth
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="w-full h-screen bg-background flex flex-col justify-center overflow-hidden relative">
      <div className="absolute top-20 left-12 md:left-24 z-10">
        <h2 className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Metodología</h2>
        <h3 className="text-[32px] md:text-[48px] font-bold text-white leading-tight">Proceso Estructurado</h3>
      </div>

      <div ref={wrapperRef} className="flex items-center w-[400vw] h-full relative">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2"></div>
        
        {methodology.map((step, idx) => (
          <div 
            key={idx}
            className="step-item w-screen flex flex-col items-center justify-center relative"
          >
            <div className="w-6 h-6 rounded-full bg-primary border-4 border-background z-10 mb-8 shadow-[0_0_15px_rgba(31,107,255,0.8)]"></div>
            <div className="text-[40px] md:text-[64px] font-bold text-white whitespace-nowrap">{step}</div>
            <div className="text-gray mt-4 text-xl font-light">Fase 0{idx + 1}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
