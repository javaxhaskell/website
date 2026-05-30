"use client";

import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { MODEL_PATHS, type PlanetId } from "@/data/portfolio";
import { defaultCamera } from "@/lib/galaxy-layout";
import { GalaxyWorld } from "./GalaxyWorld";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

type Props = {
  selectedId: PlanetId | null;
  traveling: boolean;
  onSelect: (id: PlanetId) => void;
};

export default function GalaxyCanvas({ selectedId, traveling, onSelect }: Props) {
  useEffect(() => {
    Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path));
  }, []);

  return (
    <SceneErrorBoundary>
      <Canvas
        className="galaxy-canvas"
        dpr={[1, 2]}
        shadows
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        camera={{
          fov: defaultCamera.fov,
          near: 0.1,
          far: 120,
          position: defaultCamera.position,
        }}
      >
        <GalaxyWorld selectedId={selectedId} traveling={traveling} onSelect={onSelect} />
        <Preload all />
      </Canvas>
    </SceneErrorBoundary>
  );
}
