'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { NeuralNetwork } from '../models/NeuralNetwork'

export default function NetworkScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 18], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} color="#0A0F2E" />
        <pointLight position={[0, 0, 10]} intensity={1.5} color="#1E6AB0" />
        <pointLight position={[10, 5, 5]} intensity={0.8} color="#0033AA" />
        <pointLight position={[-10, -5, 5]} intensity={0.6} color="#003399" />
        <NeuralNetwork />
      </Suspense>
    </Canvas>
  )
}
