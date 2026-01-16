import { useGLTF } from "@react-three/drei";

export default function Wing({ config }) {
  if (!config || !config.model) return null; // 🔒 HARD GUARD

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
