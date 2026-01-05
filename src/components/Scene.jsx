import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import Car from "./Car";

export default function Scene({ color }) {
  const controlsRef = useRef();

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0.6, 0);
      controlsRef.current.update();
    }
  }, []);

  return (
    <Canvas
      camera={{ position: [4, 2.5, 6], fov: 45 }}
      shadows
    >
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.2}
        castShadow
      />

      {/* Car centered at origin */}
      <group position={[0, 0, 0]}>
        <Car color={color} />
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={3}
        maxDistance={9}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />

      <Environment preset="studio" />
    </Canvas>
  );
}
