export type Parent = 'mom' | 'dad';

export type RunState = {
    parent: Parent;
    roomIndex: number;
    falls: number;
    elapsed: number;
    keepsakes: string[];
    checkpoint: { x: number; y: number } | null;
    muted: boolean;
};

export const run: RunState = {
    parent: 'mom',
    roomIndex: 0,
    falls: 0,
    elapsed: 0,
    keepsakes: [],
    checkpoint: null,
    muted: localStorage.getItem('home-for-sunset-muted') === 'true',
};

export function startNewRun(parent: Parent): void {
    run.parent = parent;
    run.roomIndex = 0;
    run.falls = 0;
    run.elapsed = 0;
    run.keepsakes = [];
    run.checkpoint = null;
}
