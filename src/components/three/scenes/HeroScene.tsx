'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { SunsetSky } from '../environment/SunsetSky'
import { SemiTruck } from '../models/SemiTruck'
import { HighwayBridge } from '../models/HighwayBridge'
import { TerminalYard } from '../models/Warehouse'

interface SceneContentProps {
  scrollProgress: number
}

function SceneContent({ scrollProgress }: SceneContentProps) {
  const truckRef = useRef<THREE.Group>(null)
  const cameraTargetRef = useRef({ x: 0, y: 0 })

  useFrame(({ camera }) => {
    if (truckRef.current) {
      // Truck moves across bridge based on scroll
      const z = THREE.MathUtils.lerp(38, -40, scrollProgress)
      truckRef.current.position.z = z
    }

    // Subtle camera drift
    const targetX = cameraTargetRef.current.x
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.02)
  })

  return (
    <>
      {/* Sky dome */}
      <SunsetSky scrollProgress={scrollProgress} />

      {/* Lighting */}
      <ambientLight intensity={0.6} color="#FFD5A0" />
      <directionalLight
        position={[30, 20, 10]}
        intensity={2.0}
        color="#FF8C42"
        castShadow
      />
      <directionalLight
        position={[-20, 10, -5]}
        intensity={0.4}
        color="#4A6FA5"
      />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#FFCC88" />

      {/* Bridge */}
      <HighwayBridge />

      {/* Truck */}
      <group ref={truckRef} position={[0, 0.22, 30]}>
        <SemiTruck />
      </group>

      {/* Terminal yard in background */}
      <TerminalYard />

      {/* Fog for depth */}
      <fog attach="fog" args={['#1A0F0A', 60, 180]} />
    </>
  )
}

interface HeroSceneProps {
  scrollProgress: number
}

export default function HeroScene({ scrollProgress }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [12, 7, 22], fov: 55, near: 0.1, far: 500 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      shadows
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <SceneContent scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  )
}
