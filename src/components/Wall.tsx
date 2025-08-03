export const Wall = ({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <mesh position={position} rotation={rotation}>
    <boxGeometry args={[10, 2, 0.1]} />
    <meshStandardMaterial color="#ccc" />
  </mesh>
)
