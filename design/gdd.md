# Home for Sunset

Play as Mom or Dad and platform across couches, shelves and ledges through your family's suburban home to meet your kid and her small white dog on the rooftop for sunset. There are no enemies and no harsh penalties, and optional detours along trickier paths hold personal keepsakes that unlock short memories.

## The game

- **Platform:** Desktop.
- **Screen:** Landscape widescreen; resizes with the window.
- **Graphics:** 2D, 16-bit pixel art, seen side-on.
- **Kind of game:** A gentle precision platformer. The reference is Celeste (2018), for its single-screen room layout, tight controls and crisp pixel look only. Its difficulty, lethal hazards, stamina, dash and story are not used.
- **Setting:** A suburban family home, climbing from the living room to the rooftop.
- **Audience:** Everyone. Nothing in it is unfit for a child. This only sets limits; nothing is added because of it.
- **Length:** One sitting of a single relaxed climb through five rooms.
- **Sound:** Music and sound effects.
- **Language:** English. Every word a player reads or hears is in English: the title, menus, buttons, HUD labels, tutorials, messages, dialogue, and the names of characters, items and places. The brief names no font or text direction. Text reads left to right, in a clean pixel font that matches the art.

## Decisions

1. **Moveset.** The brief's Celeste outline has wall-cling with stamina and an air dash. The brief's own "How it plays" replaces them with a mid-air double jump and no wall-gripping, and the pages agree. The game uses run, variable-height jump and double jump only.
   - Dropped: wall-cling, stamina, the stamina warning (character flashes and sweats), the air dash and its directional aiming, and the refill crystal.
2. **Hazards.** The Celeste outline has spikes and instant death on hazard contact. The brief says there are no spikes or enemies, so the only way to fail is falling off the bottom of the screen through an Open Floor Gap.
   - Dropped: spikes, and the "thorny hedge" polish idea.
3. **Celeste's platforms become the home's furniture.**
   - Springs become the bouncy Plush Couch and Bed.
   - Moving platforms become the Floating Shelf. It glides back and forth on its track, as the pages describe, and does not vanish off the screen edge.
   - Crumbling blocks become the Rattling Roof Tile, which drops away and then reappears.
4. **Collectibles.** Strawberries become the chosen parent's four keepsakes, with Memory Bubbles.
5. **Number of rooms.** The Celeste outline says eight to ten screens. The brief's own "How it plays" gives no count. The pages, the places and the art all build five rooms, and five fits the one-sitting length. The game has five rooms.
6. **Room names.** The pages and the look name rooms differently: Hallway and Study, or Piano Room and Office. The settled rooms are:
   - Living Room, dressed as the art's Piano Room.
   - Family Study, dressed as the art's Office.
   - Stairwell Landing. The Hallway is folded into this room.
   - Bedroom.
   - Rooftop Lookout.
7. **Keepsake names.** The brief lists some different keepsakes: shopping bag, K-drama popcorn bucket, Audeze Maxwell headphones. The pages win on entity names:
   - Mom: Favorite Shrimp Crackers, Van Cleef Clover, MaxMara Jacket, BIGBANG Lightstick.
   - Dad: Video Game Cartridge, HiFiMan Headphones, Speakers, Vinyl Record.
8. **Where the keepsakes sit.** The pages leave this loose. The easy keepsake sits on a gentle detour in the Family Study. The three specialty keepsakes sit in the Stairwell Landing, the Bedroom and the Rooftop Lookout, as listed under Keepsakes.
9. **Keeping a keepsake after a fall.** The pages say a keepsake counts at once on touch. The brief decided it must reach safe ground first, and the brief's decision wins. A keepsake is picked up on touch and its Memory Bubble shows, but it is only added to the tally once the player lands on solid ground. Falling before that returns it to its spot.
10. **End-of-climb summary.** The pages show only the keepsake tally. The brief decided it shows time, deaths and collectibles. The summary shows the time, the number of falls and the keepsakes found. "Deaths" is worded as "Falls", since nobody dies here.
11. **Where a fall sends you.** The Celeste outline respawns at the screen start; the pages use Checkpoint Lamps. A fall returns the player to the room's lit Checkpoint Lamp. Until a lamp is passed, it returns them to where they entered the room.
12. **Time of day.** The look calls the Living Room "afternoon" and the Study "late night". The pages have evening deepening into sunset. The climb runs from late afternoon to sunset. The Study's late-night mood comes from its glowing desk lamps and monitors, as a memory of homework nights, while its window still shows evening.
13. **Mobile controls.** The controls table has a mobile column, but the platform is desktop only. The game uses keyboard and gamepad.
14. **Polish list.** The dash afterimage and the screen shake on dash are dropped, since there is no dash. The rest of the polish list stays, with strawberries read as keepsakes.

