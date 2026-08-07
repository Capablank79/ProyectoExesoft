import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import * as THREE from 'three'

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// Partículas estilo red neuronal
function Particles() {
  const count = 3000
  const mesh = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Generar posiciones aleatorias
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40
      const y = (Math.random() - 0.5) * 40
      const z = (Math.random() - 0.5) * 40
      const factor = Math.random() * 0.5 + 0.5
      const speed = (Math.random() * 0.01 + 0.005) * (Math.random() < 0.5 ? -1 : 1)
      temp.push({ x, y, z, factor, speed })
    }
    return temp
  }, [count])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Movimiento suave y lento de las partículas y reacción al mouse
    particles.forEach((particle, i) => {
      let { x, y, z, factor, speed } = particle

      // Movimiento natural
      const t = time * speed
      const mx = x + Math.cos(t) * factor * 2
      const my = y + Math.sin(t) * factor * 2
      const mz = z + Math.cos(t) * factor * 2

      // Reacción al mouse (state.pointer)
      const mouseX = state.pointer.x * 5
      const mouseY = state.pointer.y * 5

      // Acercar suavemente hacia el mouse si está cerca
      const dx = mouseX - mx
      const dy = mouseY - my
      const dist = Math.sqrt(dx * dx + dy * dy)
      
      let finalX = mx
      let finalY = my

      if (dist < 10) {
        finalX += dx * 0.02
        finalY += dy * 0.02
      }

      dummy.position.set(finalX, finalY, mz)
      dummy.updateMatrix()
      if (mesh.current) {
        mesh.current.setMatrixAt(i, dummy.matrix)
      }
    })
    
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#1F6BFF" transparent opacity={0.6} />
    </instancedMesh>
  )
}

function Scene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <fog attach="fog" args={['#050816', 10, 25]} />
        <ambientLight intensity={0.5} />
        <Particles />
      </Canvas>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Glow de fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full z-0 pointer-events-none"></div>
      
      <Scene />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Logo EXESOFT */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-20"
        >
          <img src="/EXESOFT.jpg" alt="EXESOFT" className="h-16 object-contain" />
        </motion.div>

        {/* Textos */}
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
          className="text-[72px] font-bold text-white mb-6 leading-tight tracking-tight"
        >
          La Ley cambió.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 2, delay: 2.5, ease: "easeInOut" }}
          className="text-[26px] text-gray font-light mb-16"
        >
          ¿Está preparada su organización?
        </motion.h2>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button
            onClick={() => scrollToSection('contacto')}
            className="bg-primary hover:bg-glow text-white px-10 py-4 rounded-full text-[18px] font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(31,107,255,0.4)] hover:shadow-[0_0_30px_rgba(77,163,255,0.6)]"
          >
            Solicitar Diagnóstico
          </button>
          <button
            onClick={() => scrollToSection('metodologia')}
            className="glass text-white hover:bg-white/5 px-10 py-4 rounded-full text-[18px] font-semibold transition-all duration-300"
          >
            Conocer Metodología
          </button>
        </motion.div>
      </div>
    </section>
  )
}
