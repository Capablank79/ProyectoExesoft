import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Section12() {
  const { ref: inViewRef, inView } = useInView({ threshold: 0.5 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      ref={inViewRef}
      className="relative min-h-screen bg-gradient-to-b from-background to-surface/50 flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(31,107,255,0.2),_transparent_60%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-glow/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 text-center space-y-12 max-w-3xl"
      >
        {/* Logo */}
        <motion.div variants={itemVariants}>
          <img
            src="/EXESOFT-logo.png"
            alt="EXESOFT"
            className="h-40 mx-auto drop-shadow-2xl"
          />
        </motion.div>

        {/* Main message */}
        <motion.h2
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text leading-tight"
        >
          La próxima fiscalización no avisará.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl text-muted leading-relaxed max-w-2xl mx-auto"
        >
          Desde el 1 de enero de 2024, la Superintendencia de Protección de Datos está auditorando organizaciones. No esperes una notificación previa.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand text-white px-12 py-6 rounded-full font-bold text-lg transition-all hover:bg-glow shadow-lg hover:shadow-brand/50"
          >
            Solicitar Diagnóstico Gratuito
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-brand text-brand px-12 py-6 rounded-full font-bold text-lg transition-all hover:bg-brand/10 hover:border-glow hover:text-glow"
          >
            Descargar Guía Ejecutiva
          </motion.button>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-8 pt-16 border-t border-border/30"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-brand">15+</p>
            <p className="text-sm text-muted mt-2">Años de experiencia</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-brand">200+</p>
            <p className="text-sm text-muted mt-2">Organizaciones protegidas</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-brand">100%</p>
            <p className="text-sm text-muted mt-2">Éxito certificado</p>
          </div>
        </motion.div>

        {/* Closing statement */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-muted italic pt-8"
        >
          "El cumplimiento no es un proyecto. Es una transformación estratégica que EXESOFT lidera."
        </motion.p>
      </motion.div>
    </section>
  )
}

