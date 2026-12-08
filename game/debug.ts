import { game } from './engine.js';
import { chooseParent, getChosenParent, type Parent } from './player-choice.js';
import { ROOMS } from './rooms.js';
import { run } from './run-state.js';

/**
 * The game's debug controls: the ways into it that playing would take minutes to reach (docs/make-a-2d-game.md and docs/00-kernel.md, Debug
 * controls). `bake play` runs them with `cheat`, and a person opens them with the backquote key (`) or `?cheats`.
 *
 * Add the game's own here: a jump to any level, a power-up, infinite lives, win or lose now. A jump starts the game
 * as a player would find it there, and an outcome goes through the game's own path, so what is checked is what a
 * player gets. main.ts adds them at boot, before the first scene, so they work from any screen. Run before the game
 * is ready (`game.ready`), a control waits for it by itself.
 *
 * Register the run's state here too, once the game keeps it in one object: `game.inspect.state(() => run)`. Every
 * inspection then reports it, so a reviewer's change request says "level 14, 1 life, score 8400" from the game itself.
 */
export function addDebugControls(): void
{
    game.inspect.state(() => run);
    game.cheats.add({
        name: 'screen',
        does: 'Go straight to a screen: title, play or gameover',
        args: 'name',
        run: name => { game.scenes.go(name ?? 'title'); return `screen ${name ?? 'title'}`; },
    });
    game.cheats.add({
        name: 'room',
        does: 'Start at a room as if entering it normally',
        args: 'n: 1 to 5',
        run: n => {
            const number = Number(n ?? 1);
            if (!Number.isInteger(number) || number < 1 || number > ROOMS.length) return 'room must be 1 to 5';
            run.room = number - 1;
            run.falls = 0;
            run.elapsed = 0;
            run.checkpointRoom = -1;
            run.completed = false;
            run.lastMemory = '';
            run.forceFall = false;
            run.forceWin = false;
            run.forceCheckpoint = false;
            run.keepsakes = ROOMS.slice(0, number - 1)
                .flatMap(room => room.keepsake ? [room.keepsake[getChosenParent()].key] : []);
            game.scenes.go('play');
            return `room ${number}: ${ROOMS[number - 1].name}`;
        },
    });
    game.cheats.add({
        name: 'parent',
        does: 'Switch the playable parent and restart the room',
        args: 'mom or dad',
        run: name => {
            if (name !== 'mom' && name !== 'dad') return 'parent must be mom or dad';
            chooseParent(name as Parent);
            run.keepsakes = ROOMS.slice(0, run.room)
                .flatMap(room => room.keepsake ? [room.keepsake[name as Parent].key] : []);
            run.lastMemory = '';
            run.checkpointRoom = -1;
            game.scenes.go('play');
            return `parent ${name}`;
        },
    });
    game.cheats.add({
        name: 'ending',
        does: 'Jump to the sunset summary with all keepsakes found',
        args: '',
        run: () => {
            run.room = ROOMS.length - 1;
            run.completed = true;
            run.keepsakes = ROOMS.flatMap(room => room.keepsake ? [room.keepsake[getChosenParent()].key] : []);
            game.scenes.go('ending');
            return 'ending';
        },
    });
    game.cheats.add({
        name: 'give-keepsake',
        does: 'Collect one of the chosen parent’s keepsakes',
        args: 'keepsake key',
        run: key => {
            const item = ROOMS.map(room => room.keepsake?.[getChosenParent()])
                .find(keepsake => keepsake && (keepsake.key === key || keepsake.name.toLowerCase() === key?.toLowerCase()));
            if (!item) return 'unknown keepsake for the chosen parent';
            if (!run.keepsakes.includes(item.key)) run.keepsakes.push(item.key);
            run.lastMemory = item.memory;
            game.scenes.go('play');
            return `keepsake ${item.name}`;
        },
    });
    game.cheats.add({
        name: 'checkpoint',
        does: 'Light this room’s checkpoint and restart there',
        args: '',
        run: () => {
            run.forceCheckpoint = true;
            game.scenes.go('play');
            return 'checkpoint lit';
        },
    });
    game.cheats.add({
        name: 'invincible',
        does: 'Toggle a safe bottom edge for falling',
        args: 'on or off',
        run: value => {
            if (value !== 'on' && value !== 'off') return 'use invincible on or invincible off';
            run.invincible = value === 'on';
            game.scenes.go('play');
            return `invincible ${value}`;
        },
    });
    game.cheats.add({
        name: 'double-jump',
        does: 'Allow up to three consecutive airborne jumps',
        args: 'on or off',
        run: value => {
            if (value !== 'on' && value !== 'off') return 'use double-jump on or double-jump off';
            run.doubleJump = value === 'on';
            game.scenes.go('play');
            return `double-jump ${value}`;
        },
    });
    game.cheats.add({
        name: 'slow-motion',
        does: 'Toggle quarter-speed game simulation',
        args: 'on or off',
        run: value => {
            if (value !== 'on' && value !== 'off') return 'use slow-motion on or slow-motion off';
            run.slowMotion = value === 'on';
            return `slow-motion ${value}`;
        },
    });
    game.cheats.add({
        name: 'win-room',
        does: 'Win this room through the game’s normal exit path',
        args: '',
        run: () => {
            run.forceWin = true;
            game.scenes.go('play');
            return `win room ${run.room + 1}`;
        },
    });
    game.cheats.add({
        name: 'fall',
        does: 'Fall through an opening and return to the active checkpoint',
        args: '',
        run: () => {
            run.forceFall = true;
            game.scenes.go('play');
            return 'fall';
        },
    });
}
