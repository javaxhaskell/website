"use client";

import { Float, Html } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import { type PlanetDef, type PlanetId } from "@/data/portfolio";
import { type PlanetLayout } from "@/lib/galaxy-layout";
import { PlanetLabel } from "./PlanetLabel";
import { PlanetModel } from "./PlanetModel";

type Props = {
  planet: PlanetDef;
  layout: PlanetLayout;
  selectedId: PlanetId | null;
  hoveredId: PlanetId | null;
  onSelect: (id: PlanetId) => void;
  onHover: (id: PlanetId | null) => void;
  onDragChange: (dragging: boolean) => void;
};

export function PlanetOrbit({
  planet,
  layout,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  onDragChange,
}: Props) {
  const isSelected = selectedId === planet.id;
  const isHovered = hoveredId === planet.id;
  const isDimmed = !!selectedId && !isSelected;
  const showLabel = isHovered || isSelected;

  const spinRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({ active: false, moved: false, lastX: 0, lastY: 0 });

  useFrame((_, delta) => {
    if (!spinRef.current || isDragging || isDimmed) return;
    spinRef.current.rotation.y += delta * (isSelected || isHovered ? 0.06 : 0.1);
  });

  const endDrag = (selectOnTap: boolean) => {
    if (drag.current.active && selectOnTap && !drag.current.moved) {
      onSelect(planet.id);
    }
    drag.current.active = false;
    drag.current.moved = false;
    setIsDragging(false);
    onDragChange(false);
  };

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    drag.current = { active: true, moved: false, lastX: e.clientX, lastY: e.clientY };
    setIsDragging(true);
    onDragChange(true);
    (e.nativeEvent.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!drag.current.active) return;
    e.stopPropagation();

    const dx = e.clientX - drag.current.lastX;
    const dy = e.clientY - drag.current.lastY;
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.current.moved = true;

    drag.current.lastX = e.clientX;
    drag.current.lastY = e.clientY;

    if (spinRef.current) {
      spinRef.current.rotation.y += dx * 0.008;
      spinRef.current.rotation.x = THREE.MathUtils.clamp(
        spinRef.current.rotation.x + dy * 0.005,
        -0.55,
        0.55
      );
    }
  };

  const onPointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.nativeEvent.target as HTMLElement).releasePointerCapture(e.pointerId);
    endDrag(true);
  };

  const onPointerCancel = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    endDrag(false);
  };

  return (
    <Float
      speed={planet.id === "about" ? 1.1 : 1.6}
      rotationIntensity={0.05}
      floatIntensity={0.28}
      floatingRange={[-0.06, 0.06]}
    >
      <group position={layout.position}>
        <group
          scale={isHovered ? 1.03 : 1}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(planet.id);
          }}
          onPointerOut={() => {
            onHover(null);
          }}
        >
          <group ref={spinRef} scale={isDimmed ? 0.92 : 1}>
            <PlanetModel
              modelPath={planet.modelPath}
              targetRadius={layout.targetRadius}
              spinning={false}
              highlighted={isSelected || isHovered}
            />
          </group>

          {isDimmed && (
            <mesh>
              <sphereGeometry args={[layout.targetRadius * 1.15, 16, 16]} />
              <meshBasicMaterial color="#020408" transparent opacity={0.4} />
            </mesh>
          )}
        </group>

        <Html
          center
          distanceFactor={layout.labelDistanceFactor}
          position={[0, -layout.targetRadius - 0.55, 0]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <PlanetLabel title={planet.title} visible={showLabel} />
        </Html>
      </group>
    </Float>
  );
}
