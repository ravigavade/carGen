import { useGLTF } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const BODY_KEYWORDS = ['body', 'paint', 'car']

export default function Car({ bodyColor }) {
  const { scene } = useGLTF('/models/2024_subaru_brz_ts.glb')
  const bodyMaterials = useRef(new Set())

  // Run ONCE: find + clone body materials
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

      // Keep tail lamps + emissive parts stable
      if (mat.emissiveIntensity > 0) {
        mat.emissiveIntensity = 0.15
      }
    })
  }, [scene])

  // Apply body color ONLY to cloned body materials
  useEffect(() => {
    bodyMaterials.current.forEach((mat) => {
      mat.color.set(new THREE.Color(bodyColor))
      mat.metalness = 0.6
      mat.roughness = 0.4
      mat.needsUpdate = true
    })
  }, [bodyColor])

  return <primitive object={scene} />
}
