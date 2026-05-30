"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";
import { MODEL_PATHS } from "@/data/portfolio";
import { MYSTERY_BLOCK_PATH } from "@/lib/models";
import { useSound } from "@/lib/sound";

type Props = { onEnter: () => void };

function normalizeBlock(scene: THREE.Group, targetSize: number) {
  const clone = scene.clone(true);
  clone.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(clone);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;

  clone.position.sub(center);
  const wrapper = new THREE.Group();
  wrapper.add(clone);
  wrapper.scale.setScalar(targetSize / maxDim);

  return wrapper;
}

function PlanetPreload() {
  useGLTF(MODEL_PATHS.garden);
  useGLTF(MODEL_PATHS.egg);
  useGLTF(MODEL_PATHS.tower);
  return null;
}

type BlockProps = {
  assetsReady: boolean;
  onEnter: () => void;
};

function MysteryBlockInteractive({ assetsReady, onEnter }: BlockProps) {
  const { scene } = useGLTF(MYSTERY_BLOCK_PATH);
  const { play } = useSound();
  const groupRef = useRef<THREE.Group>(null);
  const hitRef = useRef({ active: false, elapsed: 0 });
  const enterTimeout = useRef<number | null>(null);

  const normalized = useMemo(() => {
    const wrapper = normalizeBlock(scene, 1.05);
    wrapper.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.emissive = new THREE.Color("#000000");
            mat.emissiveIntensity = 0;
          }
        });
      }
    });
    return wrapper;
  }, [scene]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (!groupRef.current) return;

    let bounceY = 0;
    if (hitRef.current.active) {
      hitRef.current.elapsed += delta;
      const p = hitRef.current.elapsed;
      if (p < 0.12) {
        bounceY = (p / 0.12) * 0.45;
      } else if (p < 0.38) {
        bounceY = 0.45 * (1 - (p - 0.12) / 0.26);
      } else {
        hitRef.current.active = false;
      }
    }

    groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.06;
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.03 + bounceY;
  });

  useEffect(() => {
    return () => {
      if (enterTimeout.current !== null) window.clearTimeout(enterTimeout.current);
    };
  }, []);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!assetsReady || hitRef.current.active) return;
    hitRef.current = { active: true, elapsed: 0 };
    play("coin", true);
    enterTimeout.current = window.setTimeout(onEnter, 420);
  };

  return (
    <group ref={groupRef}>
      <group
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (assetsReady) play("hover");
        }}
      >
        <primitive object={normalized} />
      </group>
    </group>
  );
}

function EntryScene({ assetsReady, onEnter }: BlockProps) {
  return (
    <>
      <color attach="background" args={["#05020c"]} />
      <fog attach="fog" args={["#080414", 8, 20]} />
      <ambientLight intensity={0.32} color="#7060a0" />
      <directionalLight position={[3, 5, 4]} intensity={1} color="#fff4e8" castShadow />
      <PlanetPreload />
      <MysteryBlockInteractive assetsReady={assetsReady} onEnter={onEnter} />
    </>
  );
}

export function MysteryBlockEntry({ onEnter }: Props) {
  const [assetsReady, setAssetsReady] = useState(false);
  const enteredRef = useRef(false);

  const handleEnter = useCallback(() => {
    if (!assetsReady || enteredRef.current) return;
    enteredRef.current = true;
    onEnter();
  }, [assetsReady, onEnter]);

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();

    Promise.all([
      import("@/components/galaxy/GalaxyCanvas"),
      loader.loadAsync(MYSTERY_BLOCK_PATH),
      ...Object.values(MODEL_PATHS).map((path) => loader.loadAsync(path)),
    ]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path));
    useGLTF.preload(MYSTERY_BLOCK_PATH);
  }, []);

  return (
    <motion.div
      className="mystery-entry"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(4px)" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Enter galaxy"
    >
      <Canvas
        className="mystery-entry__canvas"
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0.1, 5.4], fov: 38, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <EntryScene assetsReady={assetsReady} onEnter={handleEnter} />
        </Suspense>
      </Canvas>

      {!assetsReady && (
        <div className="mystery-entry__footer">
          <div className="mystery-entry__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </motion.div>
  );
}
