import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PresentationControls, Float } from '@react-three/drei'
import * as THREE from 'three'

const V = '#8A2BE2'
const VD = '#4a0a8a'
const VL = '#9d45f5'

/* ── Technical: wireframe icosahedron + inner glow sphere ─── */
function TechnicalMesh() {
  const outerRef = useRef<THREE.Mesh>(null!)
  const innerRef = useRef<THREE.Mesh>(null!)

  const { outer, inner } = useMemo(() => {
    const og = new THREE.IcosahedronGeometry(1.2, 1)
    const om = new THREE.MeshStandardMaterial({ color: V, wireframe: true, emissive: VD, emissiveIntensity: 0.9 })
    const ig = new THREE.SphereGeometry(0.72, 24, 24)
    const im = new THREE.MeshStandardMaterial({ color: VL, emissive: '#3a0870', emissiveIntensity: 1.4, transparent: true, opacity: 0.55 })
    return { outer: new THREE.Mesh(og, om), inner: new THREE.Mesh(ig, im) }
  }, [])

  useFrame((s) => {
    outerRef.current.rotation.y = s.clock.elapsedTime * 0.28
    outerRef.current.rotation.z = s.clock.elapsedTime * 0.11
    innerRef.current.rotation.y = -s.clock.elapsedTime * 0.18
  })

  return (
    <group>
      <primitive ref={outerRef} object={outer} />
      <primitive ref={innerRef} object={inner} />
    </group>
  )
}

/* ── Gaming: fast torusknot ──────────────────────────────── */
function GamingMesh() {
  const ref = useRef<THREE.Mesh>(null!)

  const obj = useMemo(() => {
    const g = new THREE.TorusKnotGeometry(0.9, 0.28, 120, 16)
    const m = new THREE.MeshStandardMaterial({ color: V, wireframe: true, emissive: VD, emissiveIntensity: 1.1 })
    return new THREE.Mesh(g, m)
  }, [])

  useFrame((s) => {
    ref.current.rotation.y = s.clock.elapsedTime * 0.9
    ref.current.rotation.x = s.clock.elapsedTime * 0.35
  })

  return <primitive ref={ref} object={obj} />
}

/* ── Cricket: bat cylinder + orbiting ball ───────────────── */
function CricketMesh() {
  const ballRef = useRef<THREE.Mesh>(null!)

  const { bat, ball } = useMemo(() => {
    const bg = new THREE.CylinderGeometry(0.1, 0.16, 2.2, 8)
    const bm = new THREE.MeshStandardMaterial({ color: V, wireframe: true, emissive: VD, emissiveIntensity: 0.7 })
    const sg = new THREE.SphereGeometry(0.28, 14, 14)
    const sm = new THREE.MeshStandardMaterial({ color: VL, emissive: '#3a0870', emissiveIntensity: 1.4 })
    return { bat: new THREE.Mesh(bg, bm), ball: new THREE.Mesh(sg, sm) }
  }, [])

  useFrame((s) => {
    ballRef.current.position.x = Math.sin(s.clock.elapsedTime * 1.1) * 0.9
    ballRef.current.position.y = 1.5 + Math.cos(s.clock.elapsedTime * 1.1) * 0.3
    ballRef.current.rotation.y = s.clock.elapsedTime * 2
  })

  return (
    <group rotation={[0, 0.2, -0.15]}>
      <primitive object={bat} />
      <primitive ref={ballRef} object={ball} />
    </group>
  )
}

/* ── Table Tennis: paddle disc + bouncing ball ───────────── */
function TableTennisMesh() {
  const ballRef = useRef<THREE.Mesh>(null!)
  const paddleGroupRef = useRef<THREE.Group>(null!)

  const { paddleGroup, ball } = useMemo(() => {
    const pg = new THREE.CylinderGeometry(0.85, 0.85, 0.07, 32)
    const pm = new THREE.MeshStandardMaterial({ color: V, emissive: VD, emissiveIntensity: 0.6, transparent: true, opacity: 0.75 })
    const hg = new THREE.CylinderGeometry(0.07, 0.07, 0.9, 8)
    const hm = new THREE.MeshStandardMaterial({ color: '#5a1090', emissive: VD, emissiveIntensity: 0.4 })
    const handle = new THREE.Mesh(hg, hm)
    handle.position.set(0, -0.75, 0)
    const group = new THREE.Group()
    group.add(new THREE.Mesh(pg, pm))
    group.add(handle)

    const sg = new THREE.SphereGeometry(0.22, 16, 16)
    const sm = new THREE.MeshStandardMaterial({ color: '#c084fc', emissive: '#6020a0', emissiveIntensity: 1.8 })
    return { paddleGroup: group, ball: new THREE.Mesh(sg, sm) }
  }, [])

  useFrame((s) => {
    paddleGroupRef.current.rotation.y = s.clock.elapsedTime * 0.3
    ballRef.current.position.y = 1.1 + Math.abs(Math.sin(s.clock.elapsedTime * 2.5)) * 0.6
    ballRef.current.position.x = Math.sin(s.clock.elapsedTime * 1.2) * 0.3
  })

  return (
    <group>
      <primitive ref={paddleGroupRef} object={paddleGroup} />
      <primitive ref={ballRef} object={ball} />
    </group>
  )
}

