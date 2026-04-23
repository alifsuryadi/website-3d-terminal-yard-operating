'use client'

import { useRef } from 'react'
import * as THREE from 'three'

interface WheelProps {
  position: [number, number, number]
}

function Wheel({ position }: WheelProps) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.35, 16]} />
        <meshStandardMaterial color="#1A1A1A" roughness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.36, 12]} />
        <meshStandardMaterial color="#555" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

export function SemiTruck() {
  const groupRef = useRef<THREE.Group>(null)

  return (
    <group ref={groupRef}>
      {/* Cab body */}
      <mesh position={[0, 1.3, 1.6]}>
        <boxGeometry args={[2.4, 2.6, 3.0]} />
        <meshStandardMaterial color="#2A3A4A" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Cab roof raised section */}
      <mesh position={[0, 2.8, 0.8]}>
        <boxGeometry args={[2.2, 0.7, 1.5]} />
        <meshStandardMaterial color="#1E2E3E" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 1.7, 3.11]}>
        <boxGeometry args={[1.9, 1.1, 0.04]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.55} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Side windows */}
      <mesh position={[1.21, 1.7, 1.8]}>
        <boxGeometry args={[0.04, 0.9, 1.4]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.55} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[-1.21, 1.7, 1.8]}>
        <boxGeometry args={[0.04, 0.9, 1.4]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.55} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Front bumper */}
      <mesh position={[0, 0.35, 3.2]}>
        <boxGeometry args={[2.4, 0.5, 0.2]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Headlights */}
      <mesh position={[0.8, 0.5, 3.22]}>
        <boxGeometry args={[0.5, 0.3, 0.04]} />
        <meshStandardMaterial color="#FFFACD" emissive="#FFFACD" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[-0.8, 0.5, 3.22]}>
        <boxGeometry args={[0.5, 0.3, 0.04]} />
        <meshStandardMaterial color="#FFFACD" emissive="#FFFACD" emissiveIntensity={1.5} />
      </mesh>

      {/* Exhaust stacks */}
      <mesh position={[1.05, 2.5, 0.5]}>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 8]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.05, 2.5, 0.5]}>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 8]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Cab chassis */}
      <mesh position={[0, 0.18, 1.4]}>
        <boxGeometry args={[2.2, 0.3, 3.2]} />
        <meshStandardMaterial color="#222" metalness={0.5} roughness={0.7} />
      </mesh>

      {/* Trailer */}
      <mesh position={[0, 1.55, -4.2]}>
        <boxGeometry args={[2.5, 2.7, 9.0]} />
        <meshStandardMaterial color="#DCDCDC" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Trailer rear door */}
      <mesh position={[0, 1.55, -8.71]}>
        <boxGeometry args={[2.45, 2.6, 0.06]} />
        <meshStandardMaterial color="#C8C8C8" roughness={0.8} />
      </mesh>

      {/* Trailer chassis */}
      <mesh position={[0, 0.18, -4.2]}>
        <boxGeometry args={[2.3, 0.25, 8.8]} />
        <meshStandardMaterial color="#222" metalness={0.5} roughness={0.8} />
      </mesh>

      {/* 5th wheel coupling */}
      <mesh position={[0, 0.45, -0.5]}>
        <cylinderGeometry args={[0.6, 0.6, 0.2, 16]} />
        <meshStandardMaterial color="#666" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* Cab front axle wheels */}
      <Wheel position={[1.3, 0.42, 2.3]} />
      <Wheel position={[-1.3, 0.42, 2.3]} />

      {/* Cab rear drive axle 1 */}
      <Wheel position={[1.3, 0.42, -0.2]} />
      <Wheel position={[-1.3, 0.42, -0.2]} />

      {/* Cab rear drive axle 2 */}
      <Wheel position={[1.3, 0.42, -1.1]} />
      <Wheel position={[-1.3, 0.42, -1.1]} />

      {/* Trailer rear axle 1 */}
      <Wheel position={[1.3, 0.42, -7.0]} />
      <Wheel position={[-1.3, 0.42, -7.0]} />

      {/* Trailer rear axle 2 */}
      <Wheel position={[1.3, 0.42, -7.9]} />
      <Wheel position={[-1.3, 0.42, -7.9]} />
    </group>
  )
}