## The design

### What it is
A side-on platformer of five hand-built, single-screen rooms climbing through the family home to the rooftop. Each room is a fixed screen. Reaching its Exit Door cuts cleanly to the next room, with no scrolling.

### Core loop
1. Enter a room and spot the Exit Door.
2. Read the layout of couches, shelves and ledges.
3. Run, jump and double-jump along the safe main path, or take a trickier detour.
4. Optionally grab a keepsake to see a short memory.
5. Fall through an Open Floor Gap and you pop back instantly to the room's checkpoint, with no penalty. Reach the Exit Door and you move on to the next room.

### Rules

**Movement**
- **Running.** Hold left or right to run. Acceleration is responsive and stopping is crisp, never slippery.
- **Jumping.** Press jump on solid ground to leap. Holding it gives a higher arc; tapping gives a short hop.
- **Forgiving timing.** Coyote time lets a jump still fire just after stepping off a ledge. Jump buffering catches a press made just before landing.
- **Double jump.** Press jump once in mid-air for a single double jump, to reach higher shelves or cross wider gaps. It recharges on landing on any solid platform or on bouncing off a Plush Couch or Bed.
- **What you cannot do.** There is no wall-grip, no stamina and no dash.

**Platforms**
- **Plush Couch and Bed.** Landing on one squashes the cushions or mattress and launches the player high, refreshing the double jump.
- **Floating Shelf.** Standing on it carries the player smoothly along its track without slipping.
- **Rattling Roof Tile.** Stepping on it makes it tremble and shed dust; it drops away shortly after, then reappears in place a moment later.

**Keepsakes**
- Touching one of your parent's keepsakes picks it up and pops a Memory Bubble with a short personal memory.
- It joins the keepsake tally once you land on solid ground.

**Checkpoints and exits**
- Passing a Checkpoint Lamp lights it warmly and makes it the room's respawn point.
- Falling through an Open Floor Gap pops you back to the active respawn point with a soft puff. There is no penalty, no lives and no game over; the fall only adds to the Falls count shown at the end.
- Reaching the Exit Door cuts to the next room in order.
- Reaching the Kid and the Small White Dog on the Rooftop Lookout ends the climb.

### Win, lose, score
- **Win.** Reach the Kid and the Small White Dog on the Rooftop Lookout.
- **Lose.** There is no losing; falling only sends you back to the checkpoint.
- **A good run.** A quick climb with few falls and all four keepsakes found.

### Entities

**Characters**
- **Mom (playable).** Warm casual home outfit, an expressive sprite and gentle hair bounce. She handles exactly like Dad.
- **Dad (playable).** Cozy casual home outfit, an expressive sprite and a relaxed stride. He handles exactly like Mom.
- **Kid (goal).** Sits cheerfully on a patterned rooftop blanket, lit by the sunset.
- **Small White Dog (goal).** A fluffy, cute white pup sitting beside the Kid on the blanket, wagging its tail.

**Platforms and props**
- **Plush Couch.** An overstuffed sofa in warm fabric. In the Living Room it is the tan floral couch with white blossoms. It is bouncy.
- **Wooden Bookshelf.** A sturdy, flat-topped timber shelf with colorful book spines. It is solid.
- **Window Ledge.** A narrow painted sill framed by curtains, looking out over the evening neighborhood. It is solid.
- **Floating Shelf.** A wall-mounted shelf that glides back and forth on a clear horizontal or vertical track.
- **White Desk.** A clean white bedroom desk with a broad, flat top. It is solid.
- **Dresser.** A warm wooden dresser with neat drawer handles. It is a solid step-up.
- **Bed.** A neatly made bed with a plump mattress. It bounces like a Plush Couch.
- **Guitar.** An acoustic guitar leaning in the bedroom corner. It is background only and not solid.
- **Video Game Consoles.** Retro and modern consoles beside the desk and television. They are background only.
- **Rattling Roof Tile.** A weathered shingle that trembles, sheds dust, drops away and returns.
- **Checkpoint Lamp.** A cozy table or floor lamp that glows with a warm golden halo once passed.
- **Exit Door.** A framed interior doorway, or a balcony window, with warm light spilling through.
- **Open Floor Gap.** An unfloored drop at the bottom of a room.
- **Memory Bubble.** A soft speech-style bubble above the player holding a short, heartfelt memory.

