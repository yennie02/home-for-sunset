# Platformer 2D

A standalone manual platformer motor and seeded course generator. It uses the existing rigid-body solver and works independently of rendering. The example uses sprites for the character, terrain, ladders, stars and moving platforms.

## When to use it

Use for manually controlled exploration and traversal with jumps, wall kicks, ladders and moving terrain. Players choose their direction and pace. This is separate from autorun, grapple and ninja-rope packs; it has no rope or forced forward movement. Combat is outside this pack.

<!-- shared: which-platformer -->
### Which platformer?

| For | Compose | What it is |
|---|---|---|
| A platformer whose rules you write, with real bodies: a capsule hero, crates to push, things that fall | `physics-2d` on `world-side` | the `core-2d` manual's way: `spawn({ body: { shape: 'capsule', fixedRotation: true } })`, `body.grounded`, and an impulse to jump |
| Single-screen arcade platforming: Donkey Kong, Mario Bros, Bubble Bobble, Lode Runner, Snow Bros | the `platform-*` packs | kinematic fixed-step movement with arcade jump arcs over a cell map: `platform-map` (the level), `platform-walker` (moving, ladders, bars), `platform-movers` (lifts, conveyors), `platform-enemies` and `platform-hazards` (what hunts the player), `platform-rounds` (objectives, lives, stage sequences) |
| Modern traversal with a verified generated course: slopes, wall kicks, swings, seesaws, springs, dashes | `platformer-2d` | a motor over `physics-2d`'s solver in a world of its own, with abilities and a seeded generator whose courses come with the input replay that clears them |
| One-button courses: the runner keeps going and turns at walls, the player only jumps | `autorun-platformer-2d` | finite courses with pause pads, wall reversals and certified seeded generation |
| An endless runner | `runner-core` and a runner pack | seeded chunks laid ahead, a speed ramp, stumbles and power-ups |
<!-- /shared: which-platformer -->

## Requires

The kernel pack interface and `@phaser-ae/physics-2d/core`. It creates its own fixed-step World; no renderer or physics game attachment is required.

## API

```ts
import {generatePlatformer, createPlatformer} from '@phaser-ae/platformer-2d';
const level = generatePlatformer({seed:29, difficulty:'medium', profile:'adventure'});
const run = createPlatformer(level.config);
run.tick({move:1, jump:true}); // one 1/60-second step
run.tick({move:1, jump:false}); // early release shortens the jump
const verification = createPlatformer(level.config);
verification.replay(level.solution); // state.won === true
```

- `platformer2d()` attaches the kit as `game.platformer2d`.
- `PLATFORM_STEP`: 1/60 second. Accumulate renderer delta outside the pack.
- `createPlatformer(config)`: creates an independent simulation. Coordinates use x right, y down; surfaces and ladders use centres and dimensions. The player body is 18×26, or 18×16 while crouching. Config owns surfaces, ladders, optional coins, start/goal, deathY, gravity, speed, jumpSpeed and abilities.
- `tick({move?,jump?,climb?,drop?})`: move -1…1 accelerates/brakes; jump is a held button with a press edge, climb -1…1 goes up/down a ladder; drop disables collision with the current one-way support briefly. Jump buffering and coyote time are measured in simulation frames. Wall kicks require a fresh jump press, character permission AND `surface.wallJump: true`. Wall slides separately require both `abilities.wallSlide` and `surface.wallSlide`. Ordinary walls grant neither ability.
- `state`: position, velocity, frame, grounded/support/wall/ladder, phase, coyote/buffer counters, jumps, wallJumps, drops, climbed/ridingFrames, collected coin indices, won/lost and feedback.
- `surfaces`: current physical surface positions, including dynamic bodies, rotation in radians, active flags, warnings and remaining hit counts. Render these rather than static config positions.
- `platformPose(surface,frame)`: deterministic triangle-wave motion between the base position and its motion offset. Motion has x/y displacement, a period in frames and optional phase 0…1.
- `reset()`, `retry()`, `rewind(frames=120)`: restart, return to the latest grounded static checkpoint, or restore an earlier frame by exact input replay. Restoration includes moving-platform phase and collected coins.
- `recording()`, `compressPlatformReplay(inputs)`, `replay(trace)`: serializable timed controls. Solutions use physical input replay, never stored position playback.
- `generatePlatformer({seed,difficulty?,family?,profile?,rooms?})`: returns normalized parameters, authored config, route hints for the witness controller, compressed solution and metrics. Seeds are unsigned 32-bit integers; defaults are medium, auto and difficulty-based room count. The ground family defaults to classic; other families default to adventure.
- `platformFamilies`: meadow, highlands, descent, switchback, caverns, machinery, ground. Auto rotates across these families by seed. Within families, generation varies room combinations, elevation, gaps, widths, optional branches, lift periods and hazard placements.
- `platformProfiles`: classic has ladders, drop-through, variable jumps, six frames of coyote time and buffering; adventure additionally permits wall slides and wall jumps on explicitly marked surfaces. Authored configs can choose individual ability flags.
- `planPlatformRoute(config,route,budget=14000)`: conservative controller for generated-style routes. Route nodes identify a target surface and traversal kind; optional `x` chooses a landing point on a wide surface, and `takeoffX` chooses where to jump before a ground obstacle. `walk` nodes traverse connected land or walk off a raised obstacle. Returns solved or no-certificate plus real inputs and final state. Failure does not prove an arbitrary authored level impossible.
- `validatePlatformConfig(config)`: validates bounds, IDs, flags and movement parameters.

