# 🎬 Shreya - The 20th Chapter | Cinematic Birthday Surprise

A premium, cinematic, mobile-first birthday surprise web application crafted for **Shreya (Shreyashree)** for her 20th birthday (29 November 2026). Styled like a dramatic romantic movie where Shreya is the starring heroine.

---

## 📁 Exact Folder Structure

```
shreya-birthday/
├─ wrangler.jsonc
├─ README.md
├─ memory/
│  ├─ PROJECT_PLAN.md
│  ├─ USER_SPECIFICATIONS.md
│  └─ CHANGELOG.md
└─ public/
   ├─ index.html
   ├─ style.css
   ├─ script.js
   ├─ images/
   │  ├─ 1.jpg
   │  ├─ 2.jpg
   │  ├─ 3.jpg
   │  ├─ 4.jpg
   │  ├─ 5.jpg
   │  ├─ 6.jpg
   │  ├─ 7.jpg
   │  ├─ 8.jpg
   │  ├─ 9.jpg
   │  ├─ 10.jpg
   │  └─ 11.jpg
   └─ song/
      ├─ README.txt
      ├─ theme.mp3       (Place your MP3 here - fallback acoustic synth active if missing)
      └─ voice-note.mp3  (Optional personal audio note)
```

---

## ⚡ How to Test Locally

### Option 1: Preview without waiting for countdown
Open the website with the `?preview=1` flag to bypass the 29 November 2026 premiere countdown:
```
http://localhost:8080/?preview=1
```

### Option 2: Run local HTTP server using PowerShell / Python / Node
In your terminal, navigate to `shreya-birthday/public`:
```bash
cd "c:\Users\hp\Downloads\Happy Birthday Project\shreya-birthday\public"
python -m http.server 8080
```
Then open `http://localhost:8080/?preview=1` in your browser.

---

## 🚀 How to Deploy to Cloudflare Workers

The project is pre-configured with `wrangler.jsonc` using Cloudflare's Static Assets feature:

```jsonc
{
  "name": "shreya-birthday",
  "compatibility_date": "2026-11-01",
  "assets": { "directory": "./public" }
}
```

### Deployment Steps:
1. Open PowerShell or Terminal in the `shreya-birthday` directory:
   ```bash
   cd "c:\Users\hp\Downloads\Happy Birthday Project\shreya-birthday"
   ```

2. Login to your Cloudflare account (only needed once):
   ```bash
   npx wrangler login
   ```

3. Deploy the project live:
   ```bash
   npx wrangler deploy
   ```

Cloudflare will give you an instant `*.workers.dev` live URL to share with Shreya!

---

## 🎭 Cinematic Journey Overview
1. **Scene 0 (Countdown)**: Automatic lock until 29 Nov 2026 00:00 IST (bypassable via `?preview=1`).
2. **Scene 1 (Clapperboard)**: Movie slate snaps shut & movie poster reveals with sound.
3. **Scene 2 (Message Slider)**: Subtitle-style typewriter cards.
4. **Scene 3 (Stage Setup)**: Fairy lights turn on & flicker, 3D balloons float upwards.
5. **Scene 4 (Curtain Reveal)**: Velvet theater curtains open smoothly.
6. **Scene 5 (The Letter)**: 5 dialogue cards delivering your heartfelt letter.
7. **Scene 6 (11 Scenes Gallery)**: Horizontal filmstrip with polaroid cards, Ken Burns zoom, and fullscreen lightbox.
8. **Scene 7 (Birthday Cake)**: Interactive candles you can tap to blow out + 60fps confetti cannon.
9. **Scene 8 (Easter Egg)**: Tap the heart icon in the footer 3 times to reveal the secret director's cut message.
10. **Scene 9 (Voice Note)**: Dedicated audio note player (auto-hidden if file is absent).
11. **Scene 10 (Credits Roll)**: Hollywood-style scrolling end credits with Replay button.
