import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Particle {
  pos: THREE.Vector3
  vel: THREE.Vector3
}

export default function ParticleNetwork() {
  const mountRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x050816, 0.1)
    mountRef.current.appendChild(renderer.domElement)

    // Create particles
    const particleCount = 80
    const particles: Particle[] = []
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      particles.push({
        pos: new THREE.Vector3(
          positions[i * 3],
          positions[i * 3 + 1],
          positions[i * 3 + 2]
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
      })
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0x1f6bff,
      size: 0.15,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    particlesRef.current = particles

    // Mouse tracking
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', onMouseMove)

    // Animation loop
    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      // Update particles
      particles.forEach((p, i) => {
        // Slow movement
        p.pos.add(p.vel)

        // Bounds
        if (Math.abs(p.pos.x) > 10) p.vel.x *= -1
        if (Math.abs(p.pos.y) > 10) p.vel.y *= -1
        if (Math.abs(p.pos.z) > 10) p.vel.z *= -1

        // Attract to mouse
        const mousePos = new THREE.Vector3(
          mouseRef.current.x * 10,
          mouseRef.current.y * 10,
          2
        )
        const dir = mousePos.clone().sub(p.pos).normalize().multiplyScalar(0.001)
        p.vel.add(dir)

        positions[i * 3] = p.pos.x
        positions[i * 3 + 1] = p.pos.y
        positions[i * 3 + 2] = p.pos.z
      })

      ;(geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(animationId)
      renderer.dispose()
      mountRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />
}

