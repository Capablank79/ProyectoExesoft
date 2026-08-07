import { useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import gsap from 'gsap'

export default function Section2() {
  const containerRef = useRef<HTMLDivElement>(null)
  const text1Ref = useRef<HTMLHeadingElement>(null)
  const text2Ref = useRef<HTMLHeadingElement>(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.6 })

  useEffect(() => {
    if (!inView || !text1Ref.current || !text2Ref.current) return

    gsap.fromTo(
      text1Ref.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    gsap.fromTo(
      text2Ref.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1.2 }
    )
  }, [inView])

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-background flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.05),_transparent_70%)]" />

      <div ref={containerRef} className="relative z-10 text-center max-w-4xl space-y-24">
        <h2
          ref={text1Ref}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text leading-tight"
        >
          La mayoría de las organizaciones cree estar preparada.
        </h2>

        <h3
          ref={text2Ref}
          className="text-4xl sm:text-5xl lg:text-6xl font-light text-muted leading-tight"
        >
          Muchas están equivocadas.
        </h3>
      </div>
    </section>
  )
}

