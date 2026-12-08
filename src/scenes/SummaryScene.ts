import Phaser from 'phaser';
import { drawFamilyGoal, drawRooftopBackdrop } from '../scenery';
import { run } from '../state';
import { addBodyText, addButton, addHeading, PALETTE } from '../ui';

export class SummaryScene extends Phaser.Scene {
    private againKey!: Phaser.Input.Keyboard.Key;

    constructor() { super('summary'); }

    create(): void {
        drawRooftopBackdrop(this);
        drawFamilyGoal(this, 640, 446);
        this.add.rectangle(640, 360, 780, 600, 0x39283d, 0.9).setStrokeStyle(4, 0xf6d58e, 0.9);
        addHeading(this, 'Home for Sunset', 640, 110, 64);
        addBodyText(this, 'The best part of the day is sharing it with you.', 640, 178, 23);
        const total = Math.floor(run.elapsed);
        const minutes = Math.floor(total / 60);
        const seconds = String(total % 60).padStart(2, '0');
        addBodyText(this, `Time  ${minutes}:${seconds}     Falls  ${run.falls}     Keepsakes  ${run.keepsakes.length}/4`, 640, 535, 26);
        addButton(this, 640, 620, 280, 72, 'Play again', () => this.scene.start('title'), PALETTE.green);
        this.againKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.input.keyboard!.on('keydown-SPACE', this.returnToTitle, this);
        this.againKey.on('down', this.returnToTitle, this);
        this.cameras.main.fadeIn(350, 28, 20, 33);
    }

    private returnToTitle(): void {
        if (this.scene.isActive('summary')) this.scene.start('title');
    }
}
