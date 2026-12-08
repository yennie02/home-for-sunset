import Phaser from 'phaser';
import { addBodyText, addButton, addHeading, PALETTE } from '../ui';
import { run } from '../state';

export class PauseScene extends Phaser.Scene {
    private resumeKey!: Phaser.Input.Keyboard.Key;

    constructor() { super('pause'); }

    create(): void {
        this.add.rectangle(640, 360, 1280, 720, 0x120e19, 0.76);
        this.add.rectangle(640, 360, 540, 500, 0x493448, 0.97).setStrokeStyle(4, 0xf3d09a, 0.95);
        addHeading(this, 'Paused', 640, 190, 62);
        addBodyText(this, 'Take a breath. The sunset will wait.', 640, 246, 21);
        addButton(this, 640, 328, 300, 66, 'Resume', () => this.resume(), PALETTE.green);
        addButton(this, 640, 414, 300, 60, 'Restart room', () => this.scene.start('play'), PALETTE.gold);
        addButton(this, 640, 492, 300, 60, `Sound: ${run.muted ? 'Off' : 'On'}`, () => {
            run.muted = !run.muted;
            localStorage.setItem('home-for-sunset-muted', String(run.muted));
            this.scene.restart();
        }, PALETTE.plum);
        addButton(this, 640, 570, 300, 60, 'Return to title', () => {
            this.scene.stop('play');
            this.scene.start('title');
        }, PALETTE.rose);
        if (this.input.keyboard) this.resumeKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.cameras.main.fadeIn(180, 18, 14, 25);
    }

    update(): void {
        if (this.resumeKey && Phaser.Input.Keyboard.JustDown(this.resumeKey)) this.resume();
    }

    private resume(): void {
        this.scene.stop();
        this.scene.resume('play');
    }
}
