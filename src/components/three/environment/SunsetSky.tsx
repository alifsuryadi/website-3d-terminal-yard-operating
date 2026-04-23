'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface SunsetSkyProps {
  scrollProgress?: number
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    float h = vUv.y;

    vec3 topColor = mix(vec3(0.18, 0.12, 0.35), vec3(0.05, 0.04, 0.12), uProgress);
    vec3 midColor = mix(vec3(1.0, 0.42, 0.21), vec3(0.55, 0.10, 0.08), uProgress);
    vec3 horizonColor = mix(vec3(1.0, 0.72, 0.20), vec3(0.9, 0.35, 0.05), uProgress);
    vec3 bottomColor = mix(vec3(1.0, 0.55, 0.10), vec3(0.3, 0.08, 0.02), uProgress);

    vec3 color;
    if (h > 0.6) {
      color = mix(midColor, topColor, smoothstep(0.6, 1.0, h));
    } else if (h > 0.35) {
      color = mix(horizonColor, midColor, smoothstep(0.35, 0.6, h));
    } else {
      color = mix(bottomColor, horizonColor, smoothstep(0.0, 0.35, h));
    }

    // Sun disc
    vec2 sunPos = vec2(0.62, 0.38);
    float sunDist = distance(vUv, sunPos);
    float sun = smoothstep(0.06, 0.03, sunDist);
    float glow = smoothstep(0.18, 0.06, sunDist) * 0.4;
    color += vec3(1.0, 0.9, 0.5) * (sun + glow) * (1.0 - uProgress * 0.8);

    gl_FragColor = vec4(color, 1.0);
  }
`

export function SunsetSky({ scrollProgress = 0 }: SunsetSkyProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null)

  useFrame(() => {
    if (matRef.current) {
      matRef.current.uniforms.uProgress.value = scrollProgress
    }
  })

  return (
    <mesh>
      <sphereGeometry args={[200, 32, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uProgress: { value: scrollProgress } }}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  )
}