**Mom's keepsakes**
- **Favorite Shrimp Crackers (easy).** A crinkly red-and-cream snack bag with playful lettering.
- **Van Cleef Clover (specialty).** A delicate four-leaf clover pendant in warm gold and pearl.
- **MaxMara Jacket (specialty).** A tailored camel coat on a hanger.
- **BIGBANG Lightstick (specialty).** A glowing yellow-and-black crown lightstick, pulsing softly.

**Dad's keepsakes**
- **Video Game Cartridge (easy).** A classic gray cartridge with a colorful retro label.
- **HiFiMan Headphones (specialty).** Open-back silver-and-leather headphones.
- **Speakers (specialty).** Wood-grain bookshelf speakers with dark cones.
- **Vinyl Record (specialty).** A glossy black LP peeking from an illustrated sleeve.

Only the chosen parent's four keepsakes appear in the house.

### Places
The five rooms come in three looks, as the evening deepens into sunset.

**Cozy Lamp-Lit Home**
1. **Living Room** (the Piano Room look). Cream walls and dark hardwood floors, warmed by a crackling fireplace. Dappled sunbeams fall on a warm rug. A coffee table and an upright piano stand beside the hearth.
   - Platforms: the tan floral Plush Couch, low Wooden Bookshelves and a Window Ledge.
   - The player starts here on easy platforms, with a clear Exit Door on the right.
   - No keepsake.
2. **Family Study** (the Office look). Two light brown desks facing away from each other, topped with glowing monitors, in soft desk-lamp light: a memory of late-night high-school homework. A plate of fresh cut fruit, as Mom used to bring, sits as a background detail.
   - Platforms: taller Wooden Bookshelves, the first Floating Shelves and bouncy couches.
   - Keepsake: the easy one (Favorite Shrimp Crackers or Video Game Cartridge) on a gentle detour beside the main path.

**Twilight Upstairs**
3. **Stairwell Landing.** A vertical climb up banister ledges, Window Ledges and Floating Shelves, in soft indigo twilight from a tall hall window.
   - Keepsake: Van Cleef Clover or HiFiMan Headphones, on a trickier double-jump detour.
4. **Bedroom.** A cozy twilight bedroom full of memories.
   - Platforms: the White Desk, the Dresser, the bouncy Bed, a Wooden Bookshelf and Floating Shelves.
   - Background: the Guitar and the Video Game Consoles.
   - Keepsake: MaxMara Jacket or Speakers, on a high optional perch.
   - The exit is a balcony-window Exit Door leading out to the roof.

**Golden-Hour Rooftop**
5. **Rooftop Lookout.** A peaceful roof terrace in orange-and-violet sunset. Floating Shelves and Rattling Roof Tiles ask the player to read the room's rhythm.
   - Keepsake: BIGBANG Lightstick or Vinyl Record, on a daring high ledge.
   - The Kid and the Small White Dog wait on their blanket by the lookout rail.

### Screens and flow
1. **Title Screen.** A warm evening home backdrop with the title "Home for Sunset" and side-by-side portraits of Mom and Dad. Choosing one starts the climb with that parent's look, name and keepsakes.
2. **Play.** The five rooms in order. The HUD shows:
   - the Keepsake Counter Icon in a corner: a small keepsake silhouette and how many of the four have been found;
   - the Pause Button;
   - the Mute Button, which toggles all sound with one press and is remembered next time.
3. **Pause Menu.** A clean pixel-framed overlay with Resume, Restart Room, Audio toggle and Return to Title.
4. **Ending.** On reaching the Kid, the sunset moment plays: she asks to watch the sunset together. A short personal message pops up after it.
5. **End-of-Climb Summary Screen.** A golden sunset card with the Kid and the Small White Dog. It shows the time, the falls and the keepsakes found, repeats the personal message, and offers Play Again, which returns to the Title Screen.

The memory lines and the personal message are short and warm, written in English by the designer. The build uses simple placeholders until the designer writes them.

