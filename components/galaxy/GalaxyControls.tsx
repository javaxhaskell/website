"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { HIDE_NATIVE_CURSOR } from "@/lib/cursor";

type Props = {
  enabled: boolean;
};

function getCustomCursor() {
  return HIDE_NATIVE_CURSOR;
}

export function GalaxyControls({ enabled }: Props) {
  const { gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    const canvas = gl.domElement;
    const applyCursor = () => {
      canvas.style.cursor = getCustomCursor();
    };

    applyCursor();

    const controls = controlsRef.current;
    if (!controls) return;

    controls.addEventListener("start", applyCursor);
    controls.addEventListener("end", applyCursor);
    controls.addEventListener("change", applyCursor);

    return () => {
      controls.removeEventListener("start", applyCursor);
      controls.removeEventListener("end", applyCursor);
      controls.removeEventListener("change", applyCursor);
    };
  }, [gl]);

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={enabled}
      enableDamping
      dampingFactor={0.06}
      enablePan
      enableZoom
      minDistance={8}
      maxDistance={36}
      maxPolarAngle={Math.PI * 0.82}
      minPolarAngle={Math.PI * 0.12}
      panSpeed={0.75}
      rotateSpeed={0.55}
      zoomSpeed={0.85}
      target={[0, 0, 0]}
    />
  );
}
