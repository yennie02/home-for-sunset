import Phaser from 'phaser';
import { ASSETS } from '../assets';
import { startNewRun, run, type Parent } from '../state';
import { addBodyText, addButton, addHeading, PALETTE } from '../ui';
import { startTheme } from '../sound';

export class TitleScene extends Phaser.Scene {
    private chosen: Parent = 'mom';
    private mom!: Phaser.GameObjects.Sprite;
    private dad!: Phaser.GameObjects.Sprite;
    private choiceLabel!: Phaser.GameObjects.Text;
    private leftKey!: Phaser.Input.Keyboard.Key;
    private rightKey!: Phaser.Input.Keyboard.Key;
    private acceptKey!: Phaser.Input.Keyboard.Key;
    private spaceKey!: Phaser.Input.Keyboard.Key;

    constructor() { super('title'); }

    preload(): void {
        ASSETS.momWalk.forEach((url, frame) => this.load.image(`mom-walk-${frame}`, url));
        ASSETS.dadWalk.forEach((url, frame) => this.load.image(`dad-walk-${frame}`, url));
        this.load.image('background-living', ASSETS.livingRoom);
        this.load.image('background-hallway', ASSETS.hallway);
        this.load.image('background-bedroom', ASSETS.bedroom);
        this.load.image('background-loft', ASSETS.loft);
        this.load.image('tabletop-korean', ASSETS.tabletopKorean);
        this.load.image('tv', ASSETS.tv);
        this.load.image('dad-open-gaming', ASSETS.dadOpenGaming);
        this.load.image('dad-hifiman', ASSETS.dadHifiman);
        this.load.image('dad-stacked-retro', ASSETS.dadStackedRetro);
        this.load.image('dad-floorstanding', ASSETS.dadFloorstanding);
        this.load.image('mom-shrimp-crackers', ASSETS.momShrimpCrackers);
        this.load.image('mom-van-cleef', ASSETS.momVanCleef);
    }

    create(): void {
        this.anims.create({
            key: 'walk-mom',
            frames: ASSETS.momWalk.map((_, frame) => ({ key: `mom-walk-${frame}`, frame: '__BASE' })),
            frameRate: 9,
            repeat: -1,
        });
        this.anims.create({
            key: 'walk-dad',
            frames: ASSETS.dadWalk.map((_, frame) => ({ key: `dad-walk-${frame}`, frame: '__BASE' })),
            frameRate: 9,
            repeat: -1,
        });
        this.add.image(640, 360, 'background-living').setDisplaySize(1280, 720);
        this.add.rectangle(640, 360, 1280, 720, 0x201723, 0.28);
        this.add.rectangle(640, 356, 920, 505, 0x231a29, 0.48).setStrokeStyle(2, 0xf4d39a, 0.35);
        addHeading(this, 'Home for Sunset', 640, 112, 72);
        addBodyText(this, 'A cozy climb through a home full of memories', 640, 170, 25);

        this.mom = this.add.sprite(530, 386, 'mom-walk-0').setScale(0.66).setInteractive({ useHandCursor: true });
        this.dad = this.add.sprite(750, 386, 'dad-walk-0').setScale(0.66).setInteractive({ useHandCursor: true });
        this.mom.on('pointerdown', () => this.select('mom'));
        this.dad.on('pointerdown', () => this.select('dad'));
        this.mom.setTint(0xffffff);
        this.dad.setTint(0xb5aeb4);
        this.add.text(530, 480, 'MOM', { fontFamily: 'Nunito, sans-serif', fontSize: 23, fontStyle: '900', color: '#fff8ee', stroke: '#4b2d27', strokeThickness: 4 }).setOrigin(0.5);
        this.add.text(750, 480, 'DAD', { fontFamily: 'Nunito, sans-serif', fontSize: 23, fontStyle: '900', color: '#fff8ee', stroke: '#4b2d27', strokeThickness: 4 }).setOrigin(0.5);
        this.choiceLabel = addBodyText(this, 'Mom and Dad handle the same. Choose who leads the climb.', 640, 536, 21);
        addButton(this, 640, 618, 240, 76, 'Start the climb', () => this.begin(), PALETTE.green);
        this.select(run.parent);
        this.cameras.main.fadeIn(350, 28, 20, 33);
        const keyboard = this.input.keyboard;
        if (keyboard) {
            this.leftKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
            this.rightKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
            this.acceptKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
            this.spaceKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        }
        startTheme(this);
    }

    update(): void {
        if (this.leftKey && Phaser.Input.Keyboard.JustDown(this.leftKey)) this.select('mom');
        if (this.rightKey && Phaser.Input.Keyboard.JustDown(this.rightKey)) this.select('dad');
        if ((this.acceptKey && Phaser.Input.Keyboard.JustDown(this.acceptKey))
            || (this.spaceKey && Phaser.Input.Keyboard.JustDown(this.spaceKey))) this.begin();
    }

    private select(parent: Parent): void {
        this.chosen = parent;
        this.mom.setScale(parent === 'mom' ? 0.72 : 0.63).setTint(parent === 'mom' ? 0xffffff : 0xb5aeb4);
        this.dad.setScale(parent === 'dad' ? 0.72 : 0.63).setTint(parent === 'dad' ? 0xffffff : 0xb5aeb4);
        this.choiceLabel.setText(`${parent === 'mom' ? 'Mom' : 'Dad'} selected · Click a portrait or use ← / →`);
    }

    private begin(): void {
        startNewRun(this.chosen);
        this.cameras.main.fadeOut(250, 28, 20, 33);
        this.time.delayedCall(260, () => this.scene.start('play'));
    }
}
