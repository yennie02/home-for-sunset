import Phaser from 'phaser';
import { run } from './state';

let context: AudioContext | undefined;
const NOTES = [261.63, 329.63, 392, 523.25, 392, 329.63, 293.66, 349.23];

function oscillator(frequency: number, duration: number, wave: OscillatorType, volume: number): void {
    if (run.muted || typeof window === 'undefined') return;
    try {
        context ??= new AudioContext();
        if (context.state === 'suspended') void context.resume();
        const now = context.currentTime;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = wave;
        oscillator.frequency.setValueAtTime(frequency, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + duration + 0.03);
    } catch {
        // Audio is optional; the game remains playable if a browser blocks it.
    }
}

export function playJump(): void { oscillator(380, 0.13, 'square', 0.045); }
export function playBounce(): void { oscillator(540, 0.2, 'triangle', 0.065); }
export function playPickup(): void {
    oscillator(660, 0.16, 'triangle', 0.055);
    oscillator(990, 0.22, 'sine', 0.04);
}
export function playFall(): void { oscillator(220, 0.2, 'sine', 0.045); }

export function startTheme(scene: Phaser.Scene): void {
    let index = 0;
    scene.time.addEvent({
        delay: 520,
        loop: true,
        callback: () => {
            oscillator(NOTES[index % NOTES.length], 0.32, 'triangle', 0.012);
            index++;
        },
    });
}
