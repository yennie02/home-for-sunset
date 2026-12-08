import Phaser from 'phaser';

export function drawRooftopBackdrop(scene: Phaser.Scene): void {
    scene.cameras.main.setBackgroundColor('#55416f');
    const sky = scene.add.graphics().setDepth(-100);
    sky.fillGradientStyle(0x55416f, 0x55416f, 0xe89968, 0xf6d58e, 1);
    sky.fillRect(0, 0, 1280, 620);
    sky.fillStyle(0xffd88d, 1);
    sky.fillCircle(1015, 250, 92);
    const buildings = [
        [30, 470, 120, 110], [190, 470, 160, 170], [410, 470, 110, 125],
        [580, 470, 150, 195], [820, 470, 130, 140], [1080, 470, 160, 185], [1190, 470, 90, 110],
    ];
    for (const [x, bottom, width, height] of buildings) {
        sky.fillStyle(0x795b77, 1);
        sky.fillRect(x, bottom - height, width, height);
        sky.fillStyle(0xf0bf82, 0.9);
        for (let wx = x + 17; wx < x + width - 10; wx += 32) {
            for (let wy = bottom - height + 18; wy < bottom - 10; wy += 34) sky.fillRect(wx, wy, 9, 12);
        }
    }
    sky.fillStyle(0x473b51, 1);
    sky.fillRect(0, 555, 1280, 165);
    sky.fillStyle(0x9b6b5b, 1);
    sky.fillRect(0, 555, 1280, 15);
    sky.fillStyle(0xc08b68, 1);
    sky.fillRect(0, 580, 1280, 10);
    for (let x = 0; x < 1280; x += 140) {
        sky.fillStyle(0x634958, 1);
        sky.fillRect(x, 590, 6, 130);
    }
}

export function drawFamilyGoal(scene: Phaser.Scene, x: number, floorY: number): void {
    const blanket = scene.add.graphics();
    blanket.fillStyle(0x583d57, 1);
    blanket.fillRoundedRect(x - 100, floorY - 5, 200, 56, 8);
    blanket.fillStyle(0xe9b9a2, 1);
    blanket.fillRoundedRect(x - 94, floorY - 10, 188, 46, 7);
    blanket.fillStyle(0xc87f83, 1);
    for (const offset of [-68, -28, 12, 52, 74]) blanket.fillRect(x + offset, floorY + 2, 11, 11);
    blanket.fillStyle(0xf6d58e, 1);
    blanket.fillRect(x - 84, floorY + 25, 168, 3);

    const kid = scene.add.graphics();
    kid.fillStyle(0x35253b, 1);
    kid.fillRect(x - 24, floorY - 92, 28, 10);
    kid.fillRect(x - 28, floorY - 84, 35, 7);
    kid.fillStyle(0xf2c39a, 1);
    kid.fillRect(x - 20, floorY - 79, 24, 24);
    kid.fillStyle(0x29243b, 1);
    kid.fillRect(x - 14, floorY - 69, 3, 3);
    kid.fillRect(x - 2, floorY - 69, 3, 3);
    kid.fillStyle(0xd66c62, 1);
    kid.fillRect(x - 23, floorY - 55, 30, 34);
    kid.fillStyle(0xe7bd77, 1);
    kid.fillRect(x - 21, floorY - 23, 10, 10);
    kid.fillRect(x + 1, floorY - 23, 10, 10);

    const dog = scene.add.graphics();
    dog.fillStyle(0xfff8ee, 1);
    dog.fillRoundedRect(x + 24, floorY - 36, 44, 24, 8);
    dog.fillRoundedRect(x + 20, floorY - 40, 18, 19, 7);
    dog.fillStyle(0x604954, 1);
    dog.fillRect(x + 29, floorY - 34, 3, 3);
    dog.fillStyle(0xcaa77c, 1);
    dog.fillRect(x + 31, floorY - 14, 6, 5);
    dog.fillRect(x + 57, floorY - 14, 6, 5);
    dog.fillStyle(0xfff8ee, 1);
    dog.fillRect(x + 66, floorY - 31, 8, 6);
    dog.setDepth(2);
}
