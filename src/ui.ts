import Phaser from 'phaser';

const PALETTE = {
    gold: 0xe7ad55,
    green: 0x67b949,
    rose: 0xc77d86,
    plum: 0x62445e,
    cream: 0xfff5df,
};

export function addButton(
    scene: Phaser.Scene,
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    onClick: () => void,
    fill = PALETTE.gold,
): Phaser.GameObjects.Rectangle {
    scene.add.rectangle(x + 2, y + 6, width, height, 0x241720, 0.58).setDepth(20);
    const button = scene.add.rectangle(x, y, width, height, fill).setDepth(21)
        .setStrokeStyle(3, 0xfff0ce, 0.95)
        .setInteractive({ useHandCursor: true });
    const text = scene.add.text(x, y, label, {
        fontFamily: 'Nunito, Trebuchet MS, sans-serif',
        fontSize: Math.min(26, height * 0.38),
        fontStyle: '900',
        color: '#fffaf0',
        stroke: '#5b3b32',
        strokeThickness: 4,
        align: 'center',
    }).setOrigin(0.5).setDepth(22);
    text.setWordWrapWidth(width - 22, true);
    button.setData('caption', text);
    button.on('pointerover', () => button.setFillStyle(Phaser.Display.Color.GetColor(
        Math.min(255, ((fill >> 16) & 255) + 18),
        Math.min(255, ((fill >> 8) & 255) + 18),
        Math.min(255, (fill & 255) + 18),
    )));
    button.on('pointerout', () => button.setFillStyle(fill));
    button.on('pointerdown', () => button.setScale(0.98));
    button.on('pointerup', () => { button.setScale(1); onClick(); });
    button.on('destroy', () => text.destroy());
    return button;
}

export function addHeading(scene: Phaser.Scene, text: string, x: number, y: number, size = 58): Phaser.GameObjects.Text {
    return scene.add.text(x, y, text, {
        fontFamily: 'Nunito, Trebuchet MS, sans-serif',
        fontSize: size,
        fontStyle: '900',
        color: '#fff8ee',
        stroke: '#4b2d27',
        strokeThickness: Math.max(5, size * 0.09),
        shadow: { color: '#1b1420', blur: 0, fill: true, offsetX: 4, offsetY: 6 },
        align: 'center',
    }).setOrigin(0.5);
}

export function addBodyText(scene: Phaser.Scene, text: string, x: number, y: number, size = 24): Phaser.GameObjects.Text {
    return scene.add.text(x, y, text, {
        fontFamily: 'Nunito, Trebuchet MS, sans-serif',
        fontSize: size,
        fontStyle: '700',
        color: '#fff8ee',
        stroke: '#352438',
        strokeThickness: 3,
        align: 'center',
        wordWrap: { width: 900 },
        lineSpacing: 7,
    }).setOrigin(0.5);
}

export { PALETTE };
