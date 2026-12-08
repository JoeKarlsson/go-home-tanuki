# Go Home Tanuki design

How Go Home Tanuki looks as built, for agents making visual changes. Update this file in the same commit as any visual change. There is no DECISIONS.md yet; if one is added, it outranks this file.

## Overview

A 2016 Global Game Jam game: a hand-drawn drunk tanuki flapping home across a night sky, drawn by Phaser CE on a fixed 1024x768 canvas and letterboxed on a deep navy page. The art is the team's original raster sprites; the in-game text is bold monospace arcade HUD with black outlines. It is not a responsive web layout: the page is one full-screen canvas plus three small icon buttons, and two plain text pages (about, 404).

## Colors

| Name | Hex | Role | Source |
| --- | --- | --- | --- |
| Night | `#000033` | Page background, letterbox, fallback sky before the starfield loads, text stroke on the loading card | `index.html` (`--background`), `src/js/game/states/splash.js`, `src/js/game/states/load.js` |
| White | `#ffffff` | HUD labels, title-screen prompt, restart prompt, icon buttons, focus rings, speed lines (50% alpha), player trail (30%) | `src/js/game/states/game.js`, `index.html` |
| Black | `#000000` | 2-4px stroke on all in-game text; button backing at 55% alpha | `src/js/game/states/game.js`, `index.html` |
| Yellow | `#ffff00` | High score and combo values; loading tips | `src/js/game/states/game.js`, `load.js` |
| Green | `#00ff00` | Time and distance values; loading dots | `game.js`, `load.js` |
| Orange | `#ff6600` | Drunkness value | `game.js` |
| Magenta | `#ff00ff` | Achievement pop-ups | `game.js` |
| Red | `#ff0000` | GAME OVER, loading bar fill, crash particles | `game.js`, `load.js` |
| Grey / brown tints | `#888888` / `#8b4513` | Flap and dust particles | `game.js` |
| Cream | `#f2ead8` | About page text | `public/about.html` |
| Gold | `#ffcc66` | About page heading and links | `public/about.html` |
| 404 text / link | `#f2f2f2` / `#ffd84a` | 404 page | `public/404.html` |

Each HUD value has its own color (arcade style); labels stay white. The sprites carry the rest of the palette.

## Typography

| Role | Font | Size | Weight | Where |
| --- | --- | --- | --- | --- |
| GAME OVER | monospace | 48px | bold, 4px black stroke | `game.js` |
| Title prompt "Tap or click to start" | monospace | 32px | bold | `splash.js` |
| HUD values, restart prompt | monospace | 24px | bold, 2px stroke | `game.js` (`UI_STYLES`) |
| HUD labels | monospace | 20px | bold, 2px stroke | `game.js` |
| Loading status | monospace | 20px | bold, 3px `#000033` stroke | `load.js` |
| Achievements | monospace | 18px | bold, 2px stroke | `game.js` |
| Loading tips | monospace | 16px | regular | `load.js` |
| About page | system-ui | 18px, h1 2.4rem, h2 1.5rem | default | `public/about.html` (line height 1.6) |
| 404 page | system-ui | 18px | default | `public/404.html` (line height 1.5) |

The title logo, "You're drunk" and loading-card lettering are images in `public/images/splash/` and `public/images/load/`, not fonts. No web fonts are loaded.

## Layout

- Game: fixed 1024x768 logical canvas (`src/js/game/properties.js`); see Responsive behavior for how it scales.
- HUD: top-left column at x=20, rows at y=20/60/100/140; high score at x=250, y=20; achievements centered at (512, 100); game over at (512, 300), restart prompt at (512, 400).
- Loading card (`load.js`): plaque centered; status text at y=660, bar at y=688, tip at y=724, pulsing dots at y=748, all inside the 768px canvas.
- Page controls: a row fixed bottom-right, 12px from the edges (or the safe-area inset), 8px gap.
- About page: one column, max 36rem, padding 3rem top, 4rem bottom.

## Responsive behavior

