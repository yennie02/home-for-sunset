import Phaser from 'phaser';
import { ROOMS, type PlatformSpec, type RoomSpec } from '../rooms';
import { run } from '../state';
import { drawFamilyGoal, drawRooftopBackdrop } from '../scenery';
import { addButton, PALETTE } from '../ui';
import { playBounce, playFall, playJump, playPickup, startTheme } from '../sound';

type StaticBody = Phaser.Physics.Arcade.StaticBody;
type RuntimePlatform = {
    spec: PlatformSpec;
    base: Phaser.GameObjects.Rectangle;
    trim: Phaser.GameObjects.Rectangle;
    originX: number;
    phase: number;
    crumbleClock: number;
    respawnClock: number;
    disabled: boolean;
};

const WALK_SPEED = 285;
const JUMP_SPEED = 470;
const DOUBLE_JUMP_SPEED = 430;
const COYOTE_SECONDS = 0.12;
const BUFFER_SECONDS = 0.13;
const PLAYER_SCALE = 0.4;
const SCREEN_W = 1280;
const SCREEN_H = 720;
const FALL_Y = 790;

export class PlayScene extends Phaser.Scene {
    private room!: RoomSpec;
    private player!: Phaser.Physics.Arcade.Sprite;
    private cursorKeys!: Phaser.Types.Input.Keyboard.CursorKeys;
    private keyA!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;
    private jumpKey!: Phaser.Input.Keyboard.Key;
    private escKey!: Phaser.Input.Keyboard.Key;
    private pauseKey!: Phaser.Input.Keyboard.Key;
    private platforms: RuntimePlatform[] = [];
    private lastGrounded = 0;
    private jumpBuffer = 0;
    private airJumps = 1;
    private padJumpWasDown = false;
    private padPauseWasDown = false;
    private pendingKeepsake = false;
    private keepSprite?: Phaser.GameObjects.Image;
    private keepLabel?: Phaser.GameObjects.Text;
    private memoryPanel?: Phaser.GameObjects.Rectangle;
    private memoryText?: Phaser.GameObjects.Text;
    private memoryClock = 0;
    private fallsLabel!: Phaser.GameObjects.Text;
    private keepsakesLabel!: Phaser.GameObjects.Text;
    private roomLabel!: Phaser.GameObjects.Text;
    private statusLabel!: Phaser.GameObjects.Text;
    private muteButton!: Phaser.GameObjects.Rectangle;
    private checkpointLabel!: Phaser.GameObjects.Text;
    private exited = false;

    constructor() { super('play'); }

    create(): void {
        this.room = ROOMS[run.roomIndex] ?? ROOMS[0];
        this.platforms = [];
        this.pendingKeepsake = false;
        this.exited = false;
        if (this.room.background) {
            this.add.image(640, 360, `background-${this.room.background}`).setDisplaySize(SCREEN_W, SCREEN_H).setDepth(-100);
        } else {
            drawRooftopBackdrop(this);
        }
        if (this.room.rooftop) {
            drawFamilyGoal(this, 1120, 575);
        }
        this.drawFloorGaps();
        this.createPlayer();
        this.createHud();
        this.drawPlatforms();
        this.drawExit();
        this.drawCheckpointMarkers();
        this.drawKeepsake();
        this.addCollisionRules();
        this.setupControls();
        this.cameras.main.fadeIn(250, 28, 20, 33);
        startTheme(this);
    }

    update(_time: number, deltaMs: number): void {
        if (!this.player?.active) return;
        const dt = Math.min(deltaMs / 1000, 0.04);
        const body = this.player.body as Phaser.Physics.Arcade.Body;
        const pad = this.input.gamepad?.pad1;
        let move = (this.cursorKeys.right.isDown || this.keyD.isDown ? 1 : 0)
            - (this.cursorKeys.left.isDown || this.keyA.isDown ? 1 : 0);
        if (pad?.connected) {
            const axis = pad.axes[0]?.getValue() ?? 0;
            if (Math.abs(axis) > 0.18) move = axis;
        }
        body.setVelocityX(move * WALK_SPEED);
        if (move !== 0) this.player.setFlipX(move < 0);

        this.updateMovingPlatforms(dt);
        const grounded = body.blocked.down || body.touching.down;
        const now = this.time.now / 1000;
        if (grounded) {
            this.lastGrounded = now;
            this.airJumps = 1;
        }
        const padJump = !!pad?.buttons[0]?.pressed;
        const padJumpPressed = padJump && !this.padJumpWasDown;
        this.padJumpWasDown = padJump;
        const jumpPressed = Phaser.Input.Keyboard.JustDown(this.jumpKey) || padJumpPressed;
        const jumpHeld = this.jumpKey.isDown || padJump;
        if (jumpPressed) this.jumpBuffer = BUFFER_SECONDS;
        else this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);

