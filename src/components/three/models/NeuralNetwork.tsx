'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODE_COUNT = 100

export function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null)
  const instancedRef = useRef<THREE.InstancedMesh>(null)
  const linesRef = useRef<THREE.LineSegments>(null)

  const { positions, edgePositions } = useMemo(() => {
    const pos: THREE.Vector3[] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      pos.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 13,
          (Math.random() - 0.5) * 6
        )
      )
    }

    const edges: number[] = []
    const THRESHOLD = 5.5
    for (let i = 0; i < pos.length; i++) {
      for (let j = i + 1; j < pos.length; j++) {
        if (pos[i].distanceTo(pos[j]) < THRESHOLD) {
          edges.push(pos[i].x, pos[i].y, pos[i].z, pos[j].x, pos[j].y, pos[j].z)
        }
      }
    }

    return { positions: pos, edgePositions: new Float32Array(edges) }
  }, [])

  // Set up instanced mesh matrix
  useMemo(() => {
    const dummy = new THREE.Object3D()
    positions.forEach((p, i) => {
      dummy.position.copy(p)
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      instancedRef.current?.setMatrixAt(i, dummy.matrix)
    })
    if (instancedRef.current) {
      instancedRef.current.instanceMatrix.needsUpdate = true
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positions])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    // Slow rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.04
      groupRef.current.rotation.x = Math.sin(t * 0.02) * 0.1
    }

    // Pulse nodes
    if (instancedRef.current) {
      const dummy = new THREE.Object3D()
      positions.forEach((p, i) => {
        const scale = 1 + Math.sin(t * 1.5 + i * 0.7) * 0.35
        dummy.position.copy(p)
        dummy.scale.setScalar(scale)
        dummy.updateMatrix()
        instancedRef.current!.setMatrixAt(i, dummy.matrix)
      })
      instancedRef.current.instanceMatrix.needsUpdate = true
    }

    // Animate edge opacity
    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial
      mat.opacity = 0.25 + Math.sin(t * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      <instancedMesh ref={instancedRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[0.13, 1]} />
        <meshStandardMaterial
          color="#E8F4FD"
          emissive="#4A90D9"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.5}
        />
      </instancedMesh>

      {/* Edges */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[edgePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1E5A9E" transparent opacity={0.3} />
      </lineSegments>

      {/* Accent larger nodes */}
      {positions.slice(0, 8).map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshStandardMaterial
            color="#00A8FF"
            emissive="#0066CC"
            emissiveIntensity={1.2}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  )
}
