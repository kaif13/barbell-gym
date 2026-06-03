import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'

// Uses: --crimson, --crimson-bright
function Shape() {
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.4}>
      <mesh rotation={[0.8, 0.3, 0.2]}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#c0392b" wireframe />
      </mesh>
    </Float>
  )
}

export default function DumbbellScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.7} />
      <Shape />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  )
}
