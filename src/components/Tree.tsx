export const Tree = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* 幹 */}
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.1, 0.1, 1]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    {/* 葉 */}
    <mesh position={[0, 1.2, 0]}>
      <sphereGeometry args={[0.6, 16, 16]} />
      <meshStandardMaterial color="green" />
    </mesh>
  </group>
)
