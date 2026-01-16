import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import AeroKit from "./AeroKit";
import Wing from "./Wing";

/**
 * Keywords that identify BODY PAINT materials
 * Adjust once per model if needed
 */
const BODY_KEYWORDS = ["body", "paint", "carpaint", "exterior"];

export default function Car({ car, bodyColor, wing, aero }) {
  const { scene } = useGLTF(car.model);
  const bodyMaterials = useRef(new Set());

  // Collect ONLY body paint materials
  useEffect(() => {
    bodyMaterials.current.clear();

    scene.traverse((child) => {
      if (!child.isMesh) return;

      const mat = child.material;
      if (!mat || !mat.isMeshStandardMaterial) return;

      const name = (mat.name || "").toLowerCase();

      const isBodyPaint =
        BODY_KEYWORDS.some((k) => name.includes(k)) &&
        !mat.transparent;

      if (!isBodyPaint) return;

      const cloned = mat.clone();
      child.material = cloned;
      bodyMaterials.current.add(cloned);
    });
  }, [scene]);

  // Apply color ONLY to body
  useEffect(() => {
    bodyMaterials.current.forEach((mat) => {
      mat.color.set(bodyColor);
      mat.metalness = 0.6;
      mat.roughness = 0.35;
      mat.needsUpdate = true;
    });
  }, [bodyColor]);

  return (
    <group scale={car.scale}>
      <primitive object={scene} />

      {wing && car.accessories.wing?.[wing] && (
        <Wing config={car.accessories.wing[wing]} />
      )}

      {aero && car.accessories.aero?.kit && (
        <AeroKit config={car.accessories.aero.kit} />
      )}
    </group>
  );
}
