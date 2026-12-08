import type { PlatformConfig } from '@phaser-ae/platformer-2d';

export type RoomDefinition = {
    name: string;
    background: string;
    config: PlatformConfig;
    keepsake?: {
        x: number;
        y: number;
        mom: { key: string; name: string; memory: string };
        dad: { key: string; name: string; memory: string };
    };
    rooftop?: boolean;
};

const MOVEMENT: PlatformConfig['abilities'] = {
    wallJump: false,
    ladders: false,
    dropThrough: false,
    variableJump: true,
    coyoteFrames: 7,
    bufferFrames: 7,
    airJumps: 1,
};

function room(
    surfaces: PlatformConfig['surfaces'],
    start: PlatformConfig['start'],
    goal: PlatformConfig['goal'],
    coins: PlatformConfig['coins'] = [],
): PlatformConfig
{
    return {
        surfaces: [
            { id: 'boundary-left', x: 0, y: 360, w: 60, h: 720 },
            { id: 'boundary-right', x: 1240, y: 360, w: 80, h: 720 },
            ...surfaces,
        ],
        ladders: [],
        coins,
        start,
        goal,
        deathY: 780,
        abilities: { ...MOVEMENT },
        gravity: 1000,
        speed: 280,
        jumpSpeed: 450,
    };
}

export const ROOMS: RoomDefinition[] = [
    {
        name: 'Living Room',
        background: 'background-room-1-the-living-room',
        config: room([
            { id: 'floor-left', x: 300, y: 620, w: 600, h: 80 },
            { id: 'floor-right', x: 1090, y: 620, w: 380, h: 80 },
            { id: 'tv-bookcase', x: 350, y: 520, w: 210, h: 24, oneWay: 'up' },
            { id: 'window-ledge', x: 650, y: 420, w: 190, h: 20, oneWay: 'up' },
            { id: 'checkpoint-shelf', x: 650, y: 520, w: 240, h: 20, oneWay: 'up', checkpoint: true },
            { id: 'plush-couch', x: 970, y: 480, w: 240, h: 28, oneWay: 'up', spring: { y: -560, boost: 80 } },
        ], { x: 110, y: 550 }, { x: 1210, y: 567 }),
    },
    {
        name: 'Family Study',
        background: 'background-room-4-the-loft',
        config: room([
            { id: 'floor', x: 640, y: 620, w: 1280, h: 80 },
            { id: 'desk-left', x: 300, y: 530, w: 220, h: 24, oneWay: 'up' },
            { id: 'bookshelf', x: 540, y: 450, w: 170, h: 22, oneWay: 'up', checkpoint: true },
            { id: 'floating-shelf', x: 780, y: 385, w: 150, h: 20, oneWay: 'up', motion: { x: 130, y: 0, period: 240 } },
            { id: 'study-couch', x: 1050, y: 500, w: 220, h: 26, oneWay: 'up', spring: { y: -560, boost: 80 } },
        ], { x: 110, y: 550 }, { x: 1210, y: 567 }, [{ x: 705, y: 345 }]),
        keepsake: {
            x: 705, y: 345,
            mom: { key: 'favorite-shrimp-crackers', name: 'Favorite Shrimp Crackers', memory: 'We shared these after school, crumbs and all.' },
            dad: { key: 'video-game-cartridge', name: 'Video Game Cartridge', memory: 'We played until the sky turned orange.' },
        },
    },
    {
        name: 'Stairwell Landing',
        background: 'background-room-2-the-hallway',
        config: room([
            { id: 'stair-floor', x: 180, y: 620, w: 360, h: 80 },
            { id: 'landing-one', x: 390, y: 520, w: 180, h: 22, oneWay: 'up', checkpoint: true },
            { id: 'landing-two', x: 630, y: 430, w: 180, h: 22, oneWay: 'up' },
            { id: 'hall-window-ledge', x: 870, y: 340, w: 180, h: 22, oneWay: 'up', motion: { x: 70, y: 0, period: 210 } },
            { id: 'upper-landing', x: 1110, y: 250, w: 190, h: 22, oneWay: 'up' },
        ], { x: 110, y: 550 }, { x: 1190, y: 227 }, [{ x: 900, y: 265 }]),
        keepsake: {
            x: 900, y: 265,
            mom: { key: 'van-cleef-clover', name: 'Van Cleef Clover', memory: 'You said it would bring me luck.' },
            dad: { key: 'hifiman-headphones', name: 'HiFiMan Headphones', memory: 'Our favorite songs sound better together.' },
        },
    },
    {
        name: 'Bedroom',
        background: 'background-room-3-the-study',
        config: room([
            { id: 'bedroom-floor', x: 640, y: 620, w: 1280, h: 80 },
            { id: 'white-desk', x: 300, y: 525, w: 190, h: 22, oneWay: 'up' },
            { id: 'dresser', x: 550, y: 470, w: 170, h: 24, oneWay: 'up', checkpoint: true },
            { id: 'bookshelf', x: 760, y: 390, w: 160, h: 22, oneWay: 'up' },
            { id: 'bed', x: 1030, y: 490, w: 260, h: 28, oneWay: 'up', spring: { y: -590, boost: 90 } },
        ], { x: 110, y: 550 }, { x: 1210, y: 567 }, [{ x: 770, y: 330 }]),
        keepsake: {
            x: 770, y: 330,
            mom: { key: 'maxmara-jacket', name: 'MaxMara Jacket', memory: 'I wore it the night we brought you home.' },
            dad: { key: 'speakers', name: 'Speakers', memory: 'We danced in the living room before bedtime.' },
        },
    },
    {
        name: 'Rooftop Lookout',
        background: 'background-rooftop',
        rooftop: true,
        config: room([
            { id: 'roof-floor-left', x: 380, y: 620, w: 760, h: 80 },
            { id: 'roof-floor-right', x: 1110, y: 620, w: 340, h: 80 },
            { id: 'roof-checkpoint', x: 320, y: 520, w: 150, h: 20, oneWay: 'up', checkpoint: true },
            { id: 'roof-tile-one', x: 560, y: 520, w: 170, h: 20, oneWay: 'up', crumble: { delay: 42, respawn: 210 } },
            { id: 'roof-moving-shelf', x: 820, y: 430, w: 150, h: 22, oneWay: 'up', motion: { x: 110, y: 0, period: 190 } },
            { id: 'roof-tile-two', x: 1080, y: 520, w: 170, h: 20, oneWay: 'up', crumble: { delay: 42, respawn: 210 } },
        ], { x: 110, y: 550 }, { x: 1130, y: 567 }, [{ x: 1000, y: 380 }]),
        keepsake: {
            x: 1000, y: 380,
            mom: { key: 'bigbang-lightstick', name: 'BIGBANG Lightstick', memory: 'We sang every chorus on the drive home.' },
            dad: { key: 'vinyl-record', name: 'Vinyl Record', memory: 'This song played the night I met your mom.' },
        },
    },
];
