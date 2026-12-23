# scratch-maze-game

Practice project for the "Introduction to Computer Science" track: a maze game in Scratch.
The player collects five computer parts (CPU, RAM, storage, power supply, screen), learns what
each one does, and reaches the door before time runs out. Two levels.

**Status:** done.

## Files
- `assets/` – mazes, player, door and parts as SVG.
- `make_assets.py` – redraws the assets (only needed to change them).
- `output/maze-game.sb3` – the game.

## How to run
Open https://scratch.mit.edu/projects/editor/, choose File → Load from your computer, and pick
`output/maze-game.sb3`. Press the green flag and move with the arrow keys.

## Rules
- 10 points for each part, plus one point for every second left at the end.
- 60 seconds for level 1, 45 seconds for level 2.
- The door opens only after all five parts are collected.

![The game](previews/game.png)
