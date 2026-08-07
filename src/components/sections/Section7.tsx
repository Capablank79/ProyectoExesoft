import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Section7() {
  const [q1, setQ1] = useState(50)
  const [q2, setQ2] = useState(50)
  const [q3, setQ3] = useState(50)
  const [riskScore, setRiskScore] = useState(50)

  useEffect(() => {
    const newScore = Math.round((q1 + q2 + q3) / 3)
    setRiskScore(newScore)
  }, [q1, q2, q3])

  const getRiskLevel = () => {
    if (riskScore > 70) return { level: 'CRÍTICO', color: 'text-red-500', bgColor: 'bg-red-500/20' }
    if (riskScore > 40) return { level: 'ALTO', color: 'text-orange-500', bgColor: 'bg-orange-500/20' }
    return { level: 'MODERADO', color: 'text-yellow-500', bgColor: 'bg-yellow-500/20' }
  }

  const risk = getRiskLevel()

  const questions = [
    {
      label: '¿Cuántos datos personales procesas anualmente?',
      description: 'Estima en base a tus registros',
    },
    {
      label: '¿Cuántos sistemas contienen datos sensibles?',
      description: 'Incluye bases de datos, servidores, archivos',
    },
    {
      label: '¿Cuál es tu madurez en cumplimiento actual?',
      description: 'Autoevaluación de 0-100%',
    },
  ]

  return (
    <section className="relative min-h-screen bg-background flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.1),_transparent_70%)]" />

      <div className="relative z-10 w-full max-w-3xl">
        <h2 className="text-4xl font-bold text-text text-center mb-4">
          Calculadora de Riesgo
        </h2>
        <p className="text-center text-muted mb-12">
          Responde estas preguntas para estimar tu nivel de exposición regulatoria
        </p>

        <div className="space-y-8">
          {/* Questions */}
          <div className="grid gap-8">
            {/* Question 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-surface/50 backdrop-blur rounded-2xl p-8 border border-border/30"
            >
              <div className="mb-4">
                <p className="text-text font-semibold mb-2">{questions[0].label}</p>
                <p className="text-sm text-muted">{questions[0].description}</p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={q1}
                onChange={(e) => setQ1(parseInt(e.target.value))}
                className="w-full cursor-pointer"
              />
              <p className="text-right text-muted text-sm mt-2">{q1}%</p>
            </motion.div>

            {/* Question 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface/50 backdrop-blur rounded-2xl p-8 border border-border/30"
            >
              <div className="mb-4">
                <p className="text-text font-semibold mb-2">{questions[1].label}</p>
                <p className="text-sm text-muted">{questions[1].description}</p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={q2}
                onChange={(e) => setQ2(parseInt(e.target.value))}
                className="w-full cursor-pointer"
              />
              <p className="text-right text-muted text-sm mt-2">{q2}%</p>
            </motion.div>

            {/* Question 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-surface/50 backdrop-blur rounded-2xl p-8 border border-border/30"
            >
              <div className="mb-4">
                <p className="text-text font-semibold mb-2">{questions[2].label}</p>
                <p className="text-sm text-muted">{questions[2].description}</p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={q3}
                onChange={(e) => setQ3(parseInt(e.target.value))}
                className="w-full cursor-pointer"
              />
              <p className="text-right text-muted text-sm mt-2">{q3}%</p>
            </motion.div>
          </div>

          {/* Result */}
          <motion.div
            layout
            className={`${risk.bgColor} rounded-2xl p-8 border-2 border-brand/50 text-center`}
          >
            <p className="text-muted uppercase tracking-widest mb-4">Nivel de Riesgo</p>
            <motion.p
              key={riskScore}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`text-6xl font-bold ${risk.color} mb-4`}
            >
              {riskScore}%
            </motion.p>
            <p className={`text-2xl font-bold ${risk.color}`}>{risk.level}</p>
            <p className="text-muted mt-4">
              {riskScore > 70
                ? 'Requiere intervención inmediata. Contacta a nuestro equipo.'
                : riskScore > 40
                  ? 'Necesitas un plan estratégico para reducir exposición.'
                  : 'Tienes una base sólida pero hay margen de mejora.'}
            </p>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <button className="bg-brand text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-glow transition">
              Solicitar Diagnóstico Completo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

