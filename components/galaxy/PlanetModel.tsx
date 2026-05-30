"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  modelPath: string;
  targetRadius: number;
  spinning?: boolean;
  highlighted?: boolean;
};

function normalizeScene(scene: THREE.Group, targetRadius: number) {
  const clone = scene.clone(true);
  clone.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(clone);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetRadius / maxDim;

  // Center first, then scale on a parent group. Applying both on the same
  // node leaves the bbox center far from the origin for nested GLTF hierarchies.
  clone.position.sub(center);
  const wrapper = new THREE.Group();
  wrapper.add(clone);
  wrapper.scale.setScalar(scale);

  wrapper.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.envMapIntensity = 1.1;
          }
        });
      }
    }
  });

  return wrapper;
}

export function PlanetModel({ modelPath, targetRadius, spinning = true, highlighted }: Props) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);

  const normalized = useMemo(
    () => normalizeScene(scene, targetRadius),
    [scene, targetRadius]
  );

  useFrame((_, delta) => {
    if (groupRef.current && spinning) {
      groupRef.current.rotation.y += delta * (highlighted ? 0.06 : 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={normalized} />
      {highlighted && (
        <pointLight color="#ffffff" intensity={0.45} distance={targetRadius * 4} position={[2, 2, 2]} />
      )}
    </group>
  );
}
