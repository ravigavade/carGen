import { useGLTF } from "@react-three/drei";

export default function Wing({ type }) {
  const models = {
    // gt: "/models/bigWing.glb",
    gt: "/models/bigWing1.glb",

    ducktail: "/models/universal_spoiler_1.glb",
    stock: "/models/universal_spoiler_2.glb",
  };

  if (!type) return null;

  const { scene } = useGLTF(models[type]);

  return (
    <primitive
      object={scene}
      position={[0, 0.012, -0.018]} // BRZ trunk position
      rotation={[0, 0, 0]}
      scale={0.01}
    />
  );
}
