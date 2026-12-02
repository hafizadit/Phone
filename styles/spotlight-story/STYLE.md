# Spotlight story style

Learned from `reference.jpg`: a quiet, painted night scene where one small subject sits in a
spotlight inside a big dark space, with a short line of text next to it.

## Mood and composition
- **Mostly empty dark space** (about 70% of the frame). The subject is small, in the lower
  middle. Leave the top ~250 px and bottom ~220 px free for the Instagram story UI.
- **One diagonal beam of light** comes from a corner and ends in a pool of light on the subject.
  The text sits in the dark beside the beam and never inside it.
- **Curved rows sweep around the subject** (the seats in the reference; cables here). They fill
  the lower half, fade toward the edges and run off the frame.
- A few faint specks and tiny rings of dust.

## Palette
| Role | Hex |
|---|---|
| Background (warm near-black) | `#141212` |
| Beam (muted olive gold, ~70% opacity) | `#8b7a2a` → `#a68f33` |
| Light pool / glow | `#e8c766`, `#ffe9a3` |
| Brass / ochre subject | `#8a5f22` · `#c08a33` · `#d8a447` |
| Crimson rows | `#2e0a0e` · `#4b1015` · `#5e1419` · `#8a2427` |
| Navy plinth / stage | `#1f2438` · `#171b2c` · `#0f111a` |
| Text | `#f4f0e8`; credit `rgba(150,144,138,.62)` |

## Texture (this is what sells the look)
1. `#paint` SVG filter on every shape: low-frequency displacement (wobbly gouache edges) plus a
   streaky noise layer that darkens the pigment unevenly.
2. Dark grain and light grain over the whole frame.
3. A 5 px canvas-weave pattern on top, and a soft vignette.

## Typography
- Quote: **Lora Bold**, lowercase, centred, 44–48 px at 1080 width, line-height 1.24, white
  with a faint dark shadow. Keep it to 2–4 short lines.
- Attribution: Lora Medium Italic, ~27 px, 68% white.
- Credit (bottom left, small and grey): Lora Italic 21 px, two lines, the second indented.

## Files
- `template.html`: the Kranzberg story (1080×1920). Copy it, then change the subject, the
  quote and the credit.
- `render.js`: `node styles/spotlight-story/render.js <file>.html` writes `<file>.png`.
- Fonts are in `fonts/` (Lora, OFL).
