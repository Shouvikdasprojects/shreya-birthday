# Step-by-Step Implementation Plan

## Phase 1: Environment Setup & Asset Organization [Completed]
- [x] Create project structure (`shreya-birthday/public`, `shreya-birthday/memory`, `memory/`).
- [x] Locate and extract 11 authentic photos from `C:\Users\hp\OneDrive\Documents\Shouvik Work\prity`.
- [x] Standardize and copy them as `1.jpg` through `11.jpg` inside `public/images/`.
- [x] Create Cloudflare Workers configuration `wrangler.jsonc`.

## Phase 2: Design Architecture & CSS Styling
- [ ] Implement mobile-first CSS architecture with safe area insets (`env(safe-area-inset-top)`, etc.).
- [ ] Design cinematic dark theme: deep obsidian background, burgundy red (`#8b0000`, `#ff2d55`), shimmering gold (`#d4af37`), and glassmorphism.
- [ ] Add SVG film grain & noise overlay, vignette framing, and ambient bokeh/starry floating particles.
- [ ] Implement realistic SVG curved fairy lights with keyframe flicker and glowing gradients.
- [ ] Implement 3D velvet curtain split with gold borders and smooth cubic-bezier transitions.
- [ ] Implement 3D realistic balloon animations with shine highlights and swaying strings.
- [ ] Implement interactive birthday cake with tappable glowing candles.
- [ ] Fix legacy bugs: define `.sparkle-particle` CSS, define `@keyframes flicker`, ensure no duplicate timers, zero horizontal scroll.

## Phase 3: JavaScript Engine & Scene State Machine
- [ ] Construct top-level `CONFIG` object for easy personalization (names, countdown date, captions, secret line, audio paths).
- [ ] Implement Scene Manager with clean transitions and timer cleanup (no memory leaks).
- [ ] Scene 0: IST Timezone countdown gatekeeper with `?preview=1` parameter bypass.
- [ ] Scene 1: Realistic clapperboard sound & animation triggering Web Audio background score.
- [ ] Scene 2: Subtitle-style 3-card typewriter preview slider.
- [ ] Scene 3: Interactive Stage sequence (Lights On -> Balloons Fly -> Open Curtains).
- [ ] Scene 4 & 5: Curtain opening transition & 5-card typewriter dialogue letter.
- [ ] Scene 6: 11-Scenes Filmstrip horizontal reel with Ken Burns zoom, mobile tap lightbox, and swipe navigation.
- [ ] Scene 7: Interactive birthday cake candle extinguishing + canvas confetti cannon.
- [ ] Scene 8: Easter egg 3-tap counter on footer heart.
- [ ] Scene 9: Voice note player with graceful auto-hide on 404.
- [ ] Scene 10: Hollywood-style scrolling end credits with replay button.

## Phase 4: Audio Engine & Fallback
- [ ] Audio manager handling `song/theme.mp3`.
- [ ] Built-in Web Audio API soothing acoustic piano/strings generator fallback so the experience is fully musical even if `theme.mp3` hasn't been placed yet.
- [ ] Floating sound toggle with animated audio visualizer equalizer bars.

## Phase 5: Verification & Local Live Server
- [ ] Test on mobile viewports (iPhone SE / 375px width, modern Android/iOS).
- [ ] Launch local server so user can test and view immediately.
- [ ] Document Cloudflare deployment instructions (`npx wrangler deploy`).
