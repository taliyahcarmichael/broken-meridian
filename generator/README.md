# Meridian Room Planner · phase 7

Open Meridian-Site-Planner-V7.html directly in a desktop browser. The private build embeds two colour sheets and registry metadata. It runs offline. Select New layout or enter a seed, choose furnishing density, inspect a room or prop, and toggle Bounds. Export JSON saves the current draft. The same type, requestedSeed, growth, style and density reproduce it with this version of the registry.

This is a private authoring preview. Four or six rooms connect to straight, cross or offset halls. Each plan exports room dimensions, corridors, exterior exits, a main entrance and an interior spawn. Rebuilding at another density preserves the shell. Site plans add exterior walking space, outdoor props and a road. The older building-only API keeps voids blocked. Recipes, furnishing variants, arrangement, doorway positions and spacing vary. Top-down coordinates are in source pixels. Wall rectangles and prop arrays follow Meridian ordering. Use room prop IDs to resolve atlas entries and slots for per-instance identity. Floor lists reference tile candidates. Base openings are tested with doors open. No door animation, live stock transfers, actors, multiplayer transport, live import or server persistence is included. Lighting is a preview treatment. Large sprite rectangles are conservative obstacles. Validation checks a 16 by 16 actor on a four-pixel grid and access to at least one side of each prop. It does not simulate facing, moving furniture or vehicles.

## Private data

Keep the catalogue, maps and generated files outside the public site and Git. In a separate working directory put the unpacked V2 catalogue at V2/catalogue.json alongside its textures and unmatched.txt. Use the included registry.json directly or regenerate from supplied base game archives named base (IV2) and ref.bin (IV3). Run with Python 3 and Node 22 or later. Only use trusted source archives.

    python3 /path/to/generator/scan.py
    python3 /path/to/generator/registry.py
    python3 /path/to/generator/make-preview.py
    node /path/to/generator/test.cjs registry.json
    node /path/to/generator/sites.cjs registry.json

The scanner reads compressed map tables without running game code. Delete temporary scan.json after rebuilding. Only aggregates are needed at runtime. Metadata includes colour and normal references, source rectangles, alias names, approximate categories, observed counts and quarter-turn bins. The spacing table stores sample count and median nearest-centre distance within 96 pixels. Nearby objects may sit across walls. Use these values as hints. The generator uses frequencies and selected distance hints with original room rules. It does not infer exact room boundaries or copy layouts. Review means excluded from automated selection. Inspect actual artwork before approving more roles. Case-insensitive lookup returns null for ambiguous names.

Tests against the existing scenes expect this folder to be inside the Meridian repository beside public. The portable kit includes prop snapshots for the same checks.

## Site exports

Call MeridianRooms.site(reg,seed,density,style,type,growth). Choose Petrol station, Farmhouse, Warehouse or Roadside store. Use growth 0, 0.35, 1 or 2. The site has one straight road, a clear driveway and a south-facing entrance. The road spawn is for the approach preview. Road and drive rectangles reserve clearance only. Vehicle physics and trailer turning are outside this test. Pumps and wrecks are static scenery.

Ground layers draw in array order. The outside records refer to the same objects already in props, so avoid spawning them twice. To reproduce tile noise use the seed and drawing order in preview.html. The registry search reports indoor placement roles. Explicit outdoor rules select additional keys independently. No source images are stored in Git.

## Dressing

Use the room schedule for close-ups and Full site to return. Set Clutter and Deterioration to zero for the bare furnished scene. History changes the selection of personal items and incident debris. Clutter controls belongings, rugs and history props. Deterioration controls dirt, plant growth, breakage and compatible damaged sink artwork from 65%. These details are decorative and have no gameplay, collision or loot effects.

Call MeridianRooms.dress(reg, plan, {clutter:70, wear:40, history:'Abandoned'}) after site generation. It replaces details, damage and dressing on the same plan. Render under before furniture, floor and surface above it and yard outside. Damage maps a prop slot to its replacement sprite ID. Slider channels reveal predetermined details by level. Run node dressing.cjs registry.json alongside the other two suites.

## Rotation and placement

The last argument of site is motion (0 aligned, 0.45 subtle, 1 natural, 1.5 scattered). Include it with the seed and site options to reproduce a plan. A new strength can refit objects. Version 5 uses clockwise radians in angle and at index 5 of each props tuple. Every placed rectangle is a conservative axis-aligned footprint. Draw the original atlas crop at its native size about that footprint's centre, then apply the rotation about the same centre. Use contains for oriented picking. The Bounds view shows reserved areas. Walls, counters and plumbing remain aligned. The generator keeps structural aisles clear. Garden spacing and yard debris vary even in Aligned mode.

## Offline scavenging

Choose a supply level and click a numbered marker or use Container list, then Search. Take one unit or take everything into the test pack. Amber means unsearched, green means supplies remain, grey means empty. Disable markers for asset inspection.

Search history and withdrawals are stored in this browser under site type, requested seed and supply level. Return to those settings in the same copy of the planner to resume. A browser may block local storage on file URLs, in which case the panel reports session-only operation. The test pack totals withdrawals from containers present in the current layout. Restoring a hidden container restores its history. Clutter, wear, angle and building style do not refill searched containers. Supply levels are separate trials.

Export includes remaining stock as [kind,x,y,width,height,label,items] and salvage.ids in matching order. salvage.state contains search flags and quantities taken, and salvage.bag contains totals. For programmatic reconstruction call Salvage.open(plan, level, savedState) after dressing. Call sync after another dressing pass. This is a GM test harness, with no range check for clicking containers, no inventory weight, no authority over live player inventories and no server sync. Rates are provisional. Test with node salvage.cjs registry.json.

## Utilities · offline simulation

Click door thresholds, wall switches, windows, the generator or the fuse panel. The Power & Access table provides equivalent controls. In room focus, Full site restores exterior access. Controls toggles indicator visibility. Lamps require a running generator, fuel, the main breaker and a closed local circuit. Run 1 hour advances fuel consumption only. Test refill restores eight simulated running hours without taking campaign fuel. Generator starts at six hours. Day, Dusk and Night change ambient light. Light polygons use opaque walls, closed doors and shut windows, separate from gameplay vision. Furniture has contact shadows but does not occlude the light rays.

Utilities.install(plan, saved) runs after dressing. Utilities.act updates the state. Save plan.utilities with the export. Add utilities.solids to base walls and props for movement, and use utilities.obstacles for light rays. Doors change immediately. Window shutters change lighting only. Controls persist by site type, seed and hall shape in local browser storage where available. GM testing allows inspecting containers even behind closed doors. No network transport or live-engine simulation is required. Run node utilities.cjs registry.json.
