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

## Regional wilderness (v1)

GM **Scene manager → New scene → Regional wilderness**. Choose 512, 1024 or 2048 square terrain tiles. The regional recipe stores three deterministic furnished local sites (petrol station, farmhouse and trading post) embedded on one highway, separated by wilderness, meadow, a river bridge and a roadside checkpoint. It does not store a giant terrain image. Lot placement reserves clear ground and keeps the local driveways aligned with the highway. The river is currently impassable except at the bridge; swimming and dynamic water flow are not part of this version.

Existing generated-site structures use their own art, props, fixtures, salvage, and door state. Global positions and IDs are translated consistently across client and server. The region reuses the existing 32-bit door, lamp and circuit protocol: three plots are supported, with one lamp per circuit, a shared main breaker and building water supply; the petrol station has the one fuel supply. NPCs are placed manually so a regional encounter cannot exceed the existing room cap. The GM can jump the camera (not actually teleport characters) to named POIs from the director. All original forest recipes remain readable.

Terrain tiles align to device pixels, eliminating fractional-transform gaps between adjacent chunk images. A tiny continuous-noise overview raster replaces the old blocky overview. Only two local ground canvases are cached in addition to normal bounded chunk textures; dynamic walls, furnishings, doors, and panels are drawn from live state.

Verification: `node tests/region-stream.cjs` exercises all three dimensions, stable recipes and site reachability, authoritative GM/player joining, loot and fuel setup, NPC placement, save/reload and bridge/river movement. The expanded `tests/forest-client-startup.cjs` renders regional sites, lights and the overview using synthetic test images (the private art pack is not available in the repository). Full live graphical exploration and performance remain player acceptance tests.
