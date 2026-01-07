import { useGLTF } from "@react-three/drei";

export default function AeroKit({ enabled }) {
  if (!enabled) return null;

  const { scene } = useGLTF("/models/brzAero.glb");

  return (
    <primitive
      object={scene}
      position={[0, 0, 0]}   // same origin as car
      rotation={[0, 0, 0]}
      scale={0.0055}           // match car scale
    />
  );
}
