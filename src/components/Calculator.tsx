import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const questions = [
  "¿Procesa datos personales de clientes, empleados o proveedores?",
  "¿Utiliza sistemas de videovigilancia (CCTV) en sus instalaciones?",
  "¿Transfiere datos a proveedores externos (ej. software de remuneraciones, CRM en la nube)?",
  "¿Recolecta datos sensibles (salud, biometría, afiliación sindical)?",
  "¿Tiene presencia digital (sitio web, e-commerce, app) que recabe información?"
]

export default function Calculator() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  
  const handleAnswer = (yes: boolean) => {
    setAnswers([...answers, yes])
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setCurrentQuestion(questions.length)
    }
  }

  const yesCount = answers.filter(a => a).length
  const totalAnswered = answers.length
  const progress = totalAnswered > 0 ? (yesCount / totalAnswered) : 0
  
  let riskLabel = "Desconocido"
  let riskColor = "text-gray"
  let glowColor = "rgba(154, 167, 184, 0.1)"
  let rotation = -90

  if (totalAnswered > 0) {
    if (progress < 0.2) {
      riskLabel = "Bajo"
      riskColor = "text-green-400"
      glowColor = "rgba(74, 222, 128, 0.2)"
      rotation = -45
    } else if (progress <= 0.6) {
      riskLabel = "Medio"
      riskColor = "text-yellow-400"
      glowColor = "rgba(250, 204, 21, 0.2)"
      rotation = 0
    } else {
      riskLabel = "Crítico"
      riskColor = "text-red-500"
      glowColor = "rgba(239, 68, 68, 0.2)"
      rotation = 90
    }
  }

  const isFinished = currentQuestion === questions.length

  return (
    <section className="w-full min-h-screen bg-background flex flex-col items-center justify-center py-32 px-6 relative overflow-hidden">
      {/* Dynamic Glow based on risk */}
      <motion.div 
        animate={{ backgroundColor: glowColor }}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[150px] pointer-events-none rounded-full z-0"
      ></motion.div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 items-center">
        
        {/* Preguntas */}
        <div className="flex flex-col justify-center min-h-[300px]">
          {!isFinished ? (
            <>
              <div className="text-primary font-medium tracking-widest uppercase text-sm mb-4">Pregunta {currentQuestion + 1} de {questions.length}</div>
              <AnimatePresence mode="wait">
                <motion.h3
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-[32px] font-bold text-white mb-12 leading-tight"
                >
                  {questions[currentQuestion]}
                </motion.h3>
              </AnimatePresence>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => handleAnswer(true)}
                  className="flex-1 glass hover:bg-white/10 text-white py-4 rounded-xl text-lg font-medium transition-colors"
                >
                  Sí
                </button>
                <button 
                  onClick={() => handleAnswer(false)}
                  className="flex-1 glass hover:bg-white/10 text-white py-4 rounded-xl text-lg font-medium transition-colors"
                >
                  No
                </button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-[40px] font-bold text-white mb-6 leading-tight">Análisis Completado</h3>
              <p className="text-xl text-gray mb-8">
                Basado en sus respuestas, su organización procesa información sujeta a la Ley 21.719 y requiere medidas inmediatas para evitar multas.
              </p>
              <button
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="bg-primary hover:bg-glow text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(31,107,255,0.4)]"
              >
                Agendar Diagnóstico Profundo
              </button>
            </motion.div>
          )}
        </div>

        {/* Velocímetro visual */}
        <div className="glass p-12 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-gray uppercase tracking-widest text-sm font-medium mb-12">Nivel de Exposición</div>
          
          <div className="relative w-64 h-32 overflow-hidden mb-6">
            {/* Arco del velocímetro */}
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full border-[24px] border-surface border-t-green-500 border-r-yellow-400 border-b-red-500 border-l-surface rotate-45 opacity-50"></div>
            
            {/* Aguja */}
            <motion.div 
              className="absolute bottom-0 left-1/2 w-2 h-28 bg-white origin-bottom rounded-full shadow-lg"
              initial={{ rotate: -90 }}
              animate={{ rotate: rotation, x: "-50%" }}
              transition={{ type: "spring", stiffness: 40, damping: 15 }}
            ></motion.div>
            
            {/* Centro */}
            <div className="absolute bottom-0 left-1/2 w-8 h-8 bg-surface border-4 border-white rounded-full -translate-x-1/2 translate-y-1/2 z-10"></div>
          </div>

          <motion.div 
            key={riskLabel}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-[48px] font-bold ${riskColor}`}
          >
            {riskLabel}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
