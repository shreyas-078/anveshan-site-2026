import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function VioletParticles() {
  const ref = useRef<THREE.Points>(null!)

  const positions = useMemo(() => {
    const count = 3000
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.02
      ref.current.rotation.y -= delta * 0.03
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#8A2BE2"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={[3, 0, -4]}>
      <torusKnotGeometry args={[1.2, 0.3, 128, 16]} />
      <meshStandardMaterial
        color="#8A2BE2"
        wireframe
        emissive="#6a1eb0"
        emissiveIntensity={0.5}
        transparent
        opacity={0.35}
      />
    </mesh>
  )
}

function FloatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 + 1) * 0.4
    }
  })

  return (
    <mesh ref={meshRef} position={[-3.5, 0.5, -5]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#9d45f5"
        wireframe
        emissive="#8A2BE2"
        emissiveIntensity={0.4}
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}

interface ParticleBackgroundProps {
  reduced?: boolean
}

export function ParticleBackground({ reduced = false }: ParticleBackgroundProps) {
  if (reduced) {
    // CSS-only fallback for low-end devices
    return (
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 70% 30%, rgba(138,43,226,0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 20% 80%, rgba(106,30,176,0.12) 0%, transparent 50%)
          `,
        }}
      />
    )
  }

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 70 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} color="#8A2BE2" intensity={1} />
        <Suspense fallback={null}>
          <VioletParticles />
          <FloatingGeometry />
          <FloatingIcosahedron />
        </Suspense>
      </Canvas>
    </div>
  )
}
