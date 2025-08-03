export const Chair = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* 座面 */}
    <mesh position={[0, 0.25, 0]}>
      <boxGeometry args={[0.5, 0.1, 0.5]} />
      <meshStandardMaterial color="sienna" />
    </mesh>
    {/* 背もたれ */}
    <mesh position={[0, 0.5, -0.2]}>
      <boxGeometry args={[0.5, 0.5, 0.05]} />
      <meshStandardMaterial color="sienna" />
    </mesh>
  </group>
)
