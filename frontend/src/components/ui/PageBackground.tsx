import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

export type PageBgVariant = 'drift' | 'grid' | 'constellation' | 'warp'

/* ── Drift: ambient floating particles ──────────────────────── */
function DriftScene() {
  const ref = useRef<THREE.Points>(null!)
  const count = 1000

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return pos
  }, [])

  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.022
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.045) * 0.1
  })

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#8A2BE2"
        size={0.03}
        sizeAttenuation
        opacity={0.4}
        depthWrite={false}
      />
    </Points>
  )
}

/* ── Grid: rippling wave + floating wireframe ring ──────────── */
function GridScene() {
  const pointsRef = useRef<THREE.Points>(null!)
  const size = 32
  const gap = 0.55

  const { initialPos, ringMesh } = useMemo(() => {
    const arr: number[] = []
    for (let i = 0; i < size; i++)
      for (let j = 0; j < size; j++)
        arr.push((i - size / 2) * gap, 0, (j - size / 2) * gap)

    const geo = new THREE.TorusGeometry(1.6, 0.022, 8, 96)
    const mat = new THREE.MeshBasicMaterial({ color: '#8A2BE2', transparent: true, opacity: 0.2 })
    return { initialPos: new Float32Array(arr), ringMesh: new THREE.Mesh(geo, mat) }
  }, [])

  useFrame((s) => {
    if (pointsRef.current) {
      const pos = pointsRef.current.geometry.attributes.position.array as Float32Array
      const t = s.clock.elapsedTime
      for (let i = 0; i < size * size; i++) {
        const x = pos[i * 3]
        const z = pos[i * 3 + 2]
        pos[i * 3 + 1] =
          Math.sin(x * 0.55 + t * 0.7) * 0.4 +
          Math.sin(z * 0.55 + t * 0.5) * 0.4
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true
      pointsRef.current.rotation.x = -0.52
    }
    ringMesh.rotation.x = s.clock.elapsedTime * 0.2
    ringMesh.rotation.y = s.clock.elapsedTime * 0.13
    ringMesh.position.set(
      Math.sin(s.clock.elapsedTime * 0.3) * 1.5,
      2.8 + Math.sin(s.clock.elapsedTime * 0.5) * 0.3,
      -1
    )
  })

  return (
    <>
      <Points ref={pointsRef} positions={initialPos} stride={3}>
        <PointMaterial
          transparent
          color="#8A2BE2"
          size={0.055}
          sizeAttenuation
          opacity={0.5}
          depthWrite={false}
        />
      </Points>
      <primitive object={ringMesh} />
    </>
  )
}

/* ── Constellation: dense sphere of connected nodes ─────────── */
function ConstellationScene() {
  const groupRef = useRef<THREE.Group>(null!)
  const nodeCount = 150

  const { positions, lineObj } = useMemo(() => {
    const pts: THREE.Vector3[] = []
    const pos = new Float32Array(nodeCount * 3)

    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 4.0 + Math.random() * 1.8
      const v = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      )
      pts.push(v)
      pos[i * 3]     = v.x
      pos[i * 3 + 1] = v.y
      pos[i * 3 + 2] = v.z
    }

    const lineArr: number[] = []
    for (let i = 0; i < nodeCount; i++)
      for (let j = i + 1; j < nodeCount; j++)
        if (pts[i].distanceTo(pts[j]) < 2.6)
          lineArr.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineArr), 3))
    const mat = new THREE.LineBasicMaterial({ color: '#8A2BE2', transparent: true, opacity: 0.22 })
    return { positions: pos, lineObj: new THREE.LineSegments(geo, mat) }
  }, [])

  useFrame((s) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = s.clock.elapsedTime * 0.055
    groupRef.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.028) * 0.22
  })

  return (
    <group ref={groupRef}>
      <Points positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#9d45f5"
          size={0.09}
          sizeAttenuation
          opacity={0.85}
          depthWrite={false}
        />
      </Points>
      <primitive object={lineObj} />
    </group>
  )
}

/* ── Warp: fast-moving star field ────────────────────────────── */
function WarpScene() {
  const COUNT = 380

  const { pointsObj, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const speeds = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = 0.3 + Math.random() * 9.5
      positions[i * 3]     = Math.cos(angle) * r
      positions[i * 3 + 1] = Math.sin(angle) * r
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
      speeds[i] = 0.7 + Math.random() * 2.2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.PointsMaterial({
      color: '#9d45f5',
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    })
    return { pointsObj: new THREE.Points(geo, mat), speeds }
  }, [])

  useFrame((_, delta) => {
    const pos = pointsObj.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3 + 2] += speeds[i] * delta * 5
      if (pos[i * 3 + 2] > 12) {
        const angle = Math.random() * Math.PI * 2
        const r = 0.3 + Math.random() * 9.5
        pos[i * 3]     = Math.cos(angle) * r
        pos[i * 3 + 1] = Math.sin(angle) * r
        pos[i * 3 + 2] = -18
      }
    }
    pointsObj.geometry.attributes.position.needsUpdate = true
  })

  return <primitive object={pointsObj} />
}

function SceneContent({ variant }: { variant: PageBgVariant }) {
  switch (variant) {
    case 'grid':          return <GridScene />
    case 'constellation': return <ConstellationScene />
    case 'warp':          return <WarpScene />
    default:              return <DriftScene />
  }
}

const CAMERA = { position: [0, 0, 8] as [number, number, number], fov: 60 }

export function PageBackground({ variant = 'drift' }: { variant?: PageBgVariant }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={CAMERA}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <SceneContent variant={variant} />
      </Canvas>
    </div>
  )
}
