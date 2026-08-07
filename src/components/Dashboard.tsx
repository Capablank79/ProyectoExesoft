import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Activity, ShieldAlert, FileCheck, Server, AlertOctagon } from 'lucide-react'

export default function Dashboard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <section ref={containerRef} className="w-full min-h-screen bg-surface flex flex-col items-center justify-center py-32 px-6 relative overflow-hidden">
      {/* Luces de fondo del dashboard */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[150px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-[48px] font-bold tracking-tight text-white mb-4">Control Total.</h2>
        <p className="text-[20px] text-gray font-light">Visibilidad en tiempo real de su postura de cumplimiento.</p>
      </motion.div>

      {/* Estructura del Dashboard Futurista */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="w-full max-w-6xl glass rounded-3xl p-8 md:p-12 relative z-10 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Indicador de Riesgo - Panel Principal */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass rounded-2xl p-8 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px]"></div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[18px] text-gray font-medium flex items-center gap-2">
              <Activity size={20} className="text-primary" /> Nivel de Madurez
            </h3>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">OPTIMIZADO</span>
          </div>
          
          <div className="flex items-end gap-6">
            <div className="text-[84px] font-bold text-white leading-none tracking-tighter">
              94<span className="text-[32px] text-gray">%</span>
            </div>
            <div className="pb-4">
              <div className="text-green-400 flex items-center gap-1 text-sm font-medium mb-1">
                +12% este mes
              </div>
              <p className="text-gray text-sm">Basado en 142 controles ISO 27001 y Ley 21.719</p>
            </div>
          </div>

          {/* Gráfico simulado */}
          <div className="mt-12 h-32 w-full flex items-end gap-2">
            {[40, 45, 30, 50, 65, 55, 70, 85, 80, 94].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={isInView ? { height: `${h}%` } : { height: 0 }}
                transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                className="flex-1 bg-gradient-to-t from-primary/20 to-primary/80 rounded-t-sm"
              ></motion.div>
            ))}
          </div>
        </motion.div>

        {/* Panel Secundario - Riesgos */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-8 border border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="text-[18px] text-gray font-medium flex items-center gap-2 mb-8">
              <ShieldAlert size={20} className="text-red-400" /> Riesgo Residual
            </h3>
            <div className="text-[56px] font-bold text-white leading-none mb-2">Bajo</div>
            <p className="text-gray text-sm">3 vulnerabilidades menores detectadas en endpoints.</p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="w-full bg-background rounded-full h-2 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} animate={isInView ? { width: "15%" } : { width: 0 }} 
                transition={{ duration: 1, delay: 1 }}
                className="bg-red-500 h-full"
              ></motion.div>
            </div>
          </div>
        </motion.div>

        {/* Paneles Inferiores */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-6 border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <FileCheck size={24} />
          </div>
          <div>
            <div className="text-[24px] font-bold text-white">100%</div>
            <div className="text-gray text-sm">Evidencias Cargadas</div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-2xl p-6 border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-glow/20 flex items-center justify-center text-glow">
            <Server size={24} />
          </div>
          <div>
            <div className="text-[24px] font-bold text-white">24/7</div>
            <div className="text-gray text-sm">Monitoreo Activo</div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-2xl p-6 border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
            <AlertOctagon size={24} />
          </div>
          <div>
            <div className="text-[24px] font-bold text-white">0</div>
            <div className="text-gray text-sm">Brechas Detectadas</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
