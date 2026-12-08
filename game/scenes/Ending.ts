import { game } from '../engine.js';

export const Ending = {
    name: 'ending',
    enter(): void {
        const W = game.screen.width, H = game.screen.height;
        game.background.picture('background-rooftop', 'cover');
        game.spawn({ id: 'sunset-blanket', texture: 'goal-blanket', x: W / 2, y: H * 0.66, width: 200, height: 58, layer: 'world' });
        game.spawn({ id: 'kid', texture: 'goal-kid', x: W / 2 - 30, y: H * 0.58, height: 74, layer: 'world' });
        game.spawn({ id: 'small-white-dog', texture: 'goal-dog', x: W / 2 + 38, y: H * 0.63, height: 40, layer: 'world' });
        game.ui.label({ anchor: 'center', y: -H * 0.31, w: W - 64, h: 112, text: 'A moment together', style: 'heading' });
        game.text('She asks to watch the sunset together.', W / 2, H * 0.27, {
            size: 28, color: '#fff8ee', stroke: { color: '#49334a', width: 4 },
        });
        const message = game.text('', W / 2, H * 0.37, {
            size: 22, color: '#fff8ee', stroke: { color: '#49334a', width: 3 },
        });
        game.after(1.2, () => { message.text = 'I’m glad we made it here together.'; });
        game.ui.button({
            anchor: 'center', y: H * 0.39, h: 72, text: 'See the day’s keepsakes',
            style: 'good', icon: 'play', onClick: () => game.scenes.go('gameover'),
        });
        game.controls.bind('ending-continue', { keys: ['Space', 'Enter'], pad: ['a'] });
        game.step('ending', () => {
            if (game.controls.justPressed('ending-continue')) game.scenes.go('gameover');
        });
    },
};
