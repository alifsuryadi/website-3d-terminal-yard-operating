'use client'

import { Canvas } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'

export default function YOSScene() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={1}
      frameloop="demand"
    >
      <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={15} />
      <ambientLight intensity={1} />
      <gridHelper
        args={[300, 120, '#FFFFFF', '#FFFFFF']}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, -1]}
      />
    </Canvas>
  )
}