### Modern terrain and abilities

All features below are optional. Existing authored rectangles still work. The factory and generator remain independent of rendering.

| Configuration | Behaviour |
| --- | --- |
| Surface `slope: 'up' \| 'down'` | A solid triangular ramp using the surface bounds. Up rises to the right. Config `maxSlope` (degrees, default 50), `floorSnap` (units, default 8) and `slideOnSlope` control walkability, downhill adhesion and sliding. |
| Surface `oneWay: 'up' \| 'down' \| 'left' \| 'right'` | Solid only from the named side. Boolean true remains an up-facing platform. Drop applies only to up-facing supports. |
| Surface `belt` | Signed contact speed in units/second. Conveyors and travelators share this API. It affects the supported character, never an airborne one. |
| Surface `traction: {acceleration, braking, speed}` | Ground motor rates in units/second² and a speed multiplier. Ice can retain momentum; sticky ground can reduce speed. |
| Surface `motion: {x,y,period,phase,path,dwell,loop,activation,departure}` | Original offset motion or a route of relative waypoint offsets. Period/dwell are frames; phase is 0–1. Routes ping-pong unless loop is true. Activation is always, ride or signal; departure momentum is full, upward or none. |
| Surface `swing: {anchor,length,kick,tilt,damping}` | A dynamic deck constrained by a real distance joint. Start exactly one chain length from the world-space anchor. Kick is initial horizontal velocity. Tilt false holds the deck level; true permits rotation. |
| Surface `seesaw: {limit,mass}` | A physical revolute joint at the deck centre, with angular limits in radians. Passenger weight tilts the deck. |
| Surface `crumble: {delay,respawn,fall}` | Contact starts a warning. Fall true retains a solid accelerated falling body; otherwise it disappears. Optional respawn delay follows the trigger delay. Zero/omitted respawn means reset only. |
| Surface `cycle: {on,off,phase,warning}` | Frame-based appearance cycle, with warning progress. A solid waits to reappear if the player occupies it. |
| Surface `spring: {x,y,boost}` | Launch velocity; y must be negative. Optional boost adds upward speed while Jump is held. |
| Surface `crush: 'stop' \| 'hazard'` | Kinematic moving platforms stop when squeezing the player against another solid, or cause a loss. Default is stop. |
| Surface `crate: {mass}` | A dynamic, nonrotating box that the player can push and stand on. |
| Surface `door: true` | Identifies a door for presentation. An open signal disables its collision; other surfaces can also be signal targets. |
| Surface `breakable: {from,hits,reward}` | From below, above or either. Above requires the Down/stomp input. Actual impacts reduce hits; destruction awards reward once. |
| Surface `ledge: 'left' \| 'right' \| 'both'` | Explicit permission to catch a corner while falling towards it. Jump/Up climbs when clear; Down releases. |
| `abilities.crouch` | Enables `input.crouch`, shrinking the body with feet fixed. Standing is refused beneath an obstruction. |
| `abilities.ledgeGrab` | Enables grabbing only the permitted ledges. |
| `abilities.airJumps` | Number of additional airborne jumps, 0–3. Landing restores them. |
| `abilities.dash` | Enables a directional dash with `input.dash`. One charge, restored by landing. Config `dashSpeed` and `dashFrames` set its travel. |
| `abilities.swim` | Enables swimming in water zones. Jump swims up; climb controls vertical movement. |

`config.triggers` contains `{id,x,y,w,h,kind,latched,targets}`. Kind is button (hold `input.interact` nearby) or plate (player/crate contact). Targets are `{surface,action}` with open, activate or reverse. Latched signals persist; momentary signals expire when released. State exposes active signal IDs.

