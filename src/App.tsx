import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import React from 'react'

import { Ground } from './components/Ground'
import { Table } from './components/Table'
import { Flower } from './components/Flower'
import { Chair } from './components/Chair'
import { Tree } from './components/Tree'
import { Wall } from './components/Wall'


function App() {
  return (
    <div style={{ height: '100vh', width: '100vh' }}>
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <OrbitControls />

        <Ground />
        <Table />
        <Chair position={[1.5, 0, 0]} />
        <Chair position={[-1.5, 0, 0]} />

        <Tree position={[4, 0, 4]} />
        <Tree position={[-4, 0, 4]} />
        <Tree position={[4, 0, -4]} />

        {/* 壁：前後左右に配置 */}
        <Wall position={[0, 1, -10]} />
        <Wall position={[0, 1, 10]} />
        <Wall position={[-10, 1, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Wall position={[10, 1, 0]} rotation={[0, Math.PI / 2, 0]} />
      </Canvas>
    </div>
  )
}

export default App
