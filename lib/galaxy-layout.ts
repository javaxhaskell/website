import { type PlanetId } from "@/data/portfolio";

export const defaultCamera = {
  position: [0, 3.2, 16] as [number, number, number],
  lookAt: [0, 0, 0] as [number, number, number],
  fov: 42,
};

export type PlanetLayout = {
  position: [number, number, number];
  targetRadius: number;
  cameraOffset: [number, number, number];
  lookAtOffset?: [number, number, number];
  /** Normalizes hover label size across planets at different depths. */
  labelDistanceFactor: number;
};

const LABEL_BASE_DISTANCE_FACTOR = 16;
const LABEL_Y_OFFSET = 0.55;

function labelWorldDistance(
  layout: Pick<PlanetLayout, "position" | "targetRadius">,
  cameraPosition: [number, number, number],
) {
  const [px, py, pz] = layout.position;
  const [cx, cy, cz] = cameraPosition;
  const lx = px;
  const ly = py - layout.targetRadius - LABEL_Y_OFFSET;
  const lz = pz;
  const dx = lx - cx;
  const dy = ly - cy;
  const dz = lz - cz;
  return Math.hypot(dx, dy, dz);
}

function labelDistanceFactorFor(
  layout: Pick<PlanetLayout, "position" | "targetRadius">,
  referenceDistance: number,
) {
  return LABEL_BASE_DISTANCE_FACTOR * (labelWorldDistance(layout, defaultCamera.position) / referenceDistance);
}

const aboutReferenceDistance = labelWorldDistance(
  { position: [0, 0, 0], targetRadius: 2.8 },
  defaultCamera.position,
);

export const planetLayouts: Record<PlanetId, PlanetLayout> = {
  about: {
    position: [0, 0, 0],
    targetRadius: 2.8,
    cameraOffset: [0.5, 1.4, 6.2],
    lookAtOffset: [0, 0.4, 0],
    labelDistanceFactor: LABEL_BASE_DISTANCE_FACTOR,
  },
  projects: {
    position: [-7.5, 0, -2.5],
    targetRadius: 2.2,
    cameraOffset: [0, 0.9, 4.8],
    labelDistanceFactor: labelDistanceFactorFor(
      { position: [-7.5, 0, -2.5], targetRadius: 2.2 },
      aboutReferenceDistance,
    ),
  },
  experience: {
    position: [5.2, 0, 1.5],
    targetRadius: 2.4,
    cameraOffset: [0, 1.1, 5.2],
    labelDistanceFactor: labelDistanceFactorFor(
      { position: [5.2, 0, 1.5], targetRadius: 2.4 },
      aboutReferenceDistance,
    ),
  },
};
