import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: "Inventario de Datos",
    desc: "Mapeo profundo de todo el ciclo de vida de los datos personales.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Adecuación Legal",
    desc: "Actualización de políticas, contratos y mecanismos de consentimiento.",
    img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Evaluación de Impacto",
    desc: "Análisis de riesgos (DPIA) para nuevos proyectos tecnológicos.",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200"
  }
]

export default function Section9() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.service-item')
      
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
    <section ref={containerRef} className="w-full h-screen bg-surface flex flex-col justify-center overflow-hidden relative">
      <div ref={wrapperRef} className="flex w-[300vw] h-full">
        {services.map((service, idx) => (
          <div key={idx} className="service-item w-screen h-full flex items-center justify-center p-12">
            <div className="w-full max-w-7xl h-[80vh] rounded-[40px] overflow-hidden relative group">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700 z-10"></div>
              <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000" />
              
              <div className="absolute bottom-0 left-0 w-full p-16 z-20 bg-gradient-to-t from-black via-black/80 to-transparent">
                <h3 className="text-[48px] md:text-[72px] font-bold text-white leading-tight mb-4">{service.title}</h3>
                <p className="text-[24px] text-gray font-light max-w-2xl mb-12">{service.desc}</p>
                <button
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="glass hover:bg-white text-white hover:text-black px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300"
                >
                  Ver Detalles
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
