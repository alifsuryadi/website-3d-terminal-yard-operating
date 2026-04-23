'use client'

import { useMemo } from 'react'
import * as THREE from 'three'

interface WireframeTruckProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

function WireBox({
  args,
  position,
  color = '#00D4FF',
}: {
  args: [number, number, number]
  position: [number, number, number]
  color?: string
}) {
  const geo = useMemo(() => new THREE.BoxGeometry(...args), [args])
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  return (
    <group position={position}>
      {/* Filled dark */}
      <mesh>
        <boxGeometry args={args} />
        <meshBasicMaterial color="#030A18" transparent opacity={0.6} />
      </mesh>
      {/* Glowing edges */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={color} transparent opacity={0.9} />
      </lineSegments>
    </group>
  )
}

function WireCylinder({
  position,
  color = '#00D4FF',
}: {
  position: [number, number, number]
  color?: string
}) {
  const geo = useMemo(() => new THREE.CylinderGeometry(0.42, 0.42, 0.35, 10), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.35, 10]} />
        <meshBasicMaterial color="#030A18" transparent opacity={0.5} />
      </mesh>
      <lineSegments geometry={edges} rotation={[Math.PI / 2, 0, 0]}>
        <lineBasicMaterial color={color} transparent opacity={0.7} />
      </lineSegments>
    </group>
  )
}

export function WireframeTruck({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }: WireframeTruckProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Cab */}
      <WireBox args={[2.4, 2.6, 3.0]} position={[0, 1.3, 1.6]} />
      {/* Cab roof */}
      <WireBox args={[2.2, 0.7, 1.5]} position={[0, 2.8, 0.8]} />
      {/* Trailer */}
      <WireBox args={[2.5, 2.7, 9.0]} position={[0, 1.55, -4.2]} />
      {/* Chassis */}
      <WireBox args={[2.2, 0.25, 12]} position={[0, 0.18, -1.5]} color="#0099CC" />

      {/* Wheels */}
      <WireCylinder position={[1.3, 0.42, 2.3]} />
      <WireCylinder position={[-1.3, 0.42, 2.3]} />
      <WireCylinder position={[1.3, 0.42, -0.2]} />
      <WireCylinder position={[-1.3, 0.42, -0.2]} />
      <WireCylinder position={[1.3, 0.42, -7.0]} />
      <WireCylinder position={[-1.3, 0.42, -7.0]} />
    </group>
  )
}
