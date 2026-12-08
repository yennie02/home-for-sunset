import { game } from '../engine.js';
import { PLATFORM_STEP, type PlatformState } from '@phaser-ae/platformer-2d';
import { getChosenParent } from '../player-choice.js';
import { ROOMS } from '../rooms.js';
import { run as session } from '../run-state.js';
import { saveMutePreference } from '../audio.js';

export const Play = {
    name: 'play',
    enter(): void {
        const W = game.screen.width;
        const room = ROOMS[session.room] ?? ROOMS[0];
        const forceFall = session.forceFall;
        const forceWin = session.forceWin;
        const forceCheckpoint = session.forceCheckpoint;
        session.forceFall = false;
        session.forceWin = false;
        session.forceCheckpoint = false;
        let surfaces = [...room.config.surfaces];
        let start = room.config.start;
        if (forceFall) {
            const gapLeft = 610, gapRight = 790;
            surfaces = surfaces.flatMap(surface => {
                if (!surface.id.includes('floor')) return [surface];
                const left = surface.x - surface.w / 2, right = surface.x + surface.w / 2;
                if (right <= gapLeft || left >= gapRight) return [surface];
                const pieces = [];
                if (left < gapLeft) pieces.push({ ...surface, id: `${surface.id}-debug-left`, x: (left + gapLeft) / 2, w: gapLeft - left });
                if (right > gapRight) pieces.push({ ...surface, id: `${surface.id}-debug-right`, x: (gapRight + right) / 2, w: right - gapRight });
                return pieces;
            });
            start = { x: 700, y: 550 };
        } else if (forceWin) {
            start = room.config.goal;
        } else if (forceCheckpoint) {
            const checkpoint = room.config.surfaces.find(surface => surface.checkpoint);
            if (checkpoint) start = { x: checkpoint.x, y: checkpoint.y - checkpoint.h / 2 - 13 };
        }
        if (session.invincible) surfaces.push({ id: 'debug-bottom-edge', x: W / 2, y: 720, w: W, h: 40 });
        const config = {
            ...room.config,
            surfaces,
            start,
            deathY: session.invincible ? 1800 : room.config.deathY,
            abilities: { ...room.config.abilities, airJumps: session.doubleJump ? 3 : room.config.abilities.airJumps },
        };
        const platform = game.platformer2d.createPlatformer(config);
        game.background.picture(room.background, 'cover');
        let state: PlatformState = platform.state;
        let accumulator = 0;
        let checkpointReached = '';
        const rattlingSurfaces = new Set<string>();
        const parent = getChosenParent();

        if (room.name === 'Living Room') {
            game.spawn({ id: 'open-floor-gap', texture: 'open-floor-gap', x: 750, y: 592, width: 300, height: 56, layer: 'world' });
        } else if (room.name === 'Rooftop Lookout') {
            game.spawn({ id: 'open-floor-gap', texture: 'open-floor-gap', x: 850, y: 592, width: 180, height: 56, layer: 'world' });
        }
        if (forceFall) game.spawn({ id: 'debug-fall-gap', texture: 'open-floor-gap', x: 700, y: 592, width: 180, height: 56, layer: 'world' });

        const platforms = platform.surfaces
            .filter(surface => !surface.id.includes('floor') && !surface.id.startsWith('boundary-'))
            .map(surface => ({
                id: surface.id,
                sprite: game.spawn({
                    id: `platform-${surface.id}`,
                    texture: surface.id.includes('roof-tile') ? 'platform-roof-tile'
                        : surface.id.includes('couch') || surface.id === 'bed' ? 'platform-couch' : 'platform-wood',
                    x: surface.x, y: surface.y, width: surface.w, height: surface.h, layer: 'world',
                }),
            }));
        const checkpointLamps = platform.surfaces.filter(surface => surface.checkpoint).map(surface => ({
            id: surface.id,
            sprite: game.spawn({
                id: `checkpoint-${surface.id}`, texture: 'checkpoint-lamp', x: surface.x,
                y: surface.y - surface.h / 2 - 24, height: 48, layer: 'world',
            }),
        }));

        if (room.rooftop) {
            game.spawn({ id: 'sunset-blanket', texture: 'goal-blanket', x: 1120, y: 570, width: 200, height: 58, layer: 'world' });
            game.spawn({ id: 'kid', texture: 'goal-kid', x: 1100, y: 514, height: 74, layer: 'world' });
            game.spawn({ id: 'small-white-dog', texture: 'goal-dog', x: 1166, y: 548, height: 40, layer: 'world' });
        } else {
            game.spawn({
                id: 'exit-door', texture: 'exit-door', x: room.config.goal.x,
                y: room.config.goal.y - 60, height: 120, layer: 'world',
            });
        }

        const player = game.spawn({
            id: 'player', texture: parent, x: state.x, y: state.y - 33,
            height: 92, layer: 'world', tags: ['player'],
        });
        const keepsake = room.keepsake?.[parent];
        const keepsakeSprite = keepsake ? game.spawn({
            id: `keepsake-${keepsake.key}`, texture: keepsake.key,
            x: room.keepsake?.x ?? 0, y: room.keepsake?.y ?? 0,
            width: 52, height: 52, layer: 'world', tags: ['keepsake'],
        }) : null;
        let pendingKeepsake = false;
        let memoryTimer = 0;
        const memoryX = Math.max(220, Math.min(W - 220, player.x));
        const memoryPanel = game.spawn({
            id: 'memory-bubble', texture: 'memory-bubble', x: memoryX, y: player.y - 74,
            width: 420, height: 74, layer: 'world',
        });
        memoryPanel.visible = false;
        const memoryText = game.text('', memoryX, player.y - 74, {
            size: 18, color: '#49334a', layer: 'world',
        });
        memoryText.visible = false;
        if (keepsakeSprite && keepsake && session.keepsakes.includes(keepsake.key)) keepsakeSprite.visible = false;
        if (keepsakeSprite && keepsake && !session.keepsakes.includes(keepsake.key)) {
            game.tween.to(keepsakeSprite, { y: keepsakeSprite.y - 7, rot: 0.08 }, {
                duration: 0.85, yoyo: true, loop: true,
            });
        }
        if (session.lastMemory) {
            memoryText.text = session.lastMemory;
            memoryText.visible = true;
            memoryPanel.visible = true;
            memoryTimer = 4;
            session.lastMemory = '';
        }
        const roomLabel = game.text(`${session.room + 1}/5  ${room.name}`, 24, 22, {
            align: 'left', baseline: 'top', size: 21, color: '#fff8ee',
            stroke: { color: '#241a20', width: 3 },
        });
        game.text(`${parent === 'mom' ? 'Mom' : 'Dad'}  ·  Move A/D or arrows  ·  Hold Space/A for height  ·  Jump again in air`, 24, 50, {
            align: 'left', baseline: 'top', size: 17, color: '#fff8ee',
            stroke: { color: '#241a20', width: 3 },
        });
        const fallCounter = game.text(`Falls: ${session.falls}`, 24, 76, {
            align: 'left', baseline: 'top', size: 20, color: '#fff8ee',
            stroke: { color: '#241a20', width: 3 },
        });
        const checkpointLabel = game.text('Checkpoint: start', 24, 103, {
            align: 'left', baseline: 'top', size: 18, color: '#fff8ee',
            stroke: { color: '#241a20', width: 3 },
        });
        game.spawn({ id: 'hud-info-panel', texture: 'hud-panel', x: 320, y: 68, width: 640, height: 128, layer: 'hud', z: -5 });
        game.spawn({ id: 'hud-keepsake-panel', texture: 'hud-panel', x: 1050, y: 90, width: 200, height: 48, layer: 'hud', z: -5 });
        game.spawn({ id: 'hud-keepsake-icon', texture: 'keepsake-icon', x: 974, y: 90, width: 28, height: 28, layer: 'hud', z: 1 });
        const keepsakeCounter = game.text(`Keepsakes: ${session.keepsakes.length}/4`, 996, 78, {
            align: 'left', baseline: 'top', size: 19, color: '#fff8ee',
            stroke: { color: '#241a20', width: 3 },
        });
        game.controls.bind('jump', { keys: ['Space'], pad: ['a'] });
        game.controls.bind('pause', { keys: ['Escape', 'KeyP'], pad: ['start'] });
        game.ui.pauseButton();
        game.ui.muteButton({ onClick: saveMutePreference });

        game.step('play', dt => {
            if (game.controls.justPressed('pause')) { game.scenes.push('pause'); return; }
            session.elapsed += dt;
            const move = game.controls.axis('move').x;
            accumulator += dt * (session.slowMotion ? 0.25 : 1);
            while (accumulator >= PLATFORM_STEP) {
                const previousJumps = state.jumps;
                const previousSupport = state.support;
                const previouslyCollected = state.coins.includes(0);
                const previousVy = state.vy;
                state = platform.tick({ move, jump: game.controls.pressed('jump') });
                accumulator -= PLATFORM_STEP;
                if (state.jumps > previousJumps) {
                    game.sound.play('jump');
                    game.tween.to(player, { sx: 0.94, sy: 1.08 }, { duration: 0.09, yoyo: true });
                }
                if (state.support && state.support !== previousSupport && (state.support.includes('couch') || state.support === 'bed')) {
                    game.sound.play('bounce');
                    const spring = platforms.find(item => item.id === state.support);
                    if (spring) game.tween.to(spring.sprite, { sy: 0.78 }, { duration: 0.12, yoyo: true });
                }
                if (!previousSupport && state.grounded) {
                    if (previousVy > 360) game.feel.shake(2, 0.12);
                    game.tween.to(player, { sx: 1.08, sy: 0.9 }, { duration: 0.09, yoyo: true });
                }
                if (!previouslyCollected && state.coins.includes(0)) {
                    game.sound.play('pickup');
                    if (room.keepsake) game.particles.burst({
                        x: room.keepsake.x, y: room.keepsake.y, count: 16, frame: 'particle:spark',
                        layer: 'front', speed: [35, 115], lifespan: [0.25, 0.5], color: ['#fff1bb', '#f6d58e'],
                    });
                }
                if (state.lost) {
                    game.sound.play('fall');
                    session.falls++;
                    fallCounter.text = `Falls: ${session.falls}`;
                    if (forceFall) {
                        session.forceCheckpoint = session.checkpointRoom === session.room;
                        game.scenes.go('play');
                        return;
                    }
                    state = platform.retry();
                    game.particles.burst({
                        x: state.x, y: state.y, count: 14, frame: 'particle:soft',
                        layer: 'front', speed: [25, 95], lifespan: [0.25, 0.45], color: ['#fff1bb', '#d2b48c'],
                    });
                }
                if (keepsake && state.coins.includes(0)) {
                    if (keepsakeSprite) keepsakeSprite.visible = false;
                    if (!pendingKeepsake && !session.keepsakes.includes(keepsake.key)) {
                        pendingKeepsake = true;
                        memoryText.text = keepsake.memory;
                        memoryText.visible = true;
                        memoryPanel.visible = true;
                        memoryTimer = 5;
                    }
                    if (pendingKeepsake && state.grounded) {
                        if (!session.keepsakes.includes(keepsake.key)) session.keepsakes.push(keepsake.key);
                        pendingKeepsake = false;
                        keepsakeCounter.text = `Keepsakes: ${session.keepsakes.length}/4`;
                        memoryTimer = 4;
                    }
                } else if (pendingKeepsake) {
                    pendingKeepsake = false;
                    memoryPanel.visible = false;
                    memoryText.visible = false;
                    if (keepsakeSprite && !session.keepsakes.includes(keepsake?.key ?? '')) keepsakeSprite.visible = true;
                }
                if (state.support && checkpointReached !== state.support) {
                    const lamp = checkpointLamps.find(item => item.id === state.support);
                    if (lamp) {
                        checkpointReached = state.support;
                        session.checkpointRoom = session.room;
                        lamp.sprite.setFrame(1);
                        checkpointLabel.text = 'Checkpoint: lit';
                    }
                }
                const rooftopReached = room.rooftop
                    && Math.hypot(state.x - room.config.goal.x, state.y - room.config.goal.y) < 70;
                if (state.won || rooftopReached) {
                    game.sound.play('door');
                    if (session.room + 1 < ROOMS.length) {
                        session.room++;
                        game.scenes.go('play');
                    } else {
                        session.completed = true;
                        game.scenes.go('ending');
                    }
                    return;
                }
            }
            player.x = state.x;
            player.y = state.y - 33;
            player.sx = move < -0.05 ? -1 : move > 0.05 ? 1 : player.sx;
            if (keepsakeSprite && keepsake && !state.coins.includes(0) && !session.keepsakes.includes(keepsake.key)) {
                keepsakeSprite.visible = true;
            }
            if (memoryTimer > 0) {
                memoryTimer = Math.max(0, memoryTimer - dt);
                if (memoryTimer === 0 && !pendingKeepsake) {
                    memoryPanel.visible = false;
                    memoryText.visible = false;
                }
            }
            const bubbleX = Math.max(220, Math.min(W - 220, player.x));
            memoryPanel.x = bubbleX;
            memoryPanel.y = player.y - 76;
            memoryText.x = bubbleX;
            memoryText.y = player.y - 76;
            const live = platform.surfaces;
            for (const item of platforms) {
                const surface = live.find(candidate => candidate.id === item.id);
                if (!surface) continue;
                if (surface.warning > 0 && !rattlingSurfaces.has(surface.id)) {
                    rattlingSurfaces.add(surface.id);
                    game.sound.play('rattle');
                    game.particles.burst({
                        x: surface.x, y: surface.y - surface.h / 2, count: 8, frame: 'particle:soft',
                        layer: 'front', speed: [12, 48], lifespan: [0.3, 0.55], color: ['#d7c3b0', '#f6d58e'],
                    });
                } else if (surface.warning === 0) {
                    rattlingSurfaces.delete(surface.id);
                }
                item.sprite.x = surface.x;
                item.sprite.y = surface.y;
                item.sprite.rot = surface.angle + (surface.warning > 0 ? Math.sin(state.frame * 1.8) * 0.045 * surface.warning : 0);
                item.sprite.visible = surface.active;
                item.sprite.tint = surface.warning > 0 ? '#f6d58e' : '#ffffff';
            }
        });
    },
};
