# Streamed wilderness: Forest (v1)

GM **Scene manager → New scene → Forest**. The seed is stable and the Clutter slider governs tree and brush density. The four tested size options are 256, 512, 1024 and 2048 square 16-pixel map tiles. The engine uses 20 world pixels per metre. For the largest map this means 32,768 world pixels (about 1.64 km) per side, with 4,096 512-pixel chunks.

Only the small immutable recipe is saved in the generated-sites table; both the field worker and player clients regenerate identical geometry from it. Existing field persistence still stores actors, vehicle state, supplies and manual layout separately from the recipe. Tree trunks block movement and rays. Brush and leaves are decorative in this first version.

Geometry is held in a 96-entry LRU and client color textures in a 32-entry LRU (~32 MiB of raw RGBA terrain, plus viewport and sprite buffers). Two missing detailed chunks at most are composited per draw; a nearby chunk is prefetched when budget permits. Far zoom uses a lightweight terrain/road overview, not a giant texture. Vehicle, weather and local lighting layers use viewport-sized canvases. The forest uses simpler night visibility/flashlight shading than the existing interior renderer; ordinary maps retain their original full normal-map lighting. NPC/vehicle state is still handled by the existing authoritative room (40 NPC limit, no far-NPC dormancy yet). The first version includes a continuous winding vehicle route, a footpath, canopy, ground cover, start clearing and two vehicles; no structures, water features or other biomes.

## Verification
- `node tests/forest-stream.cjs`: deterministic geometry, cache bounds, all map sizes, chunk crossing, tree ray and movement collision, remote GM placement, GM/player loading and persistence through the real bundled runtime.
- `node tests/forest-render.cjs`: native Canvas 2D rendering/caching in isolation, requires `@napi-rs/canvas`; set `FOREST_SCREENSHOT` to a PNG path for a view of the generated terrain.
- `node server/deploy.mjs /tmp/worker.mjs && node server/check-sites.cjs /tmp/worker.mjs`: existing scene presets.
- `node tests/npc-placement.cjs && node tests/field127.cjs`: existing GM placement and field interactions.

The private production field media pack is not part of this repository; run live GM/player exploration after the deployment. In-game FPS depends on the device, view size, weather and entities. The size selector is a supported experimental range, not a proven absolute engine limit.