### Controls

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Move | Arrow keys or WASD; left and right run | Left stick |
| Jump (hold for higher; press again in the air to double jump) | Space | A |
| Pause | Escape or P | Start |

Up and down have no use in play; they move between options in menus. A gamepad works as soon as one is plugged in. The on-screen Pause Button and Mute Button can also be clicked.

### How a new player learns
The Living Room teaches by doing, with no text to read. It opens wide and safe:
- a low ledge invites a jump;
- a slightly taller Wooden Bookshelf rewards holding jump;
- a shelf too high for one jump needs the double jump;
- the bouncy couch shows itself off when the player lands on it.

Every path leads clearly to the Exit Door on the right. A fall here costs nothing, so the player learns that falling is safe.

## Difficulty & Feel

### Difficulty targets
- A player new to platformers clears the Living Room comfortably and learns running, variable-height jumping and the double jump by doing, without instructions.
- Every main-path jump is clear and forgiving. A careless player should only start to fall on the optional keepsake detours, never on the main path.
- The easy keepsake sits close to the main path. Specialty keepsakes feel noticeably trickier and more rewarding, so a good player may fall a few times reaching them, but they never feel unfair.
- Falling feels brisk and gentle: the player is back at the lamp at once, never frustrated.
- The whole five-room climb plays smoothly in one relaxed sitting.

### What gets harder
- **Living Room.** A wide, open, safe layout of couches, low bookshelves and ledges.
- **Family Study.** Taller bookshelves and the first steady Floating Shelves, plus bouncy couches to chain jumps.
- **Stairwell Landing.** A vertical climb, with keepsakes behind longer double-jump chains on higher side ledges.
- **Bedroom.** Denser furniture, with the bouncy Bed and Floating Shelves combined.
- **Rooftop Lookout.** Moving shelves combined with Rattling Roof Tiles, where the player reads the rhythm before leaping. Then it opens onto the calm sunset.

The main path stays welcoming throughout; the sharper tests live on the detours.

### Feel
- Cozy, responsive and light on the feet, with clean starts and stops.
- Couch and bed bounces feel soft, joyful and predictable.
- Polish, only once everything works:
  - squash on landing and stretch on leaping up;
  - roof tiles rattle and shed dust before they drop;
  - a keepsake sparkles and chimes when grabbed;
  - a tiny screen shake on a hard landing;
  - a puff of dust when the player pops back after a fall.

## The look

- **Style.** 16-bit pixel art in warm, playful golden-hour light, with soft family memories and zero stress.
- **Palettes.**
  - Living Room, "Piano Room": #4a2e1b #f5efe6 #d2b48c #ffffff #e27d42
  - Family Study and the indigo twilight upstairs, "Office": #c89d7c #7ec8e3 #ffd27d #2b304a #ff7b54
  - Rooftop and title, "Golden Hour Home": #f6d58e #e89968 #d9b99b #5c3a21 #fff8ee
- **Key words.** Light & cozy · warm wood & ivory · late night warmth · golden hour.

---

## A prototype

This build is a prototype: the design's whole game, playable from the title to the win and lose screens, made quickly to find out whether it is fun. No art, sounds or music were made for it. `assets.json` loads nothing and the contact sheet is blank: everything the game shows and plays is made in code, with the engine, by this build. Wherever the briefs speak of the art, the art is what you draw.

