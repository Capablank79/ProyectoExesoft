import { motion } from 'framer-motion'
import ParticleNetwork from '../ParticleNetwork'

export default function Section1() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative w-full h-screen bg-background flex items-center justify-center overflow-hidden">
      {/* Particle network background */}
      <ParticleNetwork />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,_rgba(31,107,255,0.15),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(77,163,255,0.08),_transparent_70%)]" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center space-y-8 px-6 max-w-4xl mx-auto"
      >
        {/* Logo */}
        <motion.div variants={itemVariants}>
          <img
            src="/EXESOFT-logo.png"
            alt="EXESOFT"
            className="h-48 mx-auto drop-shadow-2xl"
          />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl sm:text-7xl lg:text-8xl font-bold text-text leading-tight tracking-tight"
        >
          La Ley cambió.
        </motion.h1>

        {/* Subheading */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl lg:text-4xl font-light text-muted leading-relaxed"
        >
          ¿Está preparada su organización?
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
        >
          La Ley 21.719 de protección de datos ya está en vigencia. Aquellas organizaciones que no hayan implementado controles están expuestas a sanciones de hasta 20.000 UTE.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-glow shadow-lg hover:shadow-brand/50"
          >
            Solicitar Diagnóstico
          </motion.a>
          <motion.a
            href="#como-trabajamos"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-brand text-brand px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-brand/10 hover:border-glow hover:text-glow"
          >
            Conocer Metodología
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center pt-12"
        >
          <svg
            className="w-6 h-6 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}

