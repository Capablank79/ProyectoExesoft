import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: "¿A qué empresas aplica la nueva Ley 21.719?",
    a: "Aplica a cualquier empresa que recolecte, almacene o procese datos personales de chilenos. Si tiene clientes, empleados o proveedores, la ley le aplica."
  },
  {
    q: "¿Cuándo comienzan las fiscalizaciones?",
    a: "La ley establece un período de adaptación, pero los procesos de cumplimiento toman entre 6 a 12 meses. Actuar ahora es imperativo."
  },
  {
    q: "¿Qué pasa si sufro una filtración de datos?",
    a: "Debe notificar a la Agencia en plazos muy breves. No hacerlo constituye una infracción gravísima con multas de hasta 20.000 UTM."
  },
  {
    q: "¿Cuánto dura el proceso de diagnóstico?",
    a: "Un diagnóstico inicial toma entre 2 a 4 semanas, entregando un plan de acción priorizado para cerrar las brechas críticas."
  }
]

export default function Section11() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="w-full min-h-screen bg-surface py-32 px-6 flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-[48px] font-bold text-white mb-16 text-center tracking-tighter">Preguntas Frecuentes</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={i} className={`glass rounded-2xl border ${isOpen ? 'border-primary/50' : 'border-white/5'} overflow-hidden transition-colors duration-500`}>
                <button 
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left"
                >
                  <span className="text-[20px] md:text-[24px] font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`text-primary transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} size={24} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 text-[18px] text-gray font-light">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
