import Phaser from 'phaser';
import { TitleScene } from './scenes/TitleScene';
import { PlayScene } from './scenes/PlayScene';
import { PauseScene } from './scenes/PauseScene';
import { EndingScene } from './scenes/EndingScene';
import { SummaryScene } from './scenes/SummaryScene';
import './style.css';

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#171320',
    pixelArt: true,
    roundPixels: true,
    antialias: false,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
    },
    input: { gamepad: true },
    physics: {
        default: 'arcade',
        arcade: { gravity: { x: 0, y: 1000 }, debug: false },
    },
    scene: [TitleScene, PlayScene, PauseScene, EndingScene, SummaryScene],
});
