# Session handoff — standalone migration in progress

The designer explicitly asked to migrate Home for Sunset off Phaser AE. Continue the standalone migration; do not revert to Phaser AE, upload custom files, or publish to phaser.io. They want future sessions to pick up from this state.

## Current state

- Root `package.json` now uses `phaser` `^3.90.0`, Vite, and TypeScript. `npm install` completed and created the root lockfile/node_modules.
- New standalone app source is in `src/`: `main.ts`, `assets.ts`, `rooms.ts`, `state.ts`, `ui.ts`, `sound.ts`, `scenery.ts`, CSS, and scenes for title, play, pause, ending, and summary.
- `design/crew/` contains the supplied local background images. The designer supplied individual animation frames at root: `mom_walk_0.png` through `mom_walk_3.png` and `dad_walk_0.png` through `dad_walk_3.png`. `src/assets.ts` imports them locally, and `TitleScene` creates ordered 0–3 Phaser animations. The designer says the current animation looks good.
- `game/` and `phaser/` are retained as a legacy Phaser AE snapshot, not the active app. Root `AGENTS.md` has been updated accordingly.
- `.claude/launch.json` now starts Vite on port 4173; verify the preview launcher works.

## Immediate next steps

1. The individual-frame version passed `npm.cmd run build`; check final output again after further changes.
2. Continue browser QA at `http://localhost:4173`: check console/runtime errors and test movement/animation in both directions, all rooms, pause/restart, falls/checkpoints and exit transitions.
3. Fix gameplay issues found. In particular test Phaser Arcade collisions, one-way platforms, moving platform body updates/riding, crumble respawn, fall/checkpoint behavior, pause restart, and whether the room exit overlaps trigger correctly.
4. Check title Space/Enter and parent selection, all five rooms, sound toggle, memory pickup commit-on-landing, ending and summary.
5. Verify the Vite preview launcher, write a standalone `README.md`, ensure no active source/runtime command depends on Phaser AE or external assets, and run the final build.

## Active commands and files

- `npm run dev` — local development server at port 4173.
- `npm run build` — strict TypeScript check and Vite production bundle.
- `npm run typecheck` — TypeScript only.
- `src/main.ts` — Phaser config and scene registration.
- `src/scenes/PlayScene.ts` — current movement, collision, room gameplay, HUD and rewards; this has not yet been browser-tested.
- `src/scenes/TitleScene.ts`, `PauseScene.ts`, `EndingScene.ts`, `SummaryScene.ts` — screen flow.
- `src/rooms.ts` — room layouts; Family Study currently uses the supplied loft background, Stairwell the hallway, Bedroom the bedroom image, and Rooftop code-drawn scenery.
- `src/assets.ts` imports the user-provided files directly from local workspace paths. Keep them local; no Phaser AE upload is available on the current plan.
- Planned follow-up: the designer wants personalized room backgrounds for Mom and Dad and will create them. Do not invent replacements now. Once files arrive, update room background selection to use the chosen parent while keeping the platform layouts shared unless asked otherwise.

The account's Phaser AE custom upload was attempted and explicitly blocked because uploads require Phaser Pro. The walk sheets are still present locally, so the standalone migration is the intended route to use them.
