import { type Transition, type Variants } from "framer-motion";

export const galaxyEase = [0.22, 1, 0.36, 1] as const;

export const smoothTransition: Transition = {
  duration: 0.55,
  ease: galaxyEase,
};

export const quickTransition: Transition = {
  duration: 0.32,
  ease: galaxyEase,
};

export const introVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: galaxyEase },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5, ease: galaxyEase },
  },
};

export const sceneVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: galaxyEase, delay: 0.15 },
  },
};

export const planetFloatVariants: Variants = {
  idle: { y: [0, -6, 0], rotate: [0, 1.5, 0] },
};

export const detailVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: galaxyEase },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.98,
    transition: { duration: 0.3, ease: galaxyEase },
  },
};

export const hudVariants: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: galaxyEase, delay: 0.4 } },
};