        if (this.jumpBuffer > 0) {
            const canGroundJump = grounded || now - this.lastGrounded <= COYOTE_SECONDS;
            if (canGroundJump) {
                body.setVelocityY(-JUMP_SPEED);
                this.airJumps = 0;
                this.jumpBuffer = 0;
                playJump();
            } else if (this.airJumps > 0) {
                body.setVelocityY(-DOUBLE_JUMP_SPEED);
                this.airJumps--;
                this.jumpBuffer = 0;
                playJump();
            }
        }
        if (!jumpHeld && body.velocity.y < -150) body.setVelocityY(body.velocity.y * 0.58);
        this.player.anims.play(`walk-${run.parent}`, true);
        if (grounded && move === 0) {
            this.player.anims.stop();
            this.player.setTexture(`${run.parent}-walk-0`);
        }
        this.updateCrumblingPlatforms(dt);
        this.updatePickupCommit(dt, grounded);
        this.updateHud(dt);
        if (this.isPausePressed(pad)) this.openPause();
        if (this.player.y > FALL_Y) this.fallToCheckpoint();
    }

    private drawFloorGaps(): void {
        if (this.room.name === 'Living Room') this.drawGap(750, 300);
        if (this.room.rooftop) this.drawGap(850, 180);
    }

    private drawGap(x: number, width: number): void {
        this.add.rectangle(x, 614, width, 54, 0x17131c).setDepth(-1);
        this.add.rectangle(x, 587, width, 8, 0x6a4836).setDepth(-1);
        this.add.rectangle(x, 640, width, 8, 0x6a4836).setDepth(-1);
        for (let px = x - width / 2 + 14; px < x + width / 2 - 8; px += 42) {
            this.add.rectangle(px, 614, 7, 42, 0x8c5c3a).setDepth(-1);
        }
    }

    private drawPlatforms(): void {
        for (let index = 0; index < this.room.platforms.length; index++) {
            const spec = this.room.platforms[index];
            const color = spec.kind === 'couch' ? 0xb76140 : spec.kind === 'bed' ? 0xb88b77 : spec.kind === 'tile' ? 0x83727b : 0x9b663b;
            const base = this.add.rectangle(spec.x, spec.y, spec.width, spec.height, color).setStrokeStyle(3, 0x533622).setDepth(2);
            const trim = this.add.rectangle(spec.x, spec.y - spec.height / 2 + 3, spec.width - 4, 6, spec.kind === 'tile' ? 0xc4a18c : 0xe6bf78).setDepth(3);
            this.physics.add.existing(base, true);
            const body = base.body as StaticBody;
            body.setSize(spec.width, spec.height);
            body.updateFromGameObject();
            const runtime: RuntimePlatform = {
                spec, base, trim, originX: spec.x,
                phase: index * 0.9,
                crumbleClock: 0,
                respawnClock: 0,
                disabled: false,
            };
            this.platforms.push(runtime);
            this.physics.add.collider(this.player, base, () => this.onPlatformContact(runtime), () => this.canLandOnPlatform(runtime));
        }
    }

    private createPlayer(): void {
        const point = run.checkpoint ?? this.room.start;
        this.player = this.physics.add.sprite(point.x, point.y, `${run.parent}-walk-0`);
        this.player.setScale(PLAYER_SCALE).setDepth(8).setCollideWorldBounds(false);
        const body = this.player.body as Phaser.Physics.Arcade.Body;
        body.setSize(62, 222).setOffset(23, 20);
        body.setMaxVelocity(500, 1400);
    }

    private addCollisionRules(): void {
        const wallLeft = this.add.rectangle(-22, 350, 44, 900, 0x000000, 0);
        const wallRight = this.add.rectangle(1302, 350, 44, 900, 0x000000, 0);
        this.physics.add.existing(wallLeft, true);
        this.physics.add.existing(wallRight, true);
        this.physics.add.collider(this.player, wallLeft);
        this.physics.add.collider(this.player, wallRight);

        if (!this.room.rooftop) {
            const doorX = this.room.exit.x;
            const doorY = this.room.exit.y - 22;
            const doorZone = this.add.rectangle(doorX, doorY, 62, 114, 0xffffff, 0);
            this.physics.add.existing(doorZone, false);
            const doorBody = doorZone.body as Phaser.Physics.Arcade.Body;
            doorBody.setAllowGravity(false).setImmovable(true);
            this.physics.add.overlap(this.player, doorZone, () => this.completeRoom());
        } else {
            const goalZone = this.add.rectangle(1120, 532, 140, 110, 0xffffff, 0);
            this.physics.add.existing(goalZone, false);
            const goalBody = goalZone.body as Phaser.Physics.Arcade.Body;
            goalBody.setAllowGravity(false).setImmovable(true);
            this.physics.add.overlap(this.player, goalZone, () => this.completeRoom());
        }

        for (const platform of this.platforms.filter(item => item.spec.checkpoint)) {
            const marker = this.add.circle(platform.spec.x, platform.spec.y - platform.spec.height / 2 - 30, 13, 0x8c6a45).setStrokeStyle(3, 0x533622).setDepth(4);
            const flame = this.add.circle(marker.x, marker.y - 7, 8, 0xffd777).setDepth(5).setAlpha(run.checkpoint ? 0.95 : 0.45);
            const sensor = this.add.rectangle(platform.spec.x, marker.y, 48, 62, 0xffffff, 0);
            this.physics.add.existing(sensor, false);
            const sensorBody = sensor.body as Phaser.Physics.Arcade.Body;
            sensorBody.setAllowGravity(false).setImmovable(true);
            this.physics.add.overlap(this.player, sensor, () => {
                if (!run.checkpoint || run.checkpoint.x !== platform.spec.x) {
                    run.checkpoint = { x: platform.spec.x, y: platform.spec.y - platform.spec.height / 2 - 44 };
                    flame.setAlpha(1).setFillStyle(0xffe6a3);
                    this.checkpointLabel.setText('Checkpoint: lit');
                }
            });
        }
    }

    private canLandOnPlatform(platform: RuntimePlatform): boolean {
        if (platform.disabled) return false;
        const body = this.player.body as Phaser.Physics.Arcade.Body;
        const staticBody = platform.base.body as StaticBody;
        return body.velocity.y >= 0 && body.prev.y + body.height <= staticBody.top + 14;
    }

    private onPlatformContact(platform: RuntimePlatform): void {
        const body = this.player.body as Phaser.Physics.Arcade.Body;
        if (!body.blocked.down && !body.touching.down) return;
        if (platform.spec.bounce && body.velocity.y === 0) {
            body.setVelocityY(-620);
            this.airJumps = 1;
            platform.base.setScale(1, 0.92);
            this.tweens.add({ targets: platform.base, scaleY: 1, duration: 180, ease: 'Back.Out' });
            playBounce();
        }
    }

    private updateMovingPlatforms(dt: number): void {
        const body = this.player.body as Phaser.Physics.Arcade.Body;
        for (const platform of this.platforms) {
            const motion = platform.spec.moving;
            if (!motion || platform.disabled) continue;
            const oldX = platform.base.x;
            const elapsed = this.time.now / 1000;
            const newX = platform.originX + Math.sin(elapsed * (Math.PI * 2 / motion.period) + platform.phase) * motion.amplitude;
            const dx = newX - oldX;
            const wasRiding = Math.abs(body.bottom - (platform.base.body as StaticBody).top) < 10
                && body.right > oldX - platform.spec.width / 2
                && body.left < oldX + platform.spec.width / 2
                && (body.blocked.down || body.touching.down);
            platform.base.x = newX;
            platform.trim.x = newX;
            const staticBody = platform.base.body as StaticBody;
            staticBody.updateFromGameObject();
            if (wasRiding) this.player.x += dx;
        }
        void dt;
    }

    private updateCrumblingPlatforms(dt: number): void {
        for (const platform of this.platforms) {
            const crumble = platform.spec.crumble;
            if (!crumble) continue;
            const body = this.player.body as Phaser.Physics.Arcade.Body;
            const touchingTop = !platform.disabled
                && Math.abs(body.bottom - (platform.base.body as StaticBody).top) < 10
                && body.right > platform.base.x - platform.spec.width / 2
                && body.left < platform.base.x + platform.spec.width / 2
                && (body.blocked.down || body.touching.down);
            if (touchingTop) {
                platform.crumbleClock += dt;
                platform.base.setFillStyle(platform.crumbleClock > crumble.delay * 0.45 ? 0xc96a62 : 0x83727b);
                platform.base.x = platform.originX + Math.sin(this.time.now / 24) * (platform.crumbleClock > 0.25 ? 4 : 1);
                platform.trim.x = platform.base.x;
                if (platform.crumbleClock >= crumble.delay) {
                    platform.disabled = true;
                    platform.base.setVisible(false);
                    platform.trim.setVisible(false);
                    (platform.base.body as StaticBody).enable = false;
                    platform.respawnClock = crumble.respawn;
                }
            } else if (!platform.disabled) {
                platform.crumbleClock = 0;
                platform.base.setFillStyle(0x83727b).setX(platform.originX);
                platform.trim.setX(platform.originX);
                (platform.base.body as StaticBody).updateFromGameObject();
            }
            if (platform.disabled) {
                platform.respawnClock -= dt;
                if (platform.respawnClock <= 0) {
                    platform.disabled = false;
                    platform.crumbleClock = 0;
                    platform.base.setVisible(true).setX(platform.originX).setFillStyle(0x83727b);
                    platform.trim.setVisible(true).setX(platform.originX);
                    const staticBody = platform.base.body as StaticBody;
                    staticBody.enable = true;
                    staticBody.updateFromGameObject();
                }
            }
        }
    }

    private drawCheckpointMarkers(): void {
        this.checkpointLabel = this.add.text(24, 97, run.checkpoint ? 'Checkpoint: lit' : 'Checkpoint: start', this.hudStyle(17)).setDepth(30);
    }

    private drawExit(): void {
        if (this.room.rooftop) return;
        this.drawDoor(this.room.exit.x, this.room.exit.y - 22);
    }

    private drawDoor(x: number, y: number): void {
        this.add.rectangle(x, y, 64, 118, 0x4c3028).setStrokeStyle(3, 0xf3d09a).setDepth(4);
        this.add.rectangle(x, y + 2, 48, 106, 0xa86e4c).setDepth(4);
        this.add.rectangle(x, y - 28, 34, 35, 0xffedb5).setDepth(5);
        this.add.rectangle(x, y + 28, 34, 45, 0x68432f).setDepth(5);
        this.add.circle(x + 16, y + 30, 3, 0xe2b974).setDepth(6);
    }

    private drawKeepsake(): void {
        const spec = this.room.keepsake;
        if (!spec) return;
        const reward = spec[run.parent];
        if (run.keepsakes.includes(reward.key)) return;
        this.keepSprite = this.add.image(spec.x, spec.y, reward.key).setDepth(10);
        const source = this.keepSprite.texture.getSourceImage() as HTMLImageElement;
        const maxSide = 64;
        const scale = Math.min(maxSide / source.width, maxSide / source.height);
        this.keepSprite.setScale(scale);
        this.tweens.add({ targets: this.keepSprite, y: spec.y - 8, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
        this.keepLabel = this.add.text(spec.x, spec.y + 38, reward.label, this.hudStyle(15)).setOrigin(0.5).setDepth(10);
        this.physics.add.existing(this.keepSprite, false);
        const body = this.keepSprite.body as Phaser.Physics.Arcade.Body;
        body.setAllowGravity(false).setImmovable(true);
        this.physics.add.overlap(this.player, this.keepSprite, () => {
            if (!this.keepSprite?.visible || this.pendingKeepsake) return;
            this.pendingKeepsake = true;
            this.keepSprite.setVisible(false);
            this.keepLabel?.setVisible(false);
            this.showMemory(reward.memory);
            playPickup();
        });
    }

    private showMemory(memory: string): void {
        this.memoryPanel?.destroy();
        this.memoryText?.destroy();
        this.memoryPanel = this.add.rectangle(640, 150, 600, 92, 0xfff2d6, 0.95).setStrokeStyle(4, 0x52394b).setDepth(40);
        this.memoryText = this.add.text(640, 150, memory, {
            fontFamily: 'Nunito, sans-serif', fontSize: 20, fontStyle: '800', color: '#49334a',
            align: 'center', wordWrap: { width: 540 },
        }).setOrigin(0.5).setDepth(41);
        this.memoryClock = 4;
    }

    private updatePickupCommit(dt: number, grounded: boolean): void {
        if (this.memoryClock > 0) {
            this.memoryClock = Math.max(0, this.memoryClock - dt);
            if (this.memoryClock === 0 && !this.pendingKeepsake) {
                this.memoryPanel?.destroy();
                this.memoryText?.destroy();
            }
        }
        if (!this.pendingKeepsake || !grounded || !this.room.keepsake) return;
        const reward = this.room.keepsake[run.parent];
        if (!run.keepsakes.includes(reward.key)) run.keepsakes.push(reward.key);
        this.pendingKeepsake = false;
        this.memoryClock = 3;
        this.keepsakesLabel.setText(`Keepsakes  ${run.keepsakes.length}/4`);
    }

    private createHud(): void {
        this.add.rectangle(640, 47, 1240, 82, 0x211827, 0.72).setDepth(25).setStrokeStyle(2, 0xf4d39a, 0.35);
        this.roomLabel = this.add.text(24, 18, `${run.roomIndex + 1}/5  ${this.room.name}`, this.hudStyle(22)).setDepth(30);
        this.add.text(24, 51, `${run.parent === 'mom' ? 'Mom' : 'Dad'}  ·  Move A/D or arrows  ·  Hold Space for height  ·  Jump again in air`, this.hudStyle(15)).setDepth(30);
        this.fallsLabel = this.add.text(24, 76, `Falls  ${run.falls}`, this.hudStyle(17)).setDepth(30);
        this.keepsakesLabel = this.add.text(900, 76, `Keepsakes  ${run.keepsakes.length}/4`, this.hudStyle(18)).setDepth(30);
        this.statusLabel = this.add.text(640, 675, '', this.hudStyle(18)).setOrigin(0.5).setDepth(30);
        this.muteButton = addButton(this, 1138, 46, 76, 52, run.muted ? 'Muted' : 'Sound', () => {
            run.muted = !run.muted;
            localStorage.setItem('home-for-sunset-muted', String(run.muted));
            this.muteButton.setFillStyle(run.muted ? PALETTE.rose : PALETTE.gold);
            (this.muteButton.getData('caption') as Phaser.GameObjects.Text).setText(run.muted ? 'Muted' : 'Sound');
        }, run.muted ? PALETTE.rose : PALETTE.gold);
        addButton(this, 1222, 46, 76, 52, 'Pause', () => this.openPause(), PALETTE.plum);
        this.statusLabel.setText('');
    }

    private hudStyle(size: number): Phaser.Types.GameObjects.Text.TextStyle {
        return { fontFamily: 'Nunito, Trebuchet MS, sans-serif', fontSize: size, fontStyle: '800', color: '#fff8ee', stroke: '#241a20', strokeThickness: 3 };
    }

    private setupControls(): void {
        this.cursorKeys = this.input.keyboard!.createCursorKeys();
        this.keyA = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.jumpKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.escKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
        this.pauseKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.P);
    }

    private isPausePressed(pad?: Phaser.Input.Gamepad.Gamepad | null): boolean {
        const padPause = !!pad?.buttons[9]?.pressed;
        const padPressed = padPause && !this.padPauseWasDown;
        this.padPauseWasDown = padPause;
        return Phaser.Input.Keyboard.JustDown(this.escKey) || Phaser.Input.Keyboard.JustDown(this.pauseKey) || padPressed;
    }

    private openPause(): void {
        this.scene.pause();
        this.scene.launch('pause');
    }

    private fallToCheckpoint(): void {
        if (this.pendingKeepsake) {
            this.pendingKeepsake = false;
            this.keepSprite?.setVisible(true);
            this.keepLabel?.setVisible(true);
            this.memoryPanel?.destroy();
            this.memoryText?.destroy();
        }
        run.falls++;
        this.fallsLabel.setText(`Falls  ${run.falls}`);
        playFall();
        const returnPoint = run.checkpoint ?? this.room.start;
        this.player.setPosition(returnPoint.x, returnPoint.y);
        this.player.setVelocity(0, 0);
        this.airJumps = 1;
        this.jumpBuffer = 0;
        this.lastGrounded = this.time.now / 1000;
        this.cameras.main.shake(100, 0.002);
        this.showMessage('A soft landing. Try another route.');
    }

    private showMessage(message: string): void {
        this.statusLabel.setText(message);
        this.time.delayedCall(2_000, () => this.statusLabel?.setText(''));
    }

    private completeRoom(): void {
        if (this.exited) return;
        this.exited = true;
        this.cameras.main.flash(180, 255, 236, 187);
        this.time.delayedCall(220, () => {
            if (this.room.rooftop) {
                this.scene.start('ending');
                return;
            }
            run.roomIndex++;
            run.checkpoint = null;
            this.scene.restart();
        });
    }

    private updateHud(dt: number): void {
        run.elapsed += dt;
        const elapsed = Math.floor(run.elapsed);
        const minutes = Math.floor(elapsed / 60);
        const seconds = String(elapsed % 60).padStart(2, '0');
        this.roomLabel.setText(`${run.roomIndex + 1}/5  ${this.room.name}   ·   ${minutes}:${seconds}`);
    }
}
