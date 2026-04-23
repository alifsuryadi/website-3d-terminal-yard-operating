'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { Suspense } from 'react'
import * as THREE from 'three'

function OperationsLayout() {
  const truck1Ref = useRef<THREE.Mesh>(null)
  const truck2Ref = useRef<THREE.Mesh>(null)
  const truck3Ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (truck1Ref.current) {
      truck1Ref.current.position.x = THREE.MathUtils.lerp(-20, 20, (Math.sin(t * 0.3) + 1) / 2)
    }
    if (truck2Ref.current) {
      truck2Ref.current.position.x = THREE.MathUtils.lerp(-20, 20, (Math.sin(t * 0.25 + 2) + 1) / 2)
    }
    if (truck3Ref.current) {
      truck3Ref.current.position.x = THREE.MathUtils.lerp(-20, 20, (Math.sin(t * 0.2 + 4) + 1) / 2)
    }
  })

  return (
    <group>
      {/* Main tarmac */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[65, 45]} />
        <meshBasicMaterial color="#0D1117" />
      </mesh>

      {/* Dock building */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -20]}>
        <planeGeometry args={[60, 6]} />
        <meshBasicMaterial color="#111827" />
      </mesh>

      {/* Dock bays */}
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28 + i * 8, 0.06, -19]}>
            <planeGeometry args={[5.5, 4]} />
            <meshBasicMaterial color={i % 3 === 0 ? '#0A3355' : '#061828'} />
          </mesh>
          {/* Dock number */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28 + i * 8, 0.1, -20.5]}>
            <planeGeometry args={[0.5, 0.5]} />
            <meshBasicMaterial color="#1A6BA0" />
          </mesh>
        </group>
      ))}

      {/* Lanes */}
      {[-10, -3, 4, 11].map((z, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, z]}>
          <planeGeometry args={[60, 0.15]} />
          <meshBasicMaterial color="#1A3A6A" transparent opacity={0.8} />
        </mesh>
      ))}

      {/* Lane arrows */}
      {[-10, -3, 4, 11].map((z, i) =>
        Array.from({ length: 6 }).map((_, j) => (
          <mesh key={`${i}-${j}`} rotation={[-Math.PI / 2, 0, 0]} position={[-22 + j * 9, 0.08, z]}>
            <planeGeometry args={[1.5, 0.08]} />
            <meshBasicMaterial color="#2A5AA0" transparent opacity={0.5} />
          </mesh>
        ))
      )}

      {/* Active truck indicators */}
      <mesh ref={truck1Ref} rotation={[-Math.PI / 2, 0, 0]} position={[-20, 0.12, -10]}>
        <planeGeometry args={[3.5, 1.2]} />
        <meshBasicMaterial color="#00CC66" />
      </mesh>
      <mesh ref={truck2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, -3]}>
        <planeGeometry args={[3.5, 1.2]} />
        <meshBasicMaterial color="#0088FF" />
      </mesh>
      <mesh ref={truck3Ref} rotation={[-Math.PI / 2, 0, 0]} position={[10, 0.12, 4]}>
        <planeGeometry args={[3.5, 1.2]} />
        <meshBasicMaterial color="#FF8800" />
      </mesh>

      {/* Gate area */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 22]}>
        <planeGeometry args={[20, 4]} />
        <meshBasicMaterial color="#111827" />
      </mesh>

      {/* Gate pillars */}
      {[-8, -3, 3, 8].map((x, i) => (
        <mesh key={i} position={[x, 1.5, 22]}>
          <boxGeometry args={[0.5, 3, 0.5]} />
          <meshBasicMaterial color="#1E4080" />
        </mesh>
      ))}

      {/* Grid overlay */}
      <gridHelper args={[65, 26, '#0A1A2E', '#070F1E']} position={[0, 0.02, 0]} />
    </group>
  )
}

export default function OperationsScene() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      frameloop="always"
    >
      <OrthographicCamera makeDefault position={[0, 45, 0]} zoom={28} near={0.1} far={500} />
      <Suspense fallback={null}>
        <ambientLight intensity={1} />
        <OperationsLayout />
      </Suspense>
    </Canvas>
  )
}
