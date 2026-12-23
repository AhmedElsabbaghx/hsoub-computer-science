"""Draw the maze backdrops (480x360, Scratch stage size) and the sprites."""
import random
from pathlib import Path

OUT = Path(__file__).parent / "assets"
COLS, ROWS, CELL = 12, 9, 40
WALL = "#1f3a93"


def maze(seed, extra_openings):
    """Every cell is reachable: depth-first maze plus a few extra openings."""
    rng = random.Random(seed)
    opened, seen, stack = set(), {(0, 0)}, [(0, 0)]

    def neighbours(c, r):
        for dc, dr in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if 0 <= c + dc < COLS and 0 <= r + dr < ROWS:
                yield c + dc, r + dr

    while stack:
        cell = stack[-1]
        options = [n for n in neighbours(*cell) if n not in seen]
        if not options:
            stack.pop()
            continue
        nxt = rng.choice(options)
        opened.add(frozenset((cell, nxt)))
        seen.add(nxt)
        stack.append(nxt)
    assert len(seen) == COLS * ROWS
    closed = [frozenset(((c, r), n)) for c in range(COLS) for r in range(ROWS)
              for n in neighbours(c, r) if n > (c, r) and frozenset(((c, r), n)) not in opened]
    opened.update(rng.sample(closed, extra_openings))

    lines = []
    for c in range(COLS):
        for r in range(ROWS):
            x, y = c * CELL, r * CELL
            if c + 1 < COLS and frozenset(((c, r), (c + 1, r))) not in opened:
                lines.append(f"M{x + CELL} {y}V{y + CELL}")
            if r + 1 < ROWS and frozenset(((c, r), (c, r + 1))) not in opened:
                lines.append(f"M{x} {y + CELL}H{x + CELL}")
    return (f'<rect width="480" height="360" fill="#fff8e7"/>'
            f'<path d="{"".join(lines)}M2 2H478V358H2Z" fill="none" stroke="{WALL}" '
            f'stroke-width="4" stroke-linecap="square"/>')


def save(name, w, h, body):
    (OUT / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>\n')


def box(fill, inner):
    return f'<rect x="1" y="1" width="22" height="22" rx="4" fill="{fill}"/>{inner}'


OUT.mkdir(exist_ok=True)
save("maze-1", 480, 360, maze(7, 14))
save("maze-2", 480, 360, maze(21, 4))
save("player", 20, 20, '<circle cx="10" cy="10" r="9" fill="#ff8c1a"/><circle cx="7" cy="8" r="1.8" fill="#222"/>'
     '<circle cx="13" cy="8" r="1.8" fill="#222"/><path d="M6 12Q10 16 14 12" fill="none" stroke="#222" stroke-width="1.5"/>')
save("door", 24, 28, '<rect x="1" y="1" width="22" height="26" rx="3" fill="#2e9e5b"/><circle cx="18" cy="15" r="2" fill="#ffe066"/>')
save("cpu", 24, 24, box("#444b57", '<rect x="7" y="7" width="10" height="10" fill="#cfd6e1"/>'
     '<path d="M8 3V6M12 3V6M16 3V6M8 18V21M12 18V21M16 18V21M3 8H6M3 12H6M3 16H6M18 8H21M18 12H21M18 16H21" stroke="#ffe066" stroke-width="1.4"/>'))
save("ram", 24, 24, box("#0f8a6c", '<path d="M4 8H20V15H4Z" fill="#083d30"/><path d="M6 17V20M10 17V20M14 17V20M18 17V20" stroke="#ffe066" stroke-width="2"/>'))
save("storage", 24, 24, box("#7a4fc4", '<circle cx="12" cy="12" r="8" fill="#e8e0f7"/><circle cx="12" cy="12" r="2.5" fill="#7a4fc4"/>'))
save("power", 24, 24, box("#d64545", '<path d="M13 3L6 13H11L10 21L18 10H13Z" fill="#ffe066"/>'))
save("screen", 24, 24, box("#2b2f36", '<rect x="4" y="5" width="16" height="10" fill="#7fd1ff"/><path d="M12 15V19M8 19H16" stroke="#cfd6e1" stroke-width="2"/>'))
