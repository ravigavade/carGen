import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Car({ color }) {
  const { scene } = useGLTF("/models/2024_subaru_brz_ts.glb");
  const group = useRef();

  useEffect(() => {
    // 1️⃣ Normalize scale based on bounding box
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const maxAxis = Math.max(size.x, size.y, size.z);

    const scale = 2 / maxAxis; // normalize car size
    scene.scale.setScalar(scale);

    // 2️⃣ Center the model
    box.setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);

    // 3️⃣ Apply color safely
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        child.material.color.set(color);
        child.material.needsUpdate = true;
      }
    });
  }, [scene, color]);

  return <primitive ref={group} object={scene} />;
}