/* ── Sports ball: sphere with wireframe overlay ───────────── */
function SportsBallMesh() {
  const outerRef = useRef<THREE.Mesh>(null!)

  const { outer, inner } = useMemo(() => {
    const og = new THREE.IcosahedronGeometry(1.1, 1)
    const om = new THREE.MeshStandardMaterial({ color: V, wireframe: true, emissive: VD, emissiveIntensity: 0.6 })
    const ig = new THREE.SphereGeometry(0.9, 18, 18)
    const im = new THREE.MeshStandardMaterial({ color: '#6a1aaa', emissive: '#2a0660', emissiveIntensity: 0.9, transparent: true, opacity: 0.5 })
    return { outer: new THREE.Mesh(og, om), inner: new THREE.Mesh(ig, im) }
  }, [])

  useFrame((s) => {
    outerRef.current.rotation.y = s.clock.elapsedTime * 0.45
    outerRef.current.rotation.z = s.clock.elapsedTime * 0.22
  })

  return (
    <group>
      <primitive ref={outerRef} object={outer} />
      <primitive object={inner} />
    </group>
  )
}

/* ── General: dodecahedron ────────────────────────────────── */
function GeneralMesh() {
  const ref = useRef<THREE.Mesh>(null!)

  const obj = useMemo(() => {
    const g = new THREE.DodecahedronGeometry(1.15, 0)
    const m = new THREE.MeshStandardMaterial({ color: V, wireframe: true, emissive: VD, emissiveIntensity: 0.9 })
    return new THREE.Mesh(g, m)
  }, [])

  useFrame((s) => {
    ref.current.rotation.y = s.clock.elapsedTime * 0.22
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.3) * 0.25
  })

  return <primitive ref={ref} object={obj} />
}

/* ── Pick mesh by event ───────────────────────────────────── */
function EventMesh({ category, eventId }: { category: string; eventId: string }) {
  if (eventId === 'cricket')       return <CricketMesh />
  if (eventId === 'table-tennis')  return <TableTennisMesh />
  if (['football', 'volleyball', 'basketball', 'throwball'].includes(eventId))
    return <SportsBallMesh />
  if (category === 'technical')    return <TechnicalMesh />
  if (category === 'gaming')       return <GamingMesh />
  if (category === 'sports')       return <SportsBallMesh />
  return <GeneralMesh />
}

/* ── Scene with controls ──────────────────────────────────── */
function Scene({ category, eventId }: { category: string; eventId: string }) {
  return (
    <PresentationControls
      global
      speed={1.4}
      zoom={0.85}
      rotation={[0.1, 0.25, 0]}
      polar={[-Math.PI / 3.5, Math.PI / 3.5]}
      azimuth={[-Math.PI / 1.8, Math.PI / 1.8]}
    >
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        <EventMesh category={category} eventId={eventId} />
      </Float>
    </PresentationControls>
  )
}

const CAM = { position: [0, 0, 4] as [number, number, number], fov: 50 }

export function EventObject3D({
  category,
  eventId,
}: {
  category: string
  eventId: string
}) {
  return (
    <div
      style={{ width: '100%', height: '320px', cursor: 'grab' }}
      title="Drag to rotate"
    >
      <Canvas camera={CAM} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 4, 5]} intensity={2} color="#8A2BE2" />
        <pointLight position={[-4, -3, -3]} intensity={1} color="#c084fc" />
        <Scene category={category} eventId={eventId} />
      </Canvas>
    </div>
  )
}
