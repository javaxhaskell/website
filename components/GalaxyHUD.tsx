"use client";

import { motion } from "framer-motion";
import { PLACEHOLDERS, type PlanetDef } from "@/data/portfolio";
import { hudVariants } from "@/lib/motion";
import { useSound } from "@/lib/sound";
import { SoundToggle } from "./SoundToggle";

type Props = {
  selectedPlanet: PlanetDef | null;
};

export function GalaxyHUD({ selectedPlanet }: Props) {
  const { play } = useSound();

  return (
    <motion.header className="galaxy-hud" variants={hudVariants} initial="hidden" animate="visible">
      <div className="galaxy-hud__left">
        <a
          href={PLACEHOLDERS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="galaxy-hud__title"
          onClick={() => play("select")}
        >
          Arham Shuaib
        </a>
      </div>

      {selectedPlanet && (
        <div className="galaxy-hud__center">
          <p className="galaxy-hud__hint galaxy-hud__hint--active">
            Exploring <strong>{selectedPlanet.title}</strong>
          </p>
        </div>
      )}

      <div className="galaxy-hud__right">
        <SoundToggle />
      </div>
    </motion.header>
  );
}
