'use client'

export function HighwayBridge() {
  const LANE_LENGTH = 120

  return (
    <group>
      {/* Road deck */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[14, 0.4, LANE_LENGTH]} />
        <meshStandardMaterial color="#3A3A3A" roughness={0.9} />
      </mesh>

      {/* Center line */}
      <mesh position={[0, 0.21, 0]}>
        <boxGeometry args={[0.15, 0.01, LANE_LENGTH]} />
        <meshStandardMaterial color="#E8E8E8" roughness={0.8} />
      </mesh>

      {/* Edge line left */}
      <mesh position={[5.5, 0.21, 0]}>
        <boxGeometry args={[0.12, 0.01, LANE_LENGTH]} />
        <meshStandardMaterial color="#E8E8E8" roughness={0.8} />
      </mesh>

      {/* Edge line right */}
      <mesh position={[-5.5, 0.21, 0]}>
        <boxGeometry args={[0.12, 0.01, LANE_LENGTH]} />
        <meshStandardMaterial color="#E8E8E8" roughness={0.8} />
      </mesh>

      {/* Left barrier */}
      <mesh position={[7.1, 0.8, 0]}>
        <boxGeometry args={[0.35, 1.2, LANE_LENGTH]} />
        <meshStandardMaterial color="#8A8A8A" roughness={0.8} />
      </mesh>

      {/* Right barrier */}
      <mesh position={[-7.1, 0.8, 0]}>
        <boxGeometry args={[0.35, 1.2, LANE_LENGTH]} />
        <meshStandardMaterial color="#8A8A8A" roughness={0.8} />
      </mesh>

      {/* Support columns */}
      {Array.from({ length: 10 }).map((_, i) => {
        const z = -45 + i * 10
        return (
          <group key={i}>
            <mesh position={[4.5, -9, z]}>
              <boxGeometry args={[1.4, 18, 1.4]} />
              <meshStandardMaterial color="#555" roughness={0.9} />
            </mesh>
            <mesh position={[-4.5, -9, z]}>
              <boxGeometry args={[1.4, 18, 1.4]} />
              <meshStandardMaterial color="#555" roughness={0.9} />
            </mesh>
            {/* Cross beam */}
            <mesh position={[0, -1.2, z]}>
              <boxGeometry args={[10, 0.8, 1.2]} />
              <meshStandardMaterial color="#4A4A4A" roughness={0.9} />
            </mesh>
          </group>
        )
      })}

      {/* Ground plane far below */}
      <mesh position={[0, -18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#2A4A2A" roughness={1} />
      </mesh>
    </group>
  )
}
