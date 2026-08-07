import { motion } from 'framer-motion'

export default function Section12() {
  return (
    <section className="w-full h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/10 via-black to-black pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
        <motion.img 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          src="/EXESOFT.jpg" alt="EXESOFT" className="h-16 mb-16 object-contain" 
        />
        
        <motion.h2 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-[48px] md:text-[80px] font-bold text-white leading-tight tracking-tighter mb-16"
        >
          La próxima fiscalización <span className="text-red-500">no avisará.</span>
        </motion.h2>

        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="bg-primary hover:bg-glow text-white px-12 py-6 rounded-full text-[24px] font-bold transition-all shadow-[0_0_40px_rgba(31,107,255,0.4)] hover:shadow-[0_0_60px_rgba(77,163,255,0.6)]"
        >
          Solicitar Diagnóstico
        </motion.button>
      </div>
    </section>
  )
}
