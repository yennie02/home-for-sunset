export type PlatformKind = 'wood' | 'couch' | 'bed' | 'tile';

export type PlatformSpec = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    kind?: PlatformKind;
    checkpoint?: boolean;
    bounce?: boolean;
    moving?: { amplitude: number; period: number };
    crumble?: { delay: number; respawn: number };
};

export type KeepsakeSpec = {
    x: number;
    y: number;
    mom: { key: string; label: string; memory: string };
    dad: { key: string; label: string; memory: string };
};

export type RoomSpec = {
    name: string;
    background: string | null;
    start: { x: number; y: number };
    exit: { x: number; y: number };
    platforms: PlatformSpec[];
    keepsake?: KeepsakeSpec;
    rooftop?: boolean;
};

const ground = (id: string, x: number, width: number): PlatformSpec => ({ id, x, y: 620, width, height: 80 });

export const ROOMS: RoomSpec[] = [
    {
        name: 'Living Room',
        background: 'living',
        start: { x: 110, y: 535 },
        exit: { x: 1210, y: 548 },
        platforms: [
            ground('floor-left', 300, 600), ground('floor-right', 1090, 380),
            { id: 'low-bookcase', x: 350, y: 520, width: 210, height: 24 },
            { id: 'window-ledge', x: 650, y: 420, width: 190, height: 20 },
            { id: 'checkpoint-shelf', x: 650, y: 520, width: 240, height: 20, checkpoint: true },
            { id: 'plush-couch', x: 970, y: 480, width: 240, height: 30, kind: 'couch', bounce: true },
        ],
    },
    {
        name: 'Family Study',
        background: 'loft',
        start: { x: 110, y: 535 },
        exit: { x: 1210, y: 548 },
        platforms: [
            ground('study-floor', 640, 1280),
            { id: 'desk-left', x: 300, y: 530, width: 220, height: 24 },
            { id: 'bookshelf', x: 540, y: 450, width: 170, height: 22, checkpoint: true },
            { id: 'floating-shelf', x: 780, y: 385, width: 150, height: 20, moving: { amplitude: 130, period: 4 } },
            { id: 'study-couch', x: 1050, y: 500, width: 220, height: 28, kind: 'couch', bounce: true },
        ],
        keepsake: {
            x: 705, y: 345,
            mom: { key: 'mom-shrimp-crackers', label: 'Favorite Shrimp Crackers', memory: 'We shared these after school, crumbs and all.' },
            dad: { key: 'dad-open-gaming', label: 'Open Gaming Laptop', memory: 'We played until the sky turned orange.' },
        },
    },
    {
        name: 'Stairwell Landing',
        background: 'hallway',
        start: { x: 110, y: 535 },
        exit: { x: 1190, y: 215 },
        platforms: [
            ground('stair-floor', 180, 360),
            { id: 'landing-one', x: 390, y: 520, width: 180, height: 22, checkpoint: true },
            { id: 'landing-two', x: 630, y: 430, width: 180, height: 22 },
            { id: 'hall-window-ledge', x: 870, y: 340, width: 180, height: 22, moving: { amplitude: 70, period: 3.5 } },
            { id: 'upper-landing', x: 1110, y: 250, width: 190, height: 22 },
        ],
        keepsake: {
            x: 900, y: 265,
            mom: { key: 'mom-van-cleef', label: 'Van Cleef Clover', memory: 'You said it would bring me luck.' },
            dad: { key: 'dad-hifiman', label: 'HiFiMan Susvara Headphones', memory: 'Our favorite songs sound better together.' },
        },
    },
    {
        name: 'Bedroom',
        background: 'bedroom',
        start: { x: 110, y: 535 },
        exit: { x: 1210, y: 548 },
        platforms: [
            ground('bedroom-floor', 640, 1280),
            { id: 'white-desk', x: 300, y: 525, width: 190, height: 22 },
            { id: 'dresser', x: 550, y: 470, width: 170, height: 24, checkpoint: true },
            { id: 'bookshelf', x: 760, y: 390, width: 160, height: 22 },
            { id: 'bed', x: 1030, y: 490, width: 260, height: 32, kind: 'bed', bounce: true },
        ],
        keepsake: {
            x: 770, y: 330,
            mom: { key: 'tabletop-korean', label: 'Korean Tabletop Grill', memory: 'We cooked together and stayed at the table late.' },
            dad: { key: 'dad-stacked-retro', label: 'Stacked Retro Speakers', memory: 'We danced in the living room before bedtime.' },
        },
    },
    {
        name: 'Rooftop Lookout',
        background: null,
        start: { x: 110, y: 535 },
        exit: { x: 1130, y: 548 },
        rooftop: true,
        platforms: [
            ground('roof-floor-left', 380, 760), ground('roof-floor-right', 1110, 340),
            { id: 'roof-checkpoint', x: 320, y: 520, width: 150, height: 20, checkpoint: true },
            { id: 'roof-tile-one', x: 560, y: 520, width: 170, height: 22, kind: 'tile', crumble: { delay: 0.7, respawn: 2.4 } },
            { id: 'roof-moving-shelf', x: 820, y: 430, width: 150, height: 22, moving: { amplitude: 110, period: 3.2 } },
            { id: 'roof-tile-two', x: 1080, y: 520, width: 170, height: 22, kind: 'tile', crumble: { delay: 0.7, respawn: 2.4 } },
        ],
        keepsake: {
            x: 1000, y: 380,
            mom: { key: 'tv', label: 'TV', memory: 'We watched our favorite shows until sunset.' },
            dad: { key: 'dad-floorstanding', label: 'Vintage Floorstanding Speaker', memory: 'This song played the night I met your mom.' },
        },
    },
];
