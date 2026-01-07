import { useGLTF } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import Wing from './Wing';
// import AeroKit from "./brzAero";
import AeroKit from "./AeroKit";



const BODY_KEYWORDS = ['body', 'paint', 'car']

export default function Car({ bodyColor, wing, aero }) {
  const { scene } = useGLTF('/models/2024_subaru_brz_ts.glb')
  const bodyMaterials = useRef(new Set())

  useEffect(() => {
    scene.traverse((child) => {
      if (!child.isMesh) return

      const mat = child.material
      if (!mat || !mat.isMeshStandardMaterial) return

      const name = mat.name?.toLowerCase() || ''

      const isBody =
        BODY_KEYWORDS.some(k => name.includes(k)) &&
        !mat.transparent &&
        mat.opacity === 1

      if (isBody) {
        const cloned = mat.clone()
        child.material = cloned
        bodyMaterials.current.add(cloned)
      }

      // Tail lights stay stable
      if (mat.emissiveIntensity > 0) {
        mat.emissiveIntensity = 0.15
      }
    })
  }, [scene])

  useEffect(() => {
    bodyMaterials.current.forEach((mat) => {
      mat.color.set(bodyColor)
      mat.metalness = 0.6
      mat.roughness = 0.4
      mat.needsUpdate = true
    })
  }, [bodyColor])

  return (
    <group>
      <primitive object={scene} />
      <Wing type={wing} />
       <AeroKit enabled={aero} />
    </group>
  )
}
