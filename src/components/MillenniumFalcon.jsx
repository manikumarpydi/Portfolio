import { useGLTF } from "@react-three/drei";
import { useRef } from "react";

export function MillenniumFalcon({ scale = 500, position = [0, 0, 0], rotation = [0, Math.PI, 0], ...props }) {
  const { scene } = useGLTF("/models/baby_groot.glb");
  const meshRef = useRef();

  // Clone the scene to avoid modifying the original
  const clonedScene = scene.clone();

  // Apply scale directly to the cloned scene
  clonedScene.scale.setScalar(scale);

  // Ensure materials are properly applied
  clonedScene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        child.material.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={meshRef} {...props} dispose={null} position={position} rotation={rotation}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload("/models/baby_groot.glb");