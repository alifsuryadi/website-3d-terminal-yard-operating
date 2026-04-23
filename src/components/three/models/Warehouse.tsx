'use client'

interface WarehouseProps {
  position: [number, number, number]
  size: [number, number, number]
  wireframe?: boolean
}

function WarehouseBuilding({ position, size, wireframe = false }: WarehouseProps) {
  return (
    <group position={position}>
      {/* Main body */}
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#4A4A52" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Wireframe overlay */}
      {wireframe && (
        <mesh>
          <boxGeometry args={[size[0] + 0.05, size[1] + 0.05, size[2] + 0.05]} />
          <meshStandardMaterial color="#7A9AB0" wireframe transparent opacity={0.25} />
        </mesh>
      )}
      {/* Roof edge */}
      <mesh position={[0, size[1] / 2 + 0.15, 0]}>
        <boxGeometry args={[size[0] + 0.2, 0.3, size[2] + 0.2]} />
        <meshStandardMaterial color="#666" roughness={0.9} />
      </mesh>
    </group>
  )
}

export function TerminalYard() {
  return (
    <group position={[0, 0, -55]}>
      {/* Large completed warehouse */}
      <WarehouseBuilding position={[25, 6, 0]} size={[18, 12, 30]} />

      {/* Under construction - wireframe */}
      <WarehouseBuilding position={[-22, 7, 10]} size={[14, 14, 25]} wireframe />

      {/* Smaller storage */}
      <WarehouseBuilding position={[30, 4, -20]} size={[12, 8, 16]} />
      <WarehouseBuilding position={[-18, 4, -15]} size={[10, 8, 18]} wireframe />

      {/* Tall tower/silo */}
      <mesh position={[18, 14, -15]}>
        <cylinderGeometry args={[2.5, 2.5, 28, 12]} />
        <meshStandardMaterial color="#5A5A62" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Perimeter fence lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[-40 + i * 4, 1.5, -35]}>
          <boxGeometry args={[0.08, 3, 0.08]} />
          <meshStandardMaterial color="#666" roughness={0.8} />
        </mesh>
      ))}

      {/* Ground / tarmac */}
      <mesh position={[5, -0.2, 5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[90, 70]} />
        <meshStandardMaterial color="#353535" roughness={0.95} />
      </mesh>

      {/* Yellow road markings */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, -0.1, -20 + i * 8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 0.3]} />
          <meshStandardMaterial color="#E8C832" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}
