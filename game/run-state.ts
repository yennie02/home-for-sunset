export type GameRun = {
    room: number;
    falls: number;
    elapsed: number;
    keepsakes: string[];
    completed: boolean;
    lastMemory: string;
    checkpointRoom: number;
    invincible: boolean;
    doubleJump: boolean;
    slowMotion: boolean;
    forceFall: boolean;
    forceWin: boolean;
    forceCheckpoint: boolean;
};

export const run: GameRun = {
    room: 0,
    falls: 0,
    elapsed: 0,
    keepsakes: [],
    completed: false,
    lastMemory: '',
    checkpointRoom: -1,
    invincible: false,
    doubleJump: false,
    slowMotion: false,
    forceFall: false,
    forceWin: false,
    forceCheckpoint: false,
};

export function beginRun(): void
{
    run.room = 0;
    run.falls = 0;
    run.elapsed = 0;
    run.keepsakes = [];
    run.completed = false;
    run.lastMemory = '';
    run.checkpointRoom = -1;
    run.invincible = false;
    run.doubleJump = false;
    run.slowMotion = false;
    run.forceFall = false;
    run.forceWin = false;
    run.forceCheckpoint = false;
}
