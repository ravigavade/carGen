import { Bounds, ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Car from "./Car";

export default function Scene({ car, bodyColor, wing, aero }) {
  return (
    <Canvas camera={{ fov: 25 }}>
      <Environment preset="studio" intensity={0.9} />

      <Bounds fit clip margin={1.2} observe={false}>
        <Suspense fallback={null}>
          <Car
            car={car}
            bodyColor={bodyColor}
            wing={wing}
            aero={aero}
          />
        </Suspense>
      </Bounds>

      <ContactShadows
        position={[0, -0.8, 0]}
        opacity={0.35}
        scale={10}
        blur={2}
      />

      <OrbitControls makeDefault enablePan={false} />
    </Canvas>
  );
}