![Concept art](https://cdn.phaser.games/projects/8cW7hdDcDcH/concept/cc657c240632e685.jpg) (reference picture: look at it, it is not a game asset)

The concept art: one picture of how the game could look in play. Open it before you plan. Use it for the look, the layout and how much is on screen; the design decides what is in the game.

- **The look.** Draw the game the way The look describes and the concept art shows: its palette, its shapes, its mood. Keep one style throughout. Give every entity a clear silhouette and a color of its own, so a player tells everything apart at a glance, at phone size.
- **Pictures.** Paint each entity, tile, background, button and panel once, as the game starts, with `game.paint(name, width, height, ctx => …)` and the Canvas 2D API (an animation is `{ frames }`, drawn with `(ctx, i)`); a sprite shows it with `texture: name`, at its size. Name each picture for what it is (`player`, `enemy-bat`, `tile-grass`, `button-play`), as a full build's Assets section names its files: when real art is made later, it replaces your pictures by those names. `game.background` gives a scene its color, gradient or stars; `game.graphics()` draws what changes while the game runs (trails, glows, meters).
- **Words.** The title and every word on screen are `game.text`, with a stroke or shadow where they sit over the scene. The title screen is the game's name over a scene drawn like the rest of the game.
- **Effects.** `game.particles` (its shapes are `particle:spark`, `particle:soft` and more, or your own pictures), `game.tween` and `game.feel` add the juice the guides ask for.
- **Sound.** Define every sound effect by name as a synthesized sound with `game.sound.defineAll`, and play it by name. Where the design has music, it is a short chiptune in the audio pack's notation, played with `game.sound.loop`.
- **What stays whole.** Everything in the design above: every rule, entity, level, screen and control. A prototype is plain in its art, never in its game.

---

## Debug controls

These controls let the team and the designer reach any room, keepsake, ending or fall at once, without climbing through the house to get there.

| Control | Takes | Does |
| --- | --- | --- |
| room | n: 1 to 5 (1 Living Room, 2 Family Study, 3 Stairwell Landing, 4 Bedroom, 5 Rooftop Lookout) | Jumps to that room as a player would find it on entering: the rooms before it counted as cleared, the keepsakes from those rooms already found and counted, and the player at the room's entry point with no lamp passed. |
| ending | nothing | Jumps to the Ending, where the player reaches the Kid and the Small White Dog on the Rooftop Lookout, then on to the End-of-Climb Summary Screen. All four rooms before the Rooftop Lookout count as cleared. |
| parent | name: mom or dad | Switches the chosen parent, so their look, name and four keepsakes appear. It restarts the current room with that parent. |
| give-keepsake | keepsake: any of the chosen parent's four keepsakes, by name | Adds that keepsake to the tally at once, as if the player had picked it up and landed on solid ground. The Memory Bubble shows and the Keepsake Counter Icon updates. |
| checkpoint | nothing | Lights the current room's Checkpoint Lamp and makes it the respawn point, as if the player had passed it. |
| invincible | on or off | When on, falling through an Open Floor Gap does not send the player back. The player stands on the room's bottom edge and can jump from it. |
| double-jump | on or off | When on, the player can double-jump any number of times in mid-air, with no need to land first. |
| slow-motion | on or off | Runs the game slowly, to check jump timing, coyote time, jump buffering, Floating Shelf paths and Rattling Roof Tile rhythm. |
| win-room | nothing | Wins the current room through the game's own path: the player reaches the Exit Door, the cut to the next room plays, and the keepsake tally counts. In the Rooftop Lookout it plays the Ending and the Summary Screen. |
| fall | nothing | Makes the player fall through an Open Floor Gap the way the game does it: the soft puff, the return to the active respawn point, a keepsake picked up but not yet landed returns to its spot, and the Falls count rises by one. |

In the engine each is added once at boot with `game.cheats.add({ name, does, args, run })` (the kernel manual says how); `bake play` lists them with `cheat` and runs one with `cheat <name> [args]`; a person opens them in a panel with the backquote key (`), or with `?cheats` in the address.

---

## Recommended packs

| Pack | For | Notes |
| --- | --- | --- |
| `platform-walker` | The core: build on it. Mom and Dad's run, variable-height jump and riding the Floating Shelves. | It covers walking, fixed or variable jumps, falls and riding moving platforms. The builder must add coyote time, jump buffering, the single double jump and its recharge, and the couch and bed launch. Wall-grip, stamina and dash are not used. |
| `platform-map` | The five single-screen rooms: solid furniture, one-way ledges, and the Open Floor Gap at the bottom. | It needs no ladder or bar cells. The game's own code must handle the fall through the gap, Checkpoint Lamp respawn, Exit Door cuts and keepsake pickup. |
| `platform-movers` | The Floating Shelves that glide back and forth on a track, and the Rattling Roof Tiles that tremble, drop and reappear. | Use its path and ping-pong platforms and its crumbling and timed platforms. The dust, rattle and tile timing must be tuned in the game. |

From a search of the pack library for this design, made before the build: recommendations for the lead, who checks each (`packs.mjs get <id>`), chooses, and adds what fits. A pack that doesn't fit the game is left out. `core-2d` and the packs it brings (maths, color, typography, audio, ui, tween, save, backdrops, backdrop-sky, backdrop-stars, feel, render-auto, world-screen, world-side, rig-follow, render-texture, particle-textures, particles-2d, collision, pointer) are in the game already.