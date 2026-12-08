## Assets

Everything the crew made for this game, by the key the game's `assets.json` loads it under: use each one by its key. Draw or synthesize something only where an entry says it was not made. Sizes are in pixels, lengths in seconds.

### Logo

Not made. Set the title in type.

### Sprites

One picture per sprite, cut from painted sheets and named and tagged by the crew, transparent around the edges. Each is a single still frame (no animation strips). Match them to the entities on the rules page by name; a sprite stands on its bottom center unless noted. `assets.json` loads each at 256 pixels (its `spriteSize`; 128 is there too): scale sprites to the game's units.

A sprite's **world size** is how big the thing is in the game's world, in metres along its longer side (a person is about 1.8). Draw the sprites in proportion to it, so a tree stands well over the player and a car is longer than a crate: the pictures themselves are all about the same size, whatever they show. It is a guide, not a rule: a game may shrink its trees and buildings to fit the screen, but keeps them in proportion to each other. A sprite with none is sized by play (pickups, icons, effects).

#### Sheet 1

Painted as: "Dad (an Asian man in his 50s with short gray hair, glasses, plaid pajama pants, and a casual shirt) and Mom (a Korean woman in her 50s with a classic Korean perm bob haircut, jeans, and a cute t-shirt)".

| Key | Sprite | Size | World size | Notes |
|---|---|---|---|---|
| dad | dad | 472×1265 | about 1.8 m | for: npc |
| mom | mom | 510×1241 | about 1.7 m | for: npc |

On the Entities & Rules page, with no sprite named for them: Kid, Small White Dog, Plush Couch, Wooden Bookshelf, Window Ledge, Floating Shelf, White Desk, Dresser, Bed, Guitar, Video Game Consoles, Rattling Roof Tile, Checkpoint Lamp, Exit Door, Memory Bubble, Open Floor Gap, Favorite Shrimp Crackers, Van Cleef Clover, MaxMara Jacket, BIGBANG Lightstick, Video Game Cartridge, HiFiMan Headphones, Speakers, Vinyl Record, Title Screen, Pause Button, Mute Button, Keepsake Counter Icon, Pause Menu, End-of-Climb Summary Screen, Living Room, Family Study, Stairwell Landing, Bedroom, Rooftop Lookout. Use a kept sprite that plainly shows the thing (check the names above), or draw a simple stand-in in the same style.

### Pictures

Full-frame paintings for screens and backdrops, each loaded as a WebP fitted to the game's screen (its size is the one given here): the one the designer put in the game for each picture.

| Key | Use | Where it goes | What it shows | Size |
|---|---|---|---|---|
| background-room-1-the-living-room | Background | A playable backdrop | Room 1: The Living Room: There should be a brown leather couch that curves around from the right to the back, and in the back room theres is a biggg window that looks outside . on the left theres a fireplace, and a TV. there | 1280×714 |
| background-room-2-the-hallway | Background | A playable backdrop | Room 2: The Hallway: The hallway should have swirly stairs to the left, and the front door right ahead. on the right side there should be a small room with a piano, and a couch on the side of the door. Render this however | 1280×714 |
| background-room-3-the-study | Background | A playable backdrop | Room 3: The Study: This can be a bedroom with a white desk, a bed and a dresser with a mirror on top | 1280×714 |
| background-room-4-the-loft | Background | A playable backdrop | Room 4: The Loft: This can be a room with a big projector, 3 black recliners, and a shelf with a bunch of movies in th ebackj | 1280×714 |

### Concept art

The mood board holds 2 concept pictures: reference for the look only, not for use in the game, and not loaded.

### Sound effects

Not made. Synthesize sounds with the engine, or leave the game silent.

### Music

Not made. Leave the game without music, or synthesize a simple loop.

### Loading

The game's `assets.json` loads every file above by its key, in two packs. `title` holds what the title screen shows, and loads under the loading screen: its art, the logo, the title music, the buttons and the menu click. `game` holds everything else, and loads quietly while the title is up. Move a file to `title` if the title screen shows it, and split `game` into packs of its own (`level-1`, `level-2` …) if it is too big to load in one go.
