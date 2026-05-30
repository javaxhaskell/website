"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { ContactShadows, Stars } from "@react-three/drei";
import { Suspense, useCallback, useState } from "react";
import { planets, type PlanetId } from "@/data/portfolio";
import { planetLayouts } from "@/lib/galaxy-layout";
import { CameraRig } from "./CameraRig";
import { GalaxyControls } from "./GalaxyControls";
import { PlanetOrbit } from "./PlanetOrbit";

type Props = {
  selectedId: PlanetId | null;
  traveling: boolean;
  onSelect: (id: PlanetId) => void;
};

function SceneContent({ selectedId, traveling, onSelect }: Props) {
  const [hoveredId, setHoveredId] = useState<PlanetId | null>(null);
  const [planetDragging, setPlanetDragging] = useState(false);
  const [freeExplore, setFreeExplore] = useState(true);

  const onExploreModeChange = useCallback((exploring: boolean) => {
    setFreeExplore(exploring);
  }, []);

  const orbitEnabled =
    freeExplore && !selectedId && !traveling && !hoveredId && !planetDragging;

  return (
    <>
      <color attach="background" args={["#05020c"]} />
      <fog attach="fog" args={["#080414", 24, 62]} />

      <mesh position={[-18, 6, -36]} scale={[34, 22, 1]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#1a0838" transparent opacity={0.045} />
      </mesh>

      <mesh position={[0, -10, -14]} rotation={[-Math.PI / 2.2, 0, 0]} scale={[50, 30, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#120820" transparent opacity={0.04} />
      </mesh>

      <Stars radius={90} depth={45} count={7000} factor={3.5} saturation={0.04} fade speed={0.3} />
      <Stars radius={130} depth={70} count={2500} factor={5} saturation={0} fade speed={0.12} />

      <ambientLight intensity={0.28} color="#7060a0" />
      <directionalLight
        position={[10, 12, 8]}
        intensity={1.35}
        color="#fff4ee"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-8, 4, -6]} intensity={0.35} color="#503878" />
      <pointLight position={[0, -5, 3]} intensity={0.28} color="#402060" distance={35} />

      <GalaxyControls enabled={orbitEnabled} />
      <CameraRig
        selectedId={selectedId}
        traveling={traveling}
        onExploreModeChange={onExploreModeChange}
      />

      <ContactShadows position={[0, -3.2, 0]} opacity={0.28} scale={32} blur={2.8} far={14} color="#180828" />

      {planets.map((planet) => (
        <PlanetOrbit
          key={planet.id}
          planet={planet}
          layout={planetLayouts[planet.id]}
          selectedId={selectedId}
          hoveredId={hoveredId}
          onSelect={onSelect}
          onHover={setHoveredId}
          onDragChange={setPlanetDragging}
        />
      ))}

      <EffectComposer multisampling={4}>
        <Bloom luminanceThreshold={0.72} luminanceSmoothing={0.4} intensity={0.45} mipmapBlur />
        <Vignette eskil offset={0.12} darkness={0.5} />
      </EffectComposer>
    </>
  );
}

export function GalaxyWorld(props: Props) {
  return (
    <Suspense fallback={null}>
      <SceneContent {...props} />
    </Suspense>
  );
}