`config.zones` contains `{id,x,y,w,h,kind,...}`. Water uses `flowX/flowY` and swimming controls; wind uses `xForce/yForce` accelerations in world units/s² (positive Y points down). Overlapping wind forces add. In horizontal wind, the walking/air steering motor uses a damped response of 4/s, capped by the normal acceleration/traction limit, so it cannot erase the external push each tick. A force of 400 produces approximately 100 units/s of drift; opposite movement input can counter-steer. Leaving the zone restores normal braking; walls still stop motion. Vertical wind adds to gravity, changing jump height and airtime. Dash, ladder and swim controls retain their own motor response. Water zones are not automatically lethal without swimming; use a hazard or death boundary when that is intended.

State also reports crouched/height, hanging surface ID, air jumps, dashes, dash readiness, reward and mechanic event counters. Input recordings restore switches, destroyed blocks, body positions, motion clocks, swimming, timers and abilities exactly. Retry returns to the most recent safe static checkpoint, including the simulation state at that time.

### Focused and mixed mechanic courses

```ts
import {generatePlatformWorkshop, createPlatformer} from '@phaser-ae/platformer-2d';
const level = generatePlatformWorkshop({
  seed: 29, difficulty: 'hard', mechanic: 'mixed',
});
const replay = createPlatformer(level.config);
replay.replay(level.solution); // won
// Reproduce the same workshop, including the selected mechanic:
const same = generatePlatformWorkshop(level.parameters);
```

- `platformMechanics` lists walls, slopes, one-way, conveyors, moving, swinging, crumbling, timed, springs, traction, crushing, seesaws, crates, switches, breakables, crouching, ledges, air-jumps, dashing, water and wind. `platformLessons` gives concise human instructions.
- `generatePlatformWorkshop({seed,difficulty?,mechanic?,rooms?})` selects one mechanic or mixed. Defaults are medium, mixed and 3–7 rooms according to difficulty and seed. Explicit room counts are 1–8. It returns config, normalized parameters including mechanic, timed physical solution, mechanic order, lesson, workshopSteps and metrics.
- Courses vary direction, room order, dimensions, optional lofts/upper routes, timing, terrain and mechanic variants. Difficulty narrows transfer decks, accelerates crumbling deadlines, adjusts forces and increases course length. Each focused course is an introduction to that mechanic; mixed courses combine them.
- `planPlatformWorkshop(config,steps,budget?)` is the witness controller for these generated courses. It returns solved, solution, final state and progress. It is not an exhaustive solver for arbitrary authored puzzles.
- Each returned workshop is independently replayed. Up to 256 deterministic candidates are tried; exhaustion throws rather than substituting a fixed level. Certificates prove initial solvability, not optimal play or safety after every player decision.

## Options

The factory takes no options. Generator difficulties are easy, medium, hard and very-hard; rooms can be 3–10. Difficulty increases route length, gap size and hazard exposure and narrows resting platforms. Physics stay consistent across difficulties.

Ground courses keep a mostly continuous lower land route with occasional real pits. Above it are raised obstacles, two-step stairs, terraces, bonus platforms and ladder lofts. The lower route is certified for both profiles without needing wall jumps. Ground coverage is over 80%; the generator always includes a genuine pit and an optional upper route.

Courses combine gaps, uphill jumps, one-way drops, ladder climbs, lift transfers and (adventure) wall wells. Switchbacks change direction across vertically separated rows; caverns add ceilings; machinery emphasizes moving platforms. Stars and their side ledges are optional challenges, not mandatory waypoints. Finishing requires landing near the green goal.

Every returned level passes the witness controller, an independent replay and two negative controls that hold only left/right. Rejected candidates are regenerated deterministically, up to 128 attempts. Exhaustion throws explicitly rather than returning a fixed fallback. Metrics expose actual replay frames, jumps, wall jumps, drops, climbing, lift riding, branches, structural signature and attempt number. These prove initial solvability, not an optimal route or recovery from every player decision.

## Limits

180 surfaces, 30 ladders, 30 triggers, 30 zones, 100 optional coins and 24,000 simulation frames. Moving offsets and waypoints are bounded to ±500 units and periods to 120–2400 frames. Surfaces have one motion model: waypoint, swing, seesaw or crate. Slopes are solid triangular ramps; freeform terrain, enemies and combat remain outside this pack. Suspended decks use a distance joint, not a simulated flexible chain with individual links. Crush policies currently cover kinematic waypoint platforms. Ledge grabs require static rectangular surfaces; moving, rotating and sloped ledges are rejected explicitly.

The sprite gallery has Original courses, each focused mechanic and Mixed mechanics in its Mechanic course selector. Original courses retain the Course style/profile controls; mechanic courses enable the abilities they need. All have New level, Whole course, Solve, checkpoint retry, rewind and reset. Keyboard: arrows/A-D move, Space jumps, W/S climb/swim, C crouches, Shift dashes, E uses buttons. Touch buttons provide the same controls. Instructions change with the current room. The example contains presentation and input only; rules, generation and solution validation are in this pack.
