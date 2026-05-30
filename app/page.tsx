"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CursorOverlay } from "@/components/CursorOverlay";
import { PlanetPanel } from "@/components/galaxy/PlanetPanel";
import { GalaxyHUD } from "@/components/GalaxyHUD";
import { MysteryBlockEntry } from "@/components/loading/MysteryBlockEntry";
import { getPlanet, type PlanetId } from "@/data/portfolio";
import { useSound } from "@/lib/sound";

const GalaxyCanvas = dynamic(() => import("@/components/galaxy/GalaxyCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function HomePage() {
  const [entered, setEntered] = useState(false);
  const [selectedId, setSelectedId] = useState<PlanetId | null>(null);
  const [traveling, setTraveling] = useState(false);
  const { play } = useSound();

  const onSelect = useCallback(
    (id: PlanetId) => {
      play("travel");
      setTraveling(true);
      window.setTimeout(() => {
        setSelectedId(id);
        setTraveling(false);
      }, 750);
    },
    [play]
  );

  const onClose = useCallback(() => {
    play("back");
    setSelectedId(null);
  }, [play]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedId) onClose();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [selectedId, onClose]);

  const selectedPlanet = selectedId ? (getPlanet(selectedId) ?? null) : null;

  return (
    <main className="galaxy-app">
      <CursorOverlay />
      <AnimatePresence>{!entered && <MysteryBlockEntry onEnter={() => setEntered(true)} />}</AnimatePresence>

      {entered && (
        <>
          <GalaxyHUD selectedPlanet={selectedPlanet} />
          <GalaxyCanvas selectedId={selectedId} traveling={traveling} onSelect={onSelect} />
          <PlanetPanel planetId={selectedId} onClose={onClose} />
        </>
      )}
    </main>
  );
}
