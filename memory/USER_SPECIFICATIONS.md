# Project Specifications: Shreya's 20th Birthday Surprise

## 1. Recipient Profile
- **Heroine / Friend Name**: Shreya
- **Full Name**: Shreyashree
- **Milestone Age**: 20th Birthday
- **Date & Time of Premiere**: 29 November 2026, 00:00:00 (Asia/Kolkata timezone, UTC+05:30)
- **Persona / Personality**: Passionate drama lover (K-Drama / Bollywood / Bengali / Rom-Com vibes). The site is themed as a cinematic romantic-drama masterpiece where she is the starring lead.
- **Creator / Best Supporting Friend**: Shouvik

## 2. Technical Requirements
- **Architecture**: Plain static site, zero-build dependency.
  - `wrangler.jsonc` (configured for Cloudflare Workers static assets with `./public`).
  - `public/index.html`
  - `public/style.css`
  - `public/script.js`
  - `public/images/1.jpg` ... `11.jpg` (11 authentic photos sourced from `prity` directory)
  - `public/song/theme.mp3` (cinematic background audio + Web Audio API synthesizer fallback)
  - `public/song/voice-note.mp3` (optional voice note)
- **Viewport & Performance**:
  - Mobile-first optimization with full `viewport-fit=cover` and safe area insets padding.
  - Smooth 60fps animations.
  - Strictly no external hotlinked images (local high-res images).
  - Web fonts: Playfair Display, Dancing Script, Montserrat.
  - Lazy loading for gallery images (`loading="lazy"`).
  - Respect `prefers-reduced-motion`.
  - Zero layout shift, no accidental horizontal scrolling.
  - Proper timer cleanup on scene exit to prevent duplicate `setInterval` runs or memory leaks.

## 3. Cinematic Scenes Flow
- **Scene 0: Countdown Gatekeeper**:
  - Before 29 Nov 2026 00:00 IST: "Not yet... the movie premieres soon" with live countdown.
  - `?preview=1` query parameter overrides countdown for testing & review.
  - Upon unlock: Golden "Play Premiere" button.
- **Scene 1: Clapperboard Intro**:
  - Interactive clapperboard animation snapping shut.
  - Dramatic title card: *"SHREYA - The 20th Chapter"* | *"A story told in 11 scenes"*.
  - Unlocks / starts background music on first tap.
- **Scene 2: Message Slider**:
  - Subtitle-styled cinematic cards with typewriter typing effect:
    1. *"It's your special day"*
    2. *"Have a look at it, Madam Jii"*
    3. *"Ready for your surprise?"*
- **Scene 3: Stage Setup**:
  - Step 1: *"💡 Turn on the lights"* -> glowing fairy lights along SVG string.
  - Step 2: *"🎈 Fly balloons"* -> 3D gradient balloons float with swaying strings.
  - Step 3: *"✨ Open the curtains"*.
- **Scene 4: Velvet Curtain Reveal**:
  - Red royal velvet curtains with gold border slide open in 3D perspective.
- **Scene 5: The Letter**:
  - Delivered across 5 subtitle-styled dialogue cards with typewriter effect:
    - Card 1: Opening & Milestone appreciation.
    - Card 2: Deep connection beyond ordinary friendship.
    - Card 3: Sharing vulnerabilities, insecurities, and trust.
    - Card 4: Overcoming rough patches & remaining #1 priority.
    - Card 5: Warm birthday prayers & cheering her on.
- **Scene 6: 11 Scenes Gallery**:
  - Horizontal film-strip / polaroid swipe.
  - 11 genuine photos with Drama titles and witty captions configured in `CONFIG.scenes`.
  - Subtle Ken Burns pan/zoom effect.
  - Full-screen lightbox modal with swipe and tap navigation.
- **Scene 7: Cake & Candle Moment**:
  - 3D interactive Birthday Cake with glowing candles.
  - Tap-to-blow-out candles.
  - Confetti burst celebration banner when all candles are blown out.
- **Scene 8: Secret Easter Egg**:
  - Tapping the footer heart 3 times triggers a secret dialogue modal.
- **Scene 9: Voice Note (Optional)**:
  - Audio player for `song/voice-note.mp3` labeled *"A little something from me"*.
  - Automatically hidden if file is missing.
- **Scene 10: Credits Roll & Replay**:
  - Scrolling film credits (Starring Shreya, Best Supporting Friend, Directed by Life, etc.).
  - Replay button to experience the magic again.
