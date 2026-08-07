import { motion } from 'framer-motion'

const reasons = [
  { title: "Experiencia", text: "Años liderando proyectos de transformación digital y ciberseguridad." },
  { title: "Gobierno", text: "Metodologías probadas para el gobierno de datos corporativos." },
  { title: "ISO 27001", text: "Implementación alineada con los más altos estándares internacionales." },
  { title: "Protección", text: "Enfoque técnico de seguridad desde el diseño (Privacy by Design)." },
  { title: "Seguridad", text: "Blindaje de infraestructura crítica y mitigación de amenazas." },
  { title: "Cumplimiento", text: "Traducción de requisitos legales en controles técnicos ejecutables." }
]

export default function Section10() {
  return (
    <section className="w-full min-h-screen bg-background py-32 px-6 relative overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[200px] pointer-events-none rounded-full"></div>
      
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 md:mb-32 text-center"
        >
          <h2 className="text-[48px] md:text-[72px] font-bold text-white tracking-tighter">¿Por qué EXESOFT?</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-12 rounded-[32px] border border-white/5 hover:bg-white/5 transition-colors group"
            >
              <h3 className="text-[32px] font-bold text-white mb-6 group-hover:text-primary transition-colors">{reason.title}</h3>
              <p className="text-[18px] text-gray font-light leading-relaxed">{reason.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
