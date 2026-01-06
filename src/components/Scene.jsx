import {
    Bounds,
    ContactShadows,
    Environment,
    OrbitControls
} from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Car from './Car'

export default function Scene({ bodyColor }) {
  return (
    <Canvas
      camera={{ fov: 2 }}
      gl={{ physicallyCorrectLights: true }}
    >
      <Environment preset="studio" />

      <Bounds fit clip margin={1.2}>
        <Car bodyColor={bodyColor} />
      </Bounds>

      <ContactShadows
        position={[0, -0.8, 0]}
        opacity={0.35}
        scale={10}
        blur={2}
        far={5}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={1.5}
        maxDistance={12}
      />
    </Canvas>
  )
}