- **Breakpoints**: none. No `@media` width queries or JS width checks anywhere; the canvas scales and the about page is one fluid column.
- **Canvas scaling**: Phaser CE `ScaleManager.SHOW_ALL` with `pageAlignHorizontally` and `pageAlignVertically` (`src/js/game/states/boot.js`) fits the 1024x768 canvas inside the window without cropping, centered, with navy `#000033` letterbox bars (a 4:3 game: bars top and bottom on a phone held upright, left and right on a wide monitor). `#game` is `100svh` tall and `html, body` are `overflow: hidden` (`index.html`). The renderer is `Phaser.AUTO` at the default resolution of 1, so on a 2x or 3x screen the 1024x768 backing store is stretched by CSS rather than drawn at device pixel ratio.
- **First paint**: until Phaser has scaled the canvas, `splash-main.webp` sits as a fixed `object-fit: contain` poster at `100svh`, so the letterbox matches; boot.js removes it on the first resize callback.
- **Phone (390 px) and 320 px**: the game is a small 4:3 band in the middle of the screen with tall bars; the about page is one column with `max(1rem, env(safe-area-inset-left))` side padding. No sideways scroll on either page at 320, 390 or 1440 px (checked headless, 2026-12-08).
- **Wide (2560 px)**: the canvas grows to the window height (1440px tall, 1920px wide on a 2560x1440 screen) with navy bars at the sides; the about page stays 36rem wide on navy.
- **Touch**: the canvas has `touch-action: none`; a tap anywhere flaps or starts (Phaser `input.onDown`, `src/js/game/states/game.js`, `splash.js`), same as click or spacebar. The page controls are 44x44px, fixed bottom right at `max(12px, env(safe-area-inset-*))`; the full screen button shows only where `document.fullscreenEnabled`. No `(hover: hover)` or `(pointer: coarse)` rules: hover only raises opacity.

## Shapes and depth

Page control buttons: 44x44px, radius 6px, no border, no shadow. About page images: radius 6px. In the canvas, depth comes from the sprites and parallax ground and shop layers; the loading bar is a 4px white outline rectangle 400x20 with a red fill.

## Components

**Page controls** (`index.html` inline style; sound toggle, about link, full screen)

| Variant | Rest | Hover | Pressed | Keyboard focus | Disabled |
| --- | --- | --- | --- | --- | --- |
| Icon button | `rgb(0 0 0 / 0.55)` square, white 22px SVG icon, opacity 0.7 | Opacity 1 | Not styled | Opacity 1 and 3px white outline, 2px offset | n/a (full screen button is `hidden` where unsupported) |

The sound toggle swaps between speaker and speaker-with-X icons (`.is-muted`). Both buttons blur after a click so the spacebar keeps flapping.

**Links** (about, 404): gold underlined; focus 3px white outline on the about page. The about page's closing `.links` row pads each link 0.5rem top and bottom so it is a 44px tap target. Hover not styled. 404 focus not styled beyond the browser default.

**In-game text**: no interactive controls inside the canvas; click, tap or space flaps and restarts.

## Motion

- Title screen: phone, message, title and "You're drunk" appear at 2s, 3s, 4s and 4.5s; the message box shakes (150ms quadratic in-out, repeating). Starting slides everything off left over 1000ms linear.
- Loading card: the red bar fills one step per title-screen file as it arrives (`onFileComplete`); tips fade out and in over 200ms each every 2s; loading dots pulse to 30% alpha over 500ms, looping; checkmarks and underline appear at 0.5s, 1s, 1.5s.
- Game: speed lines and a player trail when moving fast; sake, flap, crash and dust particle bursts (600-1200ms fades); flap tilts the tanuki up. Achievements fade out over 2000ms. GAME OVER fades in over 500ms; the restart prompt pulses to 30% alpha over 800ms sinusoidal, looping.
- Logic steps at a fixed 60 per second so scrolling speed matches on 60Hz and 120Hz screens (`boot.js`).
- Reduced motion: not handled; everything above runs regardless.
- The game pauses when scrolled out of view (`pageControls.js`).

## Do's and don'ts

- Do keep the 1024x768 canvas and `SHOW_ALL` letterboxing; place new in-game elements in those logical pixels.
- Do give in-game text a black stroke so it reads over the sky and sprites.
- Do keep new sprites as lossless WebP in `public/images` (README).
- Do keep embedded play muted until the speaker button is pressed (`pageControls.js`).
- Don't show the canvas before it has been scaled; `boot.js` swaps the poster for it only then.
- Don't let page controls keep focus after a click, or space toggles them instead of flapping.

## Example prompts

1. "Add a new HUD row in `src/js/game/states/game.js` at x=20, y=180: a white bold 20px monospace label with a 2px black stroke (`UI_STYLES.label`) and a value in a new color at bold 24px monospace, matching the other rows."
2. "Add a fourth page-control button to `index.html`: 44x44px, `rgb(0 0 0 / 0.55)` background, radius 6px, white 22px SVG icon, opacity 0.7 rising to 1 on hover and focus, 3px white focus outline. Blur it after a click."
3. "Add an achievement in `game.js` using `showAchievement()`: magenta `#ff00ff` bold 18px monospace, centered at (512, 100), fading out over 2000ms."

## Known gaps

- No reduced-motion handling for any in-game animation, flashing prompt or particles.
- Pressed state of the page controls is not styled; link hover is not styled on the about and 404 pages; the 404 link has no custom focus ring.
- No hover or focus transitions on the page controls (instant opacity change).
- Sprite colors are in the image files and are not listed here.
