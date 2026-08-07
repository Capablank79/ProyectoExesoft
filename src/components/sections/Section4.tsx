import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'

export default function Section4() {
  const numberRef = useRef<HTMLHeadingElement>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.5 })

  useEffect(() => {
    if (!inView || !numberRef.current) return

    const obj = { value: 0 }

    gsap.to(obj, {
      value: 20000,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = Math.floor(obj.value).toLocaleString('es-CL')
        }
      },
    })
  }, [inView])

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.1),_transparent_70%)]" />
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-brand/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-glow/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 text-center space-y-8">
        <div>
          <p className="text-xl uppercase tracking-widest text-muted mb-4">Multa Máxima</p>
          <h1
            ref={numberRef}
            className="text-8xl sm:text-9xl font-bold text-brand drop-shadow-lg"
          >
            0
          </h1>
          <p className="text-2xl text-muted mt-4">UTE</p>
        </div>

        <p className="text-3xl sm:text-4xl font-light text-text max-w-3xl leading-relaxed">
          La protección de datos ya no es una opción.
        </p>

        <p className="text-lg text-muted max-w-2xl leading-relaxed">
          Cada día que pasa sin implementar controles aumenta tu exposición regulatoria bajo la Ley 21.719.
        </p>
      </div>
    </section>
  )
}

