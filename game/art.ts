import { game } from './engine.js';

/**
 * Every picture the game paints, by name. main.ts calls this once, before the first scene, and a sprite shows a
 * picture with `texture: 'name'` (docs/make-a-2d-game.md, Pictures). A picture from a file needs nothing here: it
 * has the key assets.json gives it.
 *
 *   game.paint('coin', 32, 32, ctx => { ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(16, 16, 14, 0, Math.PI * 2); ctx.fill(); });
 *   game.paint('bird', 40, 30, (ctx, i) => { ... }, { frames: 4 });
 *   game.pixels('heart', ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff3355' }, 4);
 */
export function paintArt(): void
{
	game.paint('platform-wood', 128, 24, ctx => {
		ctx.fillStyle = '#533622';
		ctx.fillRect(0, 5, 128, 19);
		ctx.fillStyle = '#9b663b';
		ctx.fillRect(2, 4, 124, 17);
		ctx.fillStyle = '#e6bf78';
		ctx.fillRect(0, 0, 128, 6);
		ctx.fillStyle = '#ba8950';
		ctx.fillRect(4, 7, 120, 3);
		ctx.fillStyle = '#71472d';
		for (const x of [18, 54, 91, 116]) ctx.fillRect(x, 12, 8, 2);
	});
	game.paint('platform-roof-tile', 128, 24, ctx => {
		ctx.fillStyle = '#3e3442'; ctx.fillRect(0, 7, 128, 17);
		ctx.fillStyle = '#82727a'; ctx.fillRect(2, 2, 124, 9);
		ctx.fillStyle = '#c4a18c'; ctx.fillRect(0, 0, 128, 4);
		ctx.fillStyle = '#544751';
		for (const x of [20, 52, 84, 112]) ctx.fillRect(x, 10, 3, 12);
		ctx.fillStyle = '#c58a6c'; ctx.fillRect(7, 6, 24, 2); ctx.fillRect(67, 6, 28, 2);
	});
	game.paint('platform-couch', 160, 40, ctx => {
		ctx.fillStyle = '#533622';
		ctx.fillRect(4, 12, 152, 25);
		ctx.fillStyle = '#a95636';
		ctx.fillRect(1, 8, 158, 22);
		ctx.fillStyle = '#df9b63';
		ctx.fillRect(8, 1, 144, 16);
		ctx.fillStyle = '#f1c184';
		ctx.fillRect(12, 2, 136, 4);
		ctx.fillStyle = '#bd7048';
		ctx.fillRect(12, 20, 136, 10);
		ctx.fillStyle = '#efc68f';
		for (const x of [24, 48, 72, 96, 120, 136]) ctx.fillRect(x, 9, 3, 3);
	});
	game.paint('open-floor-gap', 300, 56, ctx => {
		ctx.fillStyle = '#21171a';
		ctx.fillRect(0, 0, 300, 56);
		ctx.fillStyle = '#563923';
		ctx.fillRect(0, 0, 300, 7);
		ctx.fillRect(0, 49, 300, 7);
		ctx.fillStyle = '#70492d';
		for (const x of [18, 60, 102, 144, 186, 228, 270]) ctx.fillRect(x, 9, 7, 42);
		ctx.fillStyle = '#0c0b10';
		ctx.fillRect(6, 9, 7, 40);
		ctx.fillRect(287, 9, 7, 40);
	});
	game.paint('checkpoint-lamp', 32, 48, (ctx, frame) => {
		ctx.fillStyle = frame ? '#ffe19a88' : '#00000000';
		ctx.beginPath();
		ctx.arc(16, 15, 15, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = '#795034';
		ctx.fillRect(12, 31, 8, 13);
		ctx.fillRect(7, 43, 18, 4);
		ctx.fillStyle = frame ? '#ffd777' : '#8c6a45';
		ctx.beginPath();
		ctx.moveTo(6, 25);
		ctx.lineTo(10, 7);
		ctx.lineTo(22, 7);
		ctx.lineTo(26, 25);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = frame ? '#fff1bb' : '#c1a06d';
		ctx.fillRect(10, 24, 12, 3);
	}, { frames: 2 });
	game.paint('exit-door', 64, 120, ctx => {
		ctx.fillStyle = '#4c3028';
		ctx.fillRect(2, 2, 60, 118);
		ctx.fillStyle = '#a86e4c';
		ctx.fillRect(8, 8, 48, 112);
		ctx.fillStyle = '#f6d58e';
		ctx.fillRect(14, 14, 36, 44);
		ctx.fillStyle = '#68432f';
		ctx.fillRect(14, 62, 36, 48);
		ctx.fillStyle = '#e2b974';
		ctx.fillRect(43, 68, 5, 5);
		ctx.fillStyle = '#fff1bb';
		ctx.fillRect(18, 18, 28, 36);
	});
	game.paint('goal-blanket', 200, 58, ctx => {
		ctx.fillStyle = '#583d57';
		ctx.fillRect(0, 7, 200, 51);
		ctx.fillStyle = '#e9b9a2';
		ctx.fillRect(5, 2, 190, 48);
		ctx.fillStyle = '#c87f83';
		for (const x of [24, 64, 104, 144, 174]) ctx.fillRect(x, 15, 12, 12);
		ctx.fillStyle = '#f6d58e';
		ctx.fillRect(12, 42, 176, 3);
	});
	game.paint('goal-kid', 48, 64, ctx => {
		ctx.fillStyle = '#35253b';
		ctx.fillRect(9, 2, 30, 18);
		ctx.fillRect(5, 10, 8, 15);
		ctx.fillStyle = '#f2c39a';
		ctx.fillRect(13, 10, 22, 23);
		ctx.fillStyle = '#493343';
		ctx.fillRect(11, 6, 27, 8);
		ctx.fillStyle = '#29243b';
		ctx.fillRect(18, 20, 3, 3);
		ctx.fillRect(29, 20, 3, 3);
		ctx.fillStyle = '#d66c62';
		ctx.fillRect(15, 35, 18, 19);
		ctx.fillStyle = '#e7bd77';
		ctx.fillRect(12, 54, 9, 8);
		ctx.fillRect(28, 54, 9, 8);
	});
	game.paint('goal-dog', 48, 32, ctx => {
		ctx.fillStyle = '#fff8ee';
		ctx.fillRect(8, 12, 31, 16);
		ctx.fillRect(4, 8, 13, 14);
		ctx.fillRect(7, 2, 7, 12);
		ctx.fillRect(14, 4, 7, 9);
		ctx.fillRect(34, 15, 8, 5);
		ctx.fillStyle = '#604954';
		ctx.fillRect(11, 13, 3, 3);
		ctx.fillRect(3, 20, 4, 4);
		ctx.fillStyle = '#caa77c';
		ctx.fillRect(14, 26, 5, 5);
		ctx.fillRect(31, 26, 5, 5);
	});
	game.paint('favorite-shrimp-crackers', 48, 48, ctx => {
		ctx.fillStyle = '#b53d36'; ctx.fillRect(7, 5, 34, 39);
		ctx.fillStyle = '#f2dfb6'; ctx.fillRect(10, 12, 28, 19);
		ctx.fillStyle = '#d87946'; ctx.fillRect(13, 16, 22, 8);
		ctx.fillStyle = '#f6d58e'; ctx.fillRect(10, 5, 28, 4);
		ctx.fillStyle = '#6e352f'; ctx.fillRect(16, 34, 16, 3);
	});
	game.paint('van-cleef-clover', 48, 48, ctx => {
		ctx.strokeStyle = '#d4a84e'; ctx.lineWidth = 3;
		ctx.beginPath(); ctx.moveTo(24, 4); ctx.lineTo(24, 18); ctx.stroke();
		ctx.fillStyle = '#f0d99c';
		for (const [x, y] of [[17, 15], [28, 15], [17, 26], [28, 26]]) {
			ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
		}
		ctx.fillStyle = '#d4a84e'; ctx.fillRect(23, 24, 3, 17);
	});
	game.paint('maxmara-jacket', 48, 48, ctx => {
		ctx.fillStyle = '#b58a57';
		ctx.beginPath(); ctx.moveTo(16, 7); ctx.lineTo(24, 12); ctx.lineTo(32, 7); ctx.lineTo(42, 17); ctx.lineTo(36, 24); ctx.lineTo(33, 20); ctx.lineTo(35, 43); ctx.lineTo(13, 43); ctx.lineTo(15, 20); ctx.lineTo(12, 24); ctx.lineTo(6, 17); ctx.closePath(); ctx.fill();
		ctx.fillStyle = '#e0bd85'; ctx.fillRect(22, 13, 4, 27);
		ctx.fillStyle = '#80603f'; ctx.fillRect(18, 30, 4, 3); ctx.fillRect(27, 30, 4, 3);
	});
	game.paint('bigbang-lightstick', 48, 48, ctx => {
		ctx.fillStyle = '#25242c'; ctx.fillRect(20, 23, 8, 22);
		ctx.fillStyle = '#ffe34d'; ctx.fillRect(10, 7, 28, 22);
		ctx.fillRect(14, 3, 6, 8); ctx.fillRect(28, 3, 6, 8);
		ctx.fillStyle = '#fff8b0'; ctx.fillRect(17, 13, 14, 10);
		ctx.fillStyle = '#25242c'; ctx.fillRect(20, 16, 3, 4); ctx.fillRect(26, 16, 3, 4);
	});
	game.paint('video-game-cartridge', 48, 48, ctx => {
		ctx.fillStyle = '#777780'; ctx.fillRect(9, 6, 30, 38);
		ctx.fillStyle = '#a8a8ad'; ctx.fillRect(13, 5, 22, 5);
		ctx.fillStyle = '#353849'; ctx.fillRect(13, 15, 22, 19);
		ctx.fillStyle = '#f0c866'; ctx.fillRect(17, 19, 14, 4);
		ctx.fillStyle = '#62a9a0'; ctx.fillRect(17, 25, 7, 5);
		ctx.fillStyle = '#d16d62'; ctx.fillRect(26, 25, 5, 5);
	});
	game.paint('hifiman-headphones', 48, 48, ctx => {
		ctx.strokeStyle = '#c9cbd0'; ctx.lineWidth = 5;
		ctx.beginPath(); ctx.arc(24, 23, 15, Math.PI, 0); ctx.stroke();
		ctx.fillStyle = '#b8bbc4'; ctx.fillRect(6, 21, 10, 17); ctx.fillRect(32, 21, 10, 17);
		ctx.fillStyle = '#51434a'; ctx.fillRect(9, 24, 5, 12); ctx.fillRect(34, 24, 5, 12);
	});
	game.paint('speakers', 48, 48, ctx => {
		ctx.fillStyle = '#75482f'; ctx.fillRect(5, 6, 18, 38); ctx.fillRect(25, 6, 18, 38);
		ctx.fillStyle = '#aa7950'; ctx.fillRect(8, 9, 12, 31); ctx.fillRect(28, 9, 12, 31);
		ctx.fillStyle = '#282b32';
		for (const x of [14, 34]) { ctx.beginPath(); ctx.arc(x, 20, 5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x, 33, 4, 0, Math.PI * 2); ctx.fill(); }
	});
	game.paint('vinyl-record', 48, 48, ctx => {
		ctx.fillStyle = '#473b46'; ctx.fillRect(5, 5, 38, 38);
		ctx.fillStyle = '#d7b986'; ctx.fillRect(8, 8, 32, 32);
		ctx.fillStyle = '#171a22'; ctx.beginPath(); ctx.arc(24, 24, 15, 0, Math.PI * 2); ctx.fill();
		ctx.strokeStyle = '#77727b'; ctx.lineWidth = 1;
		for (const r of [7, 10, 13]) { ctx.beginPath(); ctx.arc(24, 24, r, 0, Math.PI * 2); ctx.stroke(); }
		ctx.fillStyle = '#e7a66e'; ctx.beginPath(); ctx.arc(24, 24, 4, 0, Math.PI * 2); ctx.fill();
	});
	game.paint('memory-bubble', 480, 84, ctx => {
		ctx.fillStyle = '#52394b'; ctx.fillRect(2, 2, 476, 80);
		ctx.fillStyle = '#fff2d6'; ctx.fillRect(7, 7, 466, 67);
		ctx.fillStyle = '#e4b979'; ctx.fillRect(16, 14, 448, 3);
		ctx.fillRect(16, 64, 448, 3);
	});
	game.paint('hud-panel', 640, 128, ctx => {
		ctx.fillStyle = 'rgba(45, 31, 44, 0.84)';
		ctx.fillRect(0, 0, 640, 128);
		ctx.strokeStyle = '#f6d58e';
		ctx.lineWidth = 4;
		ctx.strokeRect(2, 2, 636, 124);
		ctx.fillStyle = '#e89968';
		ctx.fillRect(12, 12, 4, 104);
	});
	game.paint('keepsake-icon', 32, 32, ctx => {
		ctx.fillStyle = '#d7a94e';
		ctx.strokeStyle = '#54384a';
		ctx.lineWidth = 2;
		for (const [x, y] of [[11, 11], [21, 11], [11, 21], [21, 21]]) {
			ctx.beginPath();
			ctx.arc(x, y, 7, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.fillStyle = '#fff0bd';
		ctx.beginPath();
		ctx.arc(16, 16, 3, 0, Math.PI * 2);
		ctx.fill();
	});
	game.paint('background-family-study', 1280, 720, ctx => {
		const wall = ctx.createLinearGradient(0, 0, 0, 570);
		wall.addColorStop(0, '#d6b38d');
		wall.addColorStop(1, '#8e6a58');
		ctx.fillStyle = wall;
		ctx.fillRect(0, 0, 1280, 590);
		ctx.fillStyle = '#59413d';
		ctx.fillRect(0, 550, 1280, 170);
		ctx.fillStyle = '#7b5742';
		for (let x = 0; x < 1280; x += 96) ctx.fillRect(x, 566, 4, 154);
		ctx.fillStyle = '#26354b';
		ctx.fillRect(165, 95, 250, 210);
		ctx.fillRect(865, 95, 250, 210);
		ctx.fillStyle = '#94c6d6';
		ctx.fillRect(176, 106, 228, 188);
		ctx.fillRect(876, 106, 228, 188);
		ctx.fillStyle = '#e6c18a';
		ctx.fillRect(0, 310, 1280, 9);
		for (const x of [180, 875]) {
			ctx.fillStyle = '#6f4935';
			ctx.fillRect(x, 370, 255, 26);
			ctx.fillStyle = '#d5b789';
			ctx.fillRect(x + 10, 396, 18, 154);
			ctx.fillRect(x + 228, 396, 18, 154);
			ctx.fillStyle = '#1f283b';
			ctx.fillRect(x + 52, 300, 112, 67);
			ctx.fillStyle = '#73bde0';
			ctx.fillRect(x + 59, 307, 98, 53);
			ctx.fillStyle = '#f4cc77';
			ctx.fillRect(x + 22, 353, 14, 17);
		}
		ctx.fillStyle = '#714934';
		ctx.fillRect(505, 465, 250, 20);
		ctx.fillRect(524, 485, 18, 65);
		ctx.fillRect(718, 485, 18, 65);
		ctx.fillStyle = '#e9c585';
		ctx.fillRect(560, 444, 28, 20);
		ctx.fillStyle = '#fff0bd';
		ctx.fillRect(569, 432, 10, 14);
		ctx.fillStyle = '#f3d9b1';
		ctx.fillRect(0, 540, 1280, 14);
	});
	game.paint('background-rooftop', 1280, 720, ctx => {
		const sky = ctx.createLinearGradient(0, 0, 0, 610);
		sky.addColorStop(0, '#55416f');
		sky.addColorStop(0.52, '#e89968');
		sky.addColorStop(1, '#f6d58e');
		ctx.fillStyle = sky;
		ctx.fillRect(0, 0, 1280, 610);
		ctx.fillStyle = '#ffd88d';
		ctx.beginPath();
		ctx.arc(1015, 250, 92, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = '#7a5974';
		for (const [x, w, h] of [[30, 120, 110], [190, 160, 170], [410, 110, 125], [580, 150, 195], [820, 130, 140], [1080, 160, 185], [1190, 90, 110]]) {
			ctx.fillRect(x, 470 - h, w, h);
			ctx.fillStyle = '#e5b778';
			for (let wx = x + 18; wx < x + w - 12; wx += 32) {
				for (let wy = 490 - h; wy < 455; wy += 34) ctx.fillRect(wx, wy, 9, 12);
			}
			ctx.fillStyle = '#7a5974';
		}
		ctx.fillStyle = '#41344b';
		ctx.fillRect(0, 555, 1280, 165);
		ctx.fillStyle = '#9b6b5b';
		ctx.fillRect(0, 555, 1280, 18);
		ctx.fillStyle = '#c08b68';
		ctx.fillRect(0, 580, 1280, 11);
		ctx.fillStyle = '#634958';
		for (let x = 0; x < 1280; x += 140) ctx.fillRect(x, 591, 6, 129);
		ctx.fillStyle = '#d5a77c';
		ctx.fillRect(420, 603, 420, 12);
		ctx.fillRect(455, 615, 12, 70);
		ctx.fillRect(790, 615, 12, 70);
	});
}
