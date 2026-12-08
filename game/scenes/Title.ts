import { game } from '../engine.js';
import assets from '../assets.json';
import { chooseParent, getChosenParent, type Parent } from '../player-choice.js';
import { beginRun } from '../run-state.js';
import { startTheme } from '../audio.js';

/**
 * The title screen: the first thing the player sees.
 *
 * Usually the game's name (or its logo, if it has one), its title art and music, and the way in. The way in is
 * already here: the Play button, Space or Enter goes to 'play'. Add more buttons (levels, settings) the same way:
 * the skin's styles, an engine icon, and no width, so each fits its icon and caption.
 *
 * Everything this screen shows comes from the 'title' pack in assets.json, or is painted in art.ts. The 'game' pack
 * is still loading while the title is up, so the way in waits for it: it only waits if the player is quicker than
 * the download.
 *
 * A game that drops straight into play can delete this file and go to 'play' from main.ts.
 */
const NAME = 'Home for Sunset';

/**
 * A title screen designed on phaser.io arrives as a file in the 'title' pack (`title-screen`). With the
 * `title-screen` pack composed, it plays exactly as designed (its art, motion, music and the way into play) and
 * this scene does nothing else. Without one, the plain way in below.
 */
interface TitlePlayer { play(file: unknown, options: { next: string; wait: () => unknown }): unknown }
const designed = (): TitlePlayer | null => {
    const player = (game as unknown as { titleScreen?: TitlePlayer }).titleScreen;
    return player && game.assets.has('title-screen') ? player : null;
};

let titleActive = false;

export const Title = {
    name: 'title',
    enter(): void {
        titleActive = true;
        const player = designed();
        if (player) {
            player.play(game.assets.get('title-screen'), { next: 'play', wait: () => game.assets.load(assets, { pack: 'game' }) });
            return;
        }
        const W = game.screen.width, H = game.screen.height;
        game.background.gradient('#141a3a', '#3a2a5a');
        game.ui.label({ anchor: 'center', y: -H * 0.39, w: W - 64, h: 130, text: NAME, style: 'heading' });

        let starting = false;
        let changeParent = (parent: Parent): void => chooseParent(parent);
        void game.assets.load(assets, { pack: 'game' }).then(() => {
            if (!titleActive || starting) return;
            game.background.picture('background-room-1-the-living-room', 'cover');
            const portraits: Partial<Record<Parent, { scale: number; alpha: number }>> = {};
            let select = (_parent: Parent): void => {};
            portraits.mom = game.spawn({
                id: 'choose-mom', texture: 'mom', x: W * 0.43, y: H * 0.66, height: 190, layer: 'front',
                pointer: { onTap: () => select('mom') },
            });
            portraits.dad = game.spawn({
                id: 'choose-dad', texture: 'dad', x: W * 0.57, y: H * 0.66, height: 190, layer: 'front',
                pointer: { onTap: () => select('dad') },
            });
            const choice = game.text('', W / 2, H * 0.83, {
                size: 25, color: '#fff8ee', stroke: { color: '#3a241c', width: 4 },
            });
            select = (parent: Parent): void => {
                chooseParent(parent);
                for (const [name, portrait] of Object.entries(portraits)) {
                    if (!portrait) continue;
                    portrait.scale = name === parent ? 1 : 0.86;
                    portrait.alpha = name === parent ? 1 : 0.72;
                }
                choice.text = `Chosen: ${parent === 'mom' ? 'Mom' : 'Dad'} — tap a portrait to switch`;
            };
            changeParent = select;
            select(getChosenParent());
        });
        const start = (): void => {
            if (starting) return;
            starting = true;
            startTheme();
            beginRun();
            void game.assets.load(assets, { pack: 'game' }).then(() => game.scenes.go('play'));
        };
        game.controls.bind('title-left', { keys: ['ArrowLeft', 'KeyA'], pad: ['left'] });
        game.controls.bind('title-right', { keys: ['ArrowRight', 'KeyD'], pad: ['right'] });
        game.controls.bind('title-accept', { keys: ['Space', 'Enter'], pad: ['a'] });
        game.ui.button({ anchor: 'center', y: H * 0.41, h: 82, text: 'Play', style: 'good', icon: 'play', onClick: start });
        game.step('title', () => {
            if (game.controls.justPressed('title-left')) changeParent('mom');
            if (game.controls.justPressed('title-right')) changeParent('dad');
            if (game.controls.justPressed('title-accept')) start();
        });
    },
    exit(): void {
        titleActive = false;
    },
};
