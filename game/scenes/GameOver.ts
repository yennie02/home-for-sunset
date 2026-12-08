import { game } from '../engine.js';
import { run } from '../run-state.js';

/**
 * How a game ends: won, lost, or out of time.
 *
 * Usually the result and the score, and the way back. The way back is already here: Play again (or Space or Enter)
 * goes to 'play', and Title to the title. Show the score as a `label` under the heading, in the skin main.ts chose.
 *
 * A game that never ends, or ends some other way, can delete this file.
 */
export const GameOver = {
    name: 'gameover',
    enter(): void {
        const W = game.screen.width, H = game.screen.height;
        const totalSeconds = Math.floor(run.elapsed);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = String(totalSeconds % 60).padStart(2, '0');
        game.background.picture('background-rooftop', 'cover');
        game.spawn({ id: 'sunset-blanket', texture: 'goal-blanket', x: W / 2, y: H * 0.63, width: 200, height: 58, layer: 'world' });
        game.spawn({ id: 'kid', texture: 'goal-kid', x: W / 2 - 30, y: H * 0.56, height: 74, layer: 'world' });
        game.spawn({ id: 'small-white-dog', texture: 'goal-dog', x: W / 2 + 38, y: H * 0.61, height: 40, layer: 'world' });
        game.ui.label({ anchor: 'center', y: -H * 0.32, w: W - 64, h: 120, text: 'Home for Sunset', style: 'heading' });
        game.text('She asks to watch the sunset together.', W / 2, H * 0.27, {
            size: 28, color: '#fff8ee', stroke: { color: '#49334a', width: 4 },
        });
        game.text('The best part of the day is sharing it with you.', W / 2, H * 0.36, {
            size: 21, color: '#fff8ee', stroke: { color: '#49334a', width: 3 },
        });
        game.text(`Time ${minutes}:${seconds}     Falls ${run.falls}     Keepsakes ${run.keepsakes.length}/4`, W / 2, H * 0.77, {
            size: 24, color: '#fff8ee', stroke: { color: '#49334a', width: 4 },
        });
        game.ui.button({ anchor: 'center', y: H * 0.36, h: 76, text: 'Play Again', style: 'good', icon: 'restart', onClick: () => game.scenes.go('title') });
        game.step('gameover', () => {
            if (game.input.keyPressed('Space') || game.input.keyPressed('Enter')) game.scenes.go('title');
        });
    },
};
