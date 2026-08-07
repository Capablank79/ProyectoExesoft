import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Section2() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.5 })

  return (
    <section 
      ref={containerRef}
      className="w-full min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden"
    >
      <div className="text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="text-[26px] md:text-[36px] font-light text-gray mb-20"
        >
          "La mayoría de las organizaciones cree estar preparada."
        </motion.p>

        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 2, delay: 3, ease: "easeInOut" }}
          className="text-[32px] md:text-[48px] font-semibold text-white"
        >
          "Muchas están equivocadas."
        </motion.p>
      </div>
    </section>
  )
}
