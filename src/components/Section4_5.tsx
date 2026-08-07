import { useRef, useEffect } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  
  const spring = useSpring(0, { stiffness: 50, damping: 20, duration: 2000 })
  const display = useTransform(spring, (current) => 
    `${Math.round(current).toLocaleString('es-CL')}`
  )

  useEffect(() => {
    if (inView) {
      spring.set(value)
    }
  }, [inView, spring, value])

  return <motion.span ref={ref}>{display}</motion.span>
}

export default function Section4_5() {
  const s5Ref = useRef<HTMLDivElement>(null)
  const isS5InView = useInView(s5Ref, { once: true, amount: 0.3 })

  return (
    <>
      {/* SECCIÓN 4 */}
      <section className="w-full min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-red-500/5 blur-[150px] pointer-events-none"></div>
        <div className="text-center relative z-10">
          <div className="text-[100px] md:text-[180px] font-bold text-white leading-none tracking-tighter mb-8">
            <AnimatedNumber value={20000} /> <span className="text-[40px] md:text-[60px] text-gray align-top">UTM</span>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[24px] md:text-[36px] font-light text-gray"
          >
            La protección de datos ya no es una opción.
          </motion.p>
        </div>
      </section>

      {/* SECCIÓN 5 */}
      <section ref={s5Ref} className="w-full min-h-screen bg-surface flex flex-col items-center justify-center relative overflow-hidden px-6">
        {/* Cambio emocional: La pantalla se ilumina */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isS5InView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-surface to-background pointer-events-none"
        ></motion.div>
        
        <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={isS5InView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 50, filter: "blur(10px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h2 className="text-primary font-semibold tracking-widest uppercase text-sm mb-6">Su Socio Estratégico</h2>
            <img src="/EXESOFT.jpg" alt="EXESOFT" className="h-16 mx-auto mb-12 object-contain" />
            <h3 className="text-[40px] md:text-[64px] font-bold text-white leading-tight mb-8">
              Transformamos la incertidumbre legal en <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow">continuidad operacional.</span>
            </h3>
            <p className="text-[20px] md:text-[24px] text-gray font-light max-w-3xl mx-auto">
              Más que proveedores, somos el escudo que blinda los procesos críticos de su empresa frente a la nueva Agencia de Protección de Datos.
            </p>
          </motion.div>

          {/* Ilustración premium abstracta */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isS5InView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            className="w-full max-w-3xl h-[400px] mt-20 rounded-3xl glass border border-white/10 relative overflow-hidden flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            <div className="w-64 h-64 rounded-full border-[1px] border-primary/30 flex items-center justify-center animate-[spin_20s_linear_infinite]">
              <div className="w-48 h-48 rounded-full border-[1px] border-glow/40 flex items-center justify-center animate-[spin_15s_linear_infinite_reverse]">
                <div className="w-32 h-32 rounded-full bg-primary/20 blur-[20px]"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold tracking-widest text-lg">EXESOFT SHIELD</div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
