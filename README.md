# Arham Shuaib · Galaxy Portfolio

A premium **3D galaxy hub** built with React Three Fiber, using three supplied GLB planet models as the visual centerpiece.

## Planets (GLB models)

| World | Model | Content |
|-------|-------|---------|
| **About Me** | `super_mario_galaxy_-_good_egg_garden_planet.glb` | Bio, GitHub, LinkedIn, email |
| **Projects** | `egg_planet.glb` | Ariel, Sentra, TimeExchange, A* AI |
| **Experience** | `super_mario_galaxy_-_good_egg_tower_planet.glb` | Internships, Encode Scholar, programs |

Models live in `/public/models/planets/` and are loaded directly via `useGLTF`, with no procedural sphere replacements.

## Stack

- Next.js 15 · React 19 · TypeScript
- React Three Fiber · Drei · Postprocessing
- Framer Motion (UI overlays)

## Run

```bash
npm install
npm run dev
```

If you see **Internal Server Error (500)** or `Cannot find module './xxx.js'`, the dev cache is stale:

```bash
npm run dev:clean
```

**Do not run `npm run build` while `npm run dev` is active.** Both write to `.next` and corrupt the dev server. The `build` script now stops dev servers automatically before building.

## Structure

```
/public/models/planets/     ← GLB assets (required)
/data/portfolio.ts          ← content for all 3 worlds
/lib/galaxy-layout.ts       ← 3D positions + camera paths
/components/galaxy/
  PlanetModel.tsx           ← GLB loader + normalize/center
  PlanetOrbit.tsx           ← hover/click interaction
  GalaxyWorld.tsx           ← scene, lighting, stars
  CameraRig.tsx             ← cinematic travel
  PlanetPanel.tsx           ← in-world content UI
```

## Interaction

1. Warp intro → 3D galaxy hub
2. Hover a planet for title/subtitle
3. Click to travel; camera flies to the world
4. Glass panel slides in; planet stays visible in frame
5. `Esc` or **Return to Galaxy** to go back
