# Home for Sunset — standalone Phaser 3 game

This workspace is migrating away from Phaser AE by the designer's request. The active game is a self-contained Node/Vite project using the open-source Phaser 3 npm package. Do not use the Phaser AE CLI, upload flow, crew, or publish commands for this project.

## Active app

- Root `package.json` is authoritative: `npm run dev`, `npm run build`, `npm run preview`, `npm run typecheck`.
- `src/` is the active game. `src/main.ts` boots Phaser; scenes are under `src/scenes/`; room layouts are in `src/rooms.ts`.
- `design/crew/` contains the supplied background and original character files. The individual walk frames `mom_walk_0.png` through `mom_walk_3.png` and `dad_walk_0.png` through `dad_walk_3.png` are in the project root and loaded in numeric order. Import assets locally through `src/assets.ts`; never require Phaser AE uploads.
- `game/`, `phaser/`, and the old Phaser AE generated output are retained only as a legacy snapshot. Do not treat them as active source or overwrite the root scripts with Phaser AE commands.
- Keep runtime assets local; do not add remote font, image, audio, or service dependencies without the designer's request.

## Game requirements

Implement the five-room, single-screen family platform climb from `design/gdd.md`: Living Room, Family Study, Stairwell Landing, Bedroom, and Rooftop Lookout. Preserve parent selection, walk animations, responsive run/jump/double-jump, coyote time, jump buffering, couch/bed bounce, moving shelves, crumbling roof tiles, checkpoints, optional keepsakes/memories, pause/mute, ending, and run summary. The game has no lethal hazards or game-over state.

Planned follow-up: the designer wants distinct, more personal room backgrounds for Mom and Dad and will create them. Until those files arrive, keep the current shared room backgrounds. When supplied, make the room background selection depend on the chosen parent without changing the level rules.

Controls: Arrow keys or A/D to move; Space to jump (hold for height, press again in air for double jump); Escape/P to pause; gamepad where available. Keep the 1280×720 pixel-art presentation and resize with Phaser Scale.FIT.

## Workflow

1. Read the relevant source and design before changing it; preserve supplied art.
2. Run `npm run typecheck` and `npm run build` after edits.
3. Run the standalone app with `npm run dev` and verify it in a real browser: title/parent selection, movement and the walk strips, each room, pause/mute, keepsake pickup, falls/checkpoints, ending and summary.
4. Fix runtime or visual issues before calling the migration complete. No Phaser AE smoke/play/publish workflow applies.
5. Keep `README.md` and this file aligned with the actual standalone commands and architecture.

In PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.
