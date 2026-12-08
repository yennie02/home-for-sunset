import Phaser from 'phaser';
import { drawFamilyGoal, drawRooftopBackdrop } from '../scenery';
import { addBodyText, addButton, addHeading, PALETTE } from '../ui';
import { playPickup } from '../sound';

export class EndingScene extends Phaser.Scene {
    private continueKey!: Phaser.Input.Keyboard.Key;

    constructor() { super('ending'); }

    create(): void {
        drawRooftopBackdrop(this);
        drawFamilyGoal(this, 640, 520);
        addHeading(this, 'A moment together', 640, 96, 62);
        addBodyText(this, '“Can we watch the sunset together?”', 640, 180, 31);
        const message = addBodyText(this, '', 640, 240, 24);
        this.time.delayedCall(800, () => {
            message.setText('The best part of the day is sharing it with you.');
            playPickup();
        });
        addButton(this, 640, 642, 320, 70, 'See the day’s keepsakes', () => this.scene.start('summary'), PALETTE.green);
        this.continueKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.input.keyboard!.on('keydown-SPACE', this.toSummary, this);
        this.continueKey.on('down', this.toSummary, this);
        this.cameras.main.fadeIn(350, 28, 20, 33);
        this.time.delayedCall(5_500, () => this.scene.start('summary'));
    }

    private toSummary(): void {
        if (this.scene.isActive('ending')) this.scene.start('summary');
    }
}
