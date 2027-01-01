# Quackers

A game by Mitchell, live at https://quackersgame.com.

Explore the worlds, find the hidden ducks and fill your Duck Log.

- `index.html` is the whole game (built file).
- `src/` holds the parts it's built from. Run `python3 src/build.py` to rebuild `index.html`.
- `voice/lines.json` lists every line Mitchell says in the game. The build writes it, and the voice booth in the admin area reads it, so commit it with each build.
- Add `?month=11` to the address to test the November-only Turkey Duck.
- `blocklands/three.min.js` is the 3D engine (three.js r128, MIT) for the secret mini game Blocklands. It loads only when a player falls in.
