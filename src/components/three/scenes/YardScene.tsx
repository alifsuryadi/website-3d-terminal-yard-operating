'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrthographicCamera } from '@react-three/drei'
import { WireframeTruck } from '../models/WireframeTruck'

const TRUCK_CONFIGS = [
  { position: [-14, 0, -8] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
  { position: [0, 0, -8] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
  { position: [14, 0, -8] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
  { position: [-14, 0, 8] as [number, number, number], rotation: [0, Math.PI, 0] as [number, number, number] },
  { position: [0, 0, 8] as [number, number, number], rotation: [0, Math.PI, 0] as [number, number, number] },
  { position: [14, 0, 8] as [number, number, number], rotation: [0, Math.PI, 0] as [number, number, number] },
]

export default function YardScene() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <OrthographicCamera makeDefault position={[0, 50, 0]} zoom={35} near={0.1} far={500} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 10, 0]} intensity={1} />

        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
          <planeGeometry args={[80, 60]} />
          <meshBasicMaterial color="#030A18" />
        </mesh>

        {/* Grid */}
        <gridHelper args={[80, 32, '#0A2540', '#061428']} rotation={[0, 0, 0]} />

        {/* Dock area outline */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -24]}>
          <planeGeometry args={[60, 6]} />
          <meshBasicMaterial color="#0A1E38" />
        </mesh>

        {/* Dock bays */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-28 + i * 8, 0.06, -24]}>
            <planeGeometry args={[5.5, 5]} />
            <meshBasicMaterial color="#0D2F52" transparent opacity={0.8} />
          </mesh>
        ))}

        {/* Lane lines */}
        {[-12, -4, 4, 12].map((z, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, z]}>
            <planeGeometry args={[70, 0.2]} />
            <meshBasicMaterial color="#1A4A7A" transparent opacity={0.6} />
          </mesh>
        ))}

        {/* Wireframe trucks */}
        {TRUCK_CONFIGS.map((cfg, i) => (
          <WireframeTruck key={i} position={cfg.position} rotation={cfg.rotation} />
        ))}
      </Suspense>
    </Canvas>
  )
}
