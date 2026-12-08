import { game } from './engine.js';

let themeStarted = false;

export function initializeAudio(): void
{
    game.sound.defineAll({
        'home-theme': [
            { type: 'triangle', tempo: 104, notes: 'C4 E4 G4 C5 - G4 E4 D4 - C4 E4 G4 A4 - G4 E4 D4', volume: 0.2 },
            { type: 'sine', tempo: 104, notes: 'C3 - - G3 - - A3 - F3 - - G3 - - C3 -', volume: 0.1 },
        ],
        jump: { type: 'square', freq: 330, freqEnd: 540, duration: 0.12, volume: 0.24 },
        bounce: { type: 'triangle', freq: 260, freqEnd: 760, duration: 0.22, volume: 0.3 },
        pickup: { type: 'triangle', notes: [660, 880, 1320], duration: 0.24, volume: 0.28 },
        fall: { type: 'sine', freq: 440, freqEnd: 180, duration: 0.22, volume: 0.2 },
        door: { type: 'triangle', notes: [523, 659, 784], duration: 0.3, volume: 0.26 },
        rattle: { type: 'noise', duration: 0.16, filter: { type: 'lowpass', freq: 900, freqEnd: 220 }, volume: 0.12 },
    });
    if (game.save.read('muted', false)) game.commands.mute();
}

export function startTheme(): void
{
    if (themeStarted) return;
    game.sound.loop('home-theme');
    themeStarted = true;
}

export function saveMutePreference(): void
{
    game.save.write('muted', game.sound.muted);
}
