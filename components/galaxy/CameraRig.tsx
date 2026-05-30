"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { type PlanetId } from "@/data/portfolio";
import { defaultCamera, planetLayouts } from "@/lib/galaxy-layout";

type Props = {
  selectedId: PlanetId | null;
  traveling: boolean;
  onExploreModeChange: (exploring: boolean) => void;
};

const defaultPos = new THREE.Vector3(...defaultCamera.position);
const defaultLook = new THREE.Vector3(...defaultCamera.lookAt);

export function CameraRig({ selectedId, traveling, onExploreModeChange }: Props) {
  const { camera } = useThree();
  const exploring = useRef(true);
  const targetPos = useRef(defaultPos.clone());
  const targetLook = useRef(defaultLook.clone());
  const currentLook = useRef(defaultLook.clone());

  useEffect(() => {
    if (selectedId || traveling) {
      exploring.current = false;
      onExploreModeChange(false);
    }

    if (selectedId && planetLayouts[selectedId]) {
      const layout = planetLayouts[selectedId];
      const [px, py, pz] = layout.position;
      const [ox, oy, oz] = layout.cameraOffset;
      targetPos.current.set(px + ox, py + oy, pz + oz);
      const la = layout.lookAtOffset ?? [0, 0, 0];
      targetLook.current.set(px + la[0], py + la[1], pz + la[2]);
    } else if (!selectedId && !traveling) {
      targetPos.current.copy(defaultPos);
      targetLook.current.copy(defaultLook);
    }
  }, [selectedId, traveling, onExploreModeChange]);

  useFrame((_, delta) => {
    if (exploring.current) return;

    const speed = traveling ? 2.6 : selectedId ? 1.7 : 1.1;
    camera.position.lerp(targetPos.current, delta * speed);
    currentLook.current.lerp(targetLook.current, delta * speed);
    camera.lookAt(currentLook.current);

    if (!selectedId && !traveling && camera.position.distanceTo(defaultPos) < 0.08) {
      exploring.current = true;
      onExploreModeChange(true);
    }
  });

  return null;
}
