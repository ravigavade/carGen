import { Bounds, ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Car from './Car'

export default function Scene({ bodyColor, wing, aero }) {
  return (
    <Canvas
      camera={{ fov: 1.5 }}
      gl={{
        physicallyCorrectLights: true,
        toneMappingExposure: 1.0,
      }}
    >
      <Environment preset="studio" intensity={0.9} />

      {/* Keep Bounds, but don't let it refit randomly */}
      <Bounds fit clip margin={1.2} observe={false}>
        <Car bodyColor={bodyColor} wing={wing} aero={aero} />

      </Bounds>

      <ContactShadows
        position={[0, -0.8, 0]}
        opacity={0.35}
        scale={10}
        blur={2}
        far={5}
      />

      <OrbitControls makeDefault enablePan={false} minDistance={1.5} maxDistance={12} />
    </Canvas>
  )
}
