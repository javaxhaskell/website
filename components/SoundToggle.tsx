"use client";

import { motion } from "framer-motion";
import { useSound } from "@/lib/sound";
import { quickTransition } from "@/lib/motion";

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      {muted ? (
        <>
          <line x1="18" y1="9" x2="22" y2="13" />
          <line x1="22" y1="9" x2="18" y2="13" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
    </svg>
  );
}

export function SoundToggle() {
  const { muted, toggleMute } = useSound();

  return (
    <motion.button
      type="button"
      className="sound-toggle"
      onClick={toggleMute}
      aria-label={muted ? "Enable sound and music" : "Mute sound and music"}
      aria-pressed={!muted}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={quickTransition}
    >
      <SoundIcon muted={muted} />
    </motion.button>
  );
}
