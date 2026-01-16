import { useGLTF } from "@react-three/drei";

export default function AeroKit({ config }) {
  const { scene } = useGLTF(config.model);

  return (
    <primitive
      object={scene}
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
    />
  );
}
