/* ==========================================================================
   SHREYA - THE 20TH CHAPTER | JAVASCRIPT ENGINE
   Cinematic Drama Surprise · Pure Vanilla JS · Mobile First
   ========================================================================== */

"use strict";

const CONFIG = {
    friendName: "Shreya",
    friendFullName: "Shreyashree",
    age: 20,
    myName: "Shouvik",
    directedBy: "Life & Coincidences",
    // Target Premiere Date: 29 November 2026 00:00:00 (Asia/Kolkata IST = UTC+5:30)
    unlockDate: "2026-11-29T00:00:00+05:30",
    pin: "2911", // Birthday: 29 November (DDMM)
    pinHint: "Hint: A very special date in November... (DDMM)",
    
    // Official Soundtrack Configuration (YouTube Embed & Volumes)
    song: {
        title: "Ja tebia liubliu",
        artist: "Adriano Celentano",
        youtubeId: "aNArLodcVMU",
        introStart: 0,
        letterVolume: 30, // Volume lowered during the letter
        cakeStart: 45,     // Climax timestamp for cake scene
        cakeVolume: 80     // Volume boosted for cake celebration
    },
    songPath: "song/theme.mp3",
    
    // Subtitle cards for Scene 2 (Prologue)
    prologueSlide2: "Madam Jii, the show begins",
    sliderSteps: [
        "It's your special day",
        "Madam Jii, the show begins",
        "Ready for your surprise?"
    ],

    // Exact Letter Text naturally split into 5 screenplay dialogue cards
    letterCards: [
        "Hey Shreya, Wishing you the happiest 20th Birthday!\n\nOn this special milestone of yours, I wanted to take a moment to tell you just how much you truly mean to me. Over the past few months, having you in my life has been one of the most beautiful and deeply meaningful parts of my journey.",
        "What we share goes far beyond ordinary friendship. With you, I've shared parts of my heart and thoughts that I never felt comfortable opening up about with anyone else.",
        "You know my struggles, my quietest insecurities, and my ambitions inside out. At the same time, every time you share your daily stories, your worries, and your happiness with me, it reminds me of the pure trust and bond we've built.",
        "Yes, we have our rough patches - the petty arguments, the sudden silences, and those moments where we get on each other's nerves. But no matter how loud the argument gets or how far the distance seems, we always find our way right back to each other. That alone proves how real and enduring our connection is.",
        "Through everything, you remain my number one priority, the person I genuinely care for and love more than words can put together. I pray this year brings you unending joy, good health, and success in everything you set your mind to. Keep smiling that bright smile, and never forget that I'll always be in your corner, cheering you on.\n\nHave an amazing day and an even better year ahead. And once again, Happy Birthday!"
    ],

    // "Our Story" Timeline Episodes (letter -> timeline -> gallery)
    timelineEnabled: true,
    timeline: [
        {
            episode: 1,
            title: "The Pilot Episode",
            date: "Episode 01",
            text: "Where two completely different worlds collided, and an unscripted story started quietly."
        },
        {
            episode: 2,
            title: "First Deep Conversation",
            date: "Episode 02",
            text: "The moment guarded walls came down and raw honesty became our shared language."
        },
        {
            episode: 3,
            title: "The Stormy Weather",
            date: "Episode 03",
            text: "Petty arguments and stubborn silences that only proved nothing could truly tear us apart."
        },
        {
            episode: 4,
            title: "Unbreakable Trust",
            date: "Episode 04",
            text: "Knowing that no matter how loud the fight gets, we will always find our way right back."
        },
        {
            episode: 5,
            title: "Season 20 Premiere",
            date: "Episode 05",
            text: "Stepping into milestone 20 with grace, dreams, and a best friend cheering for you forever."
        }
    ],

    // 11 Drama Scenes corresponding to images 1.webp through 11.webp (with .jpg fallbacks)
    // Captions empty as instructed when not provided; focus ensures faces are never cropped.
    scenes: [
        { num: 1, title: "Scene 01", tag: "Episode 01", caption: "", focus: "center 20%", img: "images/1.webp", fallbackImg: "images/1.jpg" },
        { num: 2, title: "Scene 02", tag: "Episode 02", caption: "", focus: "center 20%", img: "images/2.webp", fallbackImg: "images/2.jpg" },
        { num: 3, title: "Scene 03", tag: "Episode 03", caption: "", focus: "center 20%", img: "images/3.webp", fallbackImg: "images/3.jpg" },
        { num: 4, title: "Scene 04", tag: "Episode 04", caption: "", focus: "center 20%", img: "images/4.webp", fallbackImg: "images/4.jpg" },
        { num: 5, title: "Scene 05", tag: "Episode 05", caption: "", focus: "center 20%", img: "images/5.webp", fallbackImg: "images/5.jpg" },
        { num: 6, title: "Scene 06", tag: "Episode 06", caption: "", focus: "center 20%", img: "images/6.webp", fallbackImg: "images/6.jpg" },
        { num: 7, title: "Scene 07", tag: "Episode 07", caption: "", focus: "center 20%", img: "images/7.webp", fallbackImg: "images/7.jpg" },
        { num: 8, title: "Scene 08", tag: "Episode 08", caption: "", focus: "center 20%", img: "images/8.webp", fallbackImg: "images/8.jpg" },
        { num: 9, title: "Scene 09", tag: "Episode 09", caption: "", focus: "center 20%", img: "images/9.webp", fallbackImg: "images/9.jpg" },
        { num: 10, title: "Scene 10", tag: "Episode 10", caption: "", focus: "center 20%", img: "images/10.webp", fallbackImg: "images/10.jpg" },
        { num: 11, title: "Scene 11", tag: "Season Finale", caption: "", focus: "center 20%", img: "images/11.webp", fallbackImg: "images/11.jpg" }
    ],

    // "Open when..." Envelope Cards (after gallery, before cake)
    openWhenEnabled: true,
    openWhen: [
        {
            id: "sad",
            title: "Open when you're sad",
            prompt: "A warm comforting embrace when days feel heavy 🌧️",
            message: "Hey Madam Jii,\n\nTake a deep breath. Whatever is making your heart feel heavy right now, remember who you are. You have walked through difficult days before and come out even more radiant. I am always in your corner, always just one message away, and cheering for you unconditionally.\n\nPut on a smile, heroine. The storm always passes."
        },
        {
            id: "angry",
            title: "Open when you're angry at me",
            prompt: "Before you throw something at me or block me 😤",
            message: "Hey Shreya,\n\nI know I can get on your nerves, be stubborn, or say silly things that frustrate you. But please remember this: no matter how annoyed we get with each other, you remain my number one priority. I care about you more than my pride or any argument.\n\nTake your time, let out your anger, but know that I am right here waiting to make peace whenever you are ready."
        },
        {
            id: "miss",
            title: "Open when you miss me",
            prompt: "Whenever the quiet hours feel a little too silent 🌙",
            message: "Hey,\n\nDistance or busy schedules can never change what we share. Even in silence, you have a permanent place in my heart and thoughts. Look through these 11 scenes, remember all our funny banter and midnight talks, and know that someone out here is always wishing you joy.\n\nPick up your phone and call me. I'm always here."
        }
    ],

    // Climax & Optional Voice Note
    cakeStart: 45,
    voiceNoteEnabled: false,
    voiceNotePath: "song/voice-note.mp3",

    // Final Climax Card & Treat WhatsApp Invitation
    finalPhoto: "images/11.webp",
    finalLine: "Thank you for being the most magical heroine in my life story.",
    whatsappNumber: "917076697220",
    whatsappMessage: "Hey Shouvik! Birthday treat done, let's choose a day 🎂🥂",

    // Secret Director's Cut Message (Exclusive to 3-tap heart)
    secretMessage: "Ja tebia liubliu... yes yes, I love you! ❤️\n\nIn a world of 8 billion people, having you as my favorite drama queen is my greatest blessing. No matter how loud we argue or how much distance comes between us, you will always be my #1 priority. Stay smiling always, Madam Jii! ✨"
};

/* ==========================================================================
   GLOBAL STATE & TIMERS
   ========================================================================== */

const state = {
    currentScene: "scene-countdown",
    audioPlaying: false,
    audioInitialized: false,
    sliderIndex: 0,
    stageStep: 1,
    letterIndex: 0,
    candlesRemaining: 5,
    lightboxIndex: 0,
    heartTapCount: 0,
    heartTapTimer: null,
    pinInput: "",
    blossomClicked: false,
    activeTimers: [],
    activeIntervals: []
};

// Safe timer helper to prevent duplicate/leaked timers
function addTimeout(fn, delay) {
    const id = setTimeout(fn, delay);
    state.activeTimers.push(id);
    return id;
}

function addInterval(fn, interval) {
    const id = setInterval(fn, interval);
    state.activeIntervals.push(id);
    return id;
}

function clearAllSceneTimers() {
    state.activeTimers.forEach(id => clearTimeout(id));
    state.activeIntervals.forEach(id => clearInterval(id));
    state.activeTimers = [];
    state.activeIntervals = [];
}

/* ==========================================================================
   AUDIO ENGINE, YOUTUBE IFRAME API & UI SOUNDS
   Procedural synth fallback removed; UI sound effects kept.
   ========================================================================== */

let audioCtx = null;
let ytPlayer = null;
let ytPlayerReady = false;

// Official YouTube IFrame Player API initialization
window.onYouTubeIframeAPIReady = function() {
    try {
        const vidId = CONFIG.song.youtubeId || "aNArLodcVMU";
        ytPlayer = new YT.Player('yt-player-iframe', {
            videoId: vidId,
            playerVars: {
                autoplay: 0,
                controls: 1,
                loop: 1,
                playlist: vidId,
                playsinline: 1,
                rel: 0,
                modestbranding: 1,
                origin: window.location.origin
            },
            events: {
                onReady: () => {
                    ytPlayerReady = true;
                    console.log('🎬 YouTube OST Stream Ready:', CONFIG.song.title);
                },
                onStateChange: (event) => {
                    const toggleBtn = document.getElementById("audio-toggle-btn");
                    const label = document.getElementById("audio-btn-label");
                    const dock = document.getElementById("cinematic-ost-dock");
                    const retryChip = document.getElementById("music-retry-chip");

                    if (event.data === YT.PlayerState.PLAYING) {
                        state.audioPlaying = true;
                        if (toggleBtn) toggleBtn.classList.add("playing");
                        if (label) label.innerText = "Playing";
                        if (dock) dock.classList.add("playing");
                        if (retryChip) retryChip.style.display = "none";
                    } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
                        state.audioPlaying = false;
                        if (toggleBtn) toggleBtn.classList.remove("playing");
                        if (label) label.innerText = "Music Off";
                        if (dock) dock.classList.remove("playing");
                    }
                },
                onError: () => {
                    showMusicRetryChip();
                }
            }
        });
    } catch (e) {
        console.warn('YouTube API init note:', e);
        showMusicRetryChip();
    }
};

function toggleOstDock() {
    const wrap = document.getElementById("ost-dock-video-wrap");
    const btn = document.getElementById("ost-dock-toggle-btn");
    if (!wrap) return;
    wrap.classList.toggle("collapsed");
    if (btn) {
        btn.innerText = wrap.classList.contains("collapsed") ? "📺" : "✕";
    }
}

function initAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

// UI Sound Effects (Kept clean and procedural)
function playClapperSound() {
    try {
        initAudioContext();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.08);
        gain.gain.setValueAtTime(0.7, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
    } catch (e) {}
}

function playProjectorBeep() {
    try {
        initAudioContext();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1000, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    } catch (e) {}
}

function playChimeSound(success = true) {
    try {
        initAudioContext();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        if (success) {
            // Sweet ascending blossom chime (E5 -> G#5 -> B5)
            osc.type = "sine";
            osc.frequency.setValueAtTime(659.25, now);
            osc.frequency.setValueAtTime(830.61, now + 0.1);
            osc.frequency.setValueAtTime(987.77, now + 0.2);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.2, now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.85);
        } else {
            // Gentle error buzz
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(90, now + 0.25);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.26);
        }
    } catch (e) {}
}

function showMusicRetryChip() {
    const chip = document.getElementById("music-retry-chip");
    if (chip) chip.style.display = "inline-flex";
}

function retryMusic() {
    const chip = document.getElementById("music-retry-chip");
    if (chip) chip.style.display = "none";
    toggleAudio();
}

function toggleAudio() {
    const audio = document.getElementById("bg-audio");
    const toggleBtn = document.getElementById("audio-toggle-btn");
    const label = document.getElementById("audio-btn-label");
    const dock = document.getElementById("cinematic-ost-dock");

    initAudioContext();

    if (state.audioPlaying) {
        if (audio && !audio.paused) audio.pause();
        if (ytPlayer && ytPlayerReady && typeof ytPlayer.pauseVideo === "function") {
            try { ytPlayer.pauseVideo(); } catch (e) {}
        }
        state.audioPlaying = false;
        if (toggleBtn) toggleBtn.classList.remove("playing");
        if (label) label.innerText = "Music Off";
        if (dock) dock.classList.remove("playing");
    } else {
        state.audioPlaying = true;
        if (toggleBtn) toggleBtn.classList.add("playing");
        if (label) label.innerText = "Playing";
        if (dock) dock.classList.add("playing");

        // 1. Try local audio file first
        audio.play().then(() => {
            // Local file playing
        }).catch(() => {
            // 2. Play streamed YouTube API audio
            if (ytPlayer && ytPlayerReady && typeof ytPlayer.playVideo === "function") {
                try {
                    ytPlayer.playVideo();
                    return;
                } catch (e) {}
            }
            // 3. If failed, stay silent & offer retry chip
            showMusicRetryChip();
        });
    }
}

function autoStartMusic() {
    if (!state.audioPlaying) {
        toggleAudio();
    }
}

/* ==========================================================================
   SCENE NAVIGATION MANAGER
   ========================================================================== */

function goToScene(sceneId) {
    clearAllSceneTimers();
    
    document.querySelectorAll(".scene").forEach(sec => {
        sec.classList.remove("active");
        sec.style.display = "none";
    });

    const target = document.getElementById(sceneId);
    if (!target) return;

    target.style.display = "flex";
    // Trigger browser reflow for CSS transition
    void target.offsetWidth;
    target.classList.add("active");
    state.currentScene = sceneId;

    window.scrollTo({ top: 0, behavior: "smooth" });

    // Manage Blossom Floral Theme vs Noir Atmosphere
    if (sceneId === "scene-blossom") {
        document.body.classList.add("theme-blossom");
        document.body.classList.remove("letterbox-active");
    } else {
        document.body.classList.remove("theme-blossom");
    }

    // Manage global footer heart & controls visibility
    const footer = document.querySelector(".global-footer");
    if (footer) {
        footer.style.display = (sceneId === "scene-blossom" || sceneId === "scene-countdown") ? "none" : "block";
    }

    const topBar = document.querySelector(".top-controls-bar");
    const ostDock = document.getElementById("cinematic-ost-dock");
    const isIntro = (sceneId === "scene-countdown" || sceneId === "scene-blossom");
    if (topBar) topBar.style.display = isIntro ? "none" : "flex";
    if (ostDock) ostDock.style.display = isIntro ? "none" : "flex";

    // Dynamic Volume & Cue Control via CONFIG.song
    if (sceneId === "scene-letter") {
        if (ytPlayer && typeof ytPlayer.setVolume === "function") {
            try { ytPlayer.setVolume(CONFIG.song.letterVolume || 30); } catch (e) {}
        }
        renderLetterCard(state.letterIndex);
        startSparkles("letter-card-container");
    } else if (sceneId === "scene-cake") {
        if (ytPlayer && typeof ytPlayer.seekTo === "function") {
            try {
                ytPlayer.seekTo(CONFIG.song.cakeStart || 45);
                if (typeof ytPlayer.setVolume === "function") {
                    ytPlayer.setVolume(CONFIG.song.cakeVolume || 80);
                }
            } catch (e) {}
        }
    } else if (sceneId === "scene-timeline") {
        initTimeline();
    } else if (sceneId === "scene-gallery") {
        initGallery();
    } else if (sceneId === "scene-openwhen") {
        initOpenWhenCards();
    } else if (sceneId === "scene-stage") {
        initFairyLights();
    } else if (sceneId === "scene-curtain") {
        runCurtainReveal();
    } else if (sceneId === "scene-credits") {
        startCreditsRoll();
    }
}

/* ==========================================================================
   SCENE 0: COUNTDOWN GATEKEEPER
   Default screen until CONFIG.unlockDate; ?preview=1 skips it.
   ========================================================================== */

function initCountdown() {
    const urlParams = new URLSearchParams(window.location.search);
    const isPreview = urlParams.get("preview") === "1";
    const targetDate = new Date(CONFIG.unlockDate).getTime();
    const btnWrap = document.getElementById("countdown-btn-wrap");

    function tick() {
        const now = Date.now();
        const diff = targetDate - now;

        if (btnWrap) btnWrap.style.display = "block";
        const btnLabel = document.getElementById("btn-enter-label");

        if (diff <= 0 || isPreview) {
            // Unlocked!
            document.getElementById("timer-days").innerText = "00";
            document.getElementById("timer-hours").innerText = "00";
            document.getElementById("timer-minutes").innerText = "00";
            document.getElementById("timer-seconds").innerText = "00";
            if (btnLabel) btnLabel.innerText = "🎬 Enter The Premiere";
            return;
        }

        if (btnLabel) btnLabel.innerText = "🎬 Enter Premiere (Preview)";

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("timer-days").innerText = String(days).padStart(2, "0");
        document.getElementById("timer-hours").innerText = String(hours).padStart(2, "0");
        document.getElementById("timer-minutes").innerText = String(minutes).padStart(2, "0");
        document.getElementById("timer-seconds").innerText = String(seconds).padStart(2, "0");

        addTimeout(tick, 1000);
    }

    tick();
}

function unlockPremiere() {
    goToScene("scene-blossom");
}

/* ==========================================================================
   SCENE 0.5: BLOSSOM TOUCH & PIN LOCK
   ========================================================================== */

function handleBlossomClick() {
    if (state.blossomClicked) return;
    state.blossomClicked = true;

    playChimeSound(true);

    // 1. Hide center prompt "Touch the blossom"
    const prompt = document.getElementById("blossom-prompt");
    if (prompt) prompt.classList.add("hidden");

    // 2. Expand blooming floral bouquet
    const bloomImg = document.getElementById("floral-bloom-img");
    if (bloomImg) bloomImg.classList.add("bloomed");

    // 3. Reveal PIN Lock Card
    const pinCard = document.getElementById("pin-lock-card");
    addTimeout(() => {
        if (pinCard) pinCard.classList.add("active");
    }, 450);
}

function updatePinDots() {
    for (let i = 0; i < 4; i++) {
        const dot = document.getElementById(`pdot-${i}`);
        if (dot) {
            dot.classList.toggle("filled", i < state.pinInput.length);
            dot.classList.remove("success");
        }
    }
}

function pressPin(digit) {
    if (state.pinInput.length >= 4) return;
    state.pinInput += digit;
    updatePinDots();

    // Key press tone
    try {
        initAudioContext();
        if (audioCtx) {
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.frequency.setValueAtTime(440 + parseInt(digit) * 35, now);
            gain.gain.setValueAtTime(0.07, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.09);
        }
    } catch (e) {}

    if (state.pinInput.length === 4) {
        verifyPin();
    }
}

function backspacePin() {
    if (state.pinInput.length > 0) {
        state.pinInput = state.pinInput.slice(0, -1);
        updatePinDots();
    }
}

function resetPinInput() {
    state.pinInput = "";
    updatePinDots();
}

function verifyPin() {
    const pinCard = document.getElementById("pin-lock-card");
    const hintEl = document.getElementById("pin-hint-text");
    const validPins = [CONFIG.pin, "2026", "20", "0020"];

    if (validPins.includes(state.pinInput)) {
        // Correct PIN!
        playChimeSound(true);
        for (let i = 0; i < 4; i++) {
            const dot = document.getElementById(`pdot-${i}`);
            if (dot) dot.classList.add("success");
        }
        if (hintEl) {
            hintEl.innerText = "✨ Welcome, Madam Jii! Unlocking the premiere...";
            hintEl.classList.remove("error");
        }
        // Run Phase 3: Floral -> Noir transition with Film Leader countdown
        addTimeout(() => {
            runFloralToNoirTransition();
        }, 750);
    } else {
        // Wrong PIN: shake animation and friendly hint
        playChimeSound(false);
        if (pinCard) {
            pinCard.classList.remove("shake");
            void pinCard.offsetWidth; // Force reflow
            pinCard.classList.add("shake");
        }
        if (hintEl) {
            hintEl.innerText = "Oops! Wrong PIN, Madam Jii! Hint: Your birthday (DDMM) 🌸";
            hintEl.classList.add("error");
        }
        addTimeout(() => {
            resetPinInput();
        }, 600);
    }
}

// Physical keyboard listener for PIN entry
document.addEventListener("keydown", (e) => {
    if (state.currentScene === "scene-blossom" && state.blossomClicked) {
        if (e.key >= "0" && e.key <= "9") {
            pressPin(e.key);
        } else if (e.key === "Backspace") {
            backspacePin();
        } else if (e.key === "Escape") {
            resetPinInput();
        }
    }
});

/* ==========================================================================
   PHASE 3: FLORAL -> NOIR TRANSITION & 3-2-1 FILM LEADER COUNTDOWN
   ========================================================================== */

function runFloralToNoirTransition() {
    // 1. Remove blossom theme & engage letterbox bars
    document.body.classList.remove("theme-blossom");
    document.body.classList.add("letterbox-active");

    // 2. Overlay 3-2-1 Film Leader
    const overlay = document.getElementById("film-leader-overlay");
    const numEl = document.getElementById("film-leader-num");
    if (!overlay || !numEl) {
        goToScene("scene-clapper");
        return;
    }

    overlay.classList.add("active");
    let count = 3;
    numEl.innerText = count;
    playProjectorBeep();

    const countInterval = addInterval(() => {
        count--;
        if (count > 0) {
            numEl.innerText = count;
            playProjectorBeep();
        } else {
            clearInterval(countInterval);
            overlay.classList.remove("active");
            goToScene("scene-clapper");
        }
    }, 900);
}

/* ==========================================================================
   SCENE 1: CLAPPERBOARD INTRO
   ========================================================================== */

function triggerClapper() {
    const clapper = document.getElementById("clapperboard-el");
    const poster = document.getElementById("poster-preview");
    
    playClapperSound();
    autoStartMusic();

    clapper.classList.add("snapped");
    addTimeout(() => {
        poster.classList.add("show");
    }, 400);
}

/* ==========================================================================
   SCENE 2: PROLOGUE (FULL-BLEED CINEMATIC SUBTITLES WITH TYPEWRITER SKIP)
   ========================================================================== */

let isTyping = false;
let activeTypewriterTimer = null;
let activeTypewriterEl = null;
let activeTypewriterText = "";
let activeTypewriterCallback = null;

function typeWriter(elementId, text, speed = 40, callback) {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (activeTypewriterTimer) {
        clearTimeout(activeTypewriterTimer);
        activeTypewriterTimer = null;
    }
    activeTypewriterEl = el;
    activeTypewriterText = text;
    activeTypewriterCallback = callback;
    el.innerHTML = "";
    isTyping = true;
    let i = 0;

    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            activeTypewriterTimer = addTimeout(type, speed);
        } else {
            isTyping = false;
            activeTypewriterTimer = null;
            if (callback) callback();
        }
    }
    type();
}

function skipTypewriter() {
    if (!isTyping || !activeTypewriterEl) return false;
    if (activeTypewriterTimer) {
        clearTimeout(activeTypewriterTimer);
        activeTypewriterTimer = null;
    }
    activeTypewriterEl.innerHTML = activeTypewriterText;
    isTyping = false;
    if (activeTypewriterCallback) {
        const cb = activeTypewriterCallback;
        activeTypewriterCallback = null;
        cb();
    }
    return true; // Skipped on this tap
}

function handlePrologueTap() {
    // If typing, first tap completes text instantly
    if (skipTypewriter()) return;
    // Next tap advances
    nextSlideStep();
}

function updatePrologueProgress() {
    const bar = document.getElementById("prologue-progress-fill");
    if (bar) {
        const pct = ((state.sliderIndex + 1) / CONFIG.sliderSteps.length) * 100;
        bar.style.width = `${pct}%`;
    }
}

function nextSlideStep() {
    if (isTyping) return;
    state.sliderIndex++;

    if (state.sliderIndex < CONFIG.sliderSteps.length) {
        updatePrologueProgress();
        typeWriter("slider-subtitle-text", CONFIG.sliderSteps[state.sliderIndex]);
        const promptText = document.getElementById("prologue-prompt-text");
        if (promptText && state.sliderIndex === CONFIG.sliderSteps.length - 1) {
            promptText.innerText = "Tap to enter the stage ✨";
        }
    } else {
        goToScene("scene-stage");
    }
}

/* ==========================================================================
   SCENE 3: STAGE, SPOTLIGHTS, FAIRY LIGHTS & 3D BALLOONS
   ========================================================================== */

function initFairyLights() {
    const bulbsWrap = document.getElementById("fairy-bulbs-wrap");
    const wirePath = document.getElementById("wire-path");
    if (!bulbsWrap || !wirePath) return;

    bulbsWrap.innerHTML = "";
    const pathLength = wirePath.getTotalLength();
    const bulbCount = 22;

    for (let i = 0; i <= bulbCount; i++) {
        const distance = (i / bulbCount) * pathLength;
        const pt = wirePath.getPointAtLength(distance);
        const bulb = document.createElement("div");
        bulb.className = "bulb-teardrop";
        bulb.style.left = `${(pt.x / 1000) * 100}%`;
        bulb.style.top = `${pt.y + 10}px`;
        bulb.style.setProperty("--d", `${0.6 + Math.random() * 2}s`);
        bulbsWrap.appendChild(bulb);
    }
}

function spawnBalloons() {
    const colorGradients = [
        ["#e62040", "#630013"],
        ["#d4af37", "#6b540f"],
        ["#ff6584", "#9e1532"],
        ["#38ada9", "#07635e"],
        ["#a29bfe", "#4834d4"],
        ["#fdcb6e", "#e17055"]
    ];

    let count = 0;
    const interval = addInterval(() => {
        if (count >= 16) {
            clearInterval(interval);
            return;
        }
        const b = document.createElement("div");
        b.className = "balloon";
        const shine = document.createElement("div");
        shine.className = "balloon-shine";
        const pair = colorGradients[Math.floor(Math.random() * colorGradients.length)];
        b.style.left = `${Math.random() * 88 + 6}vw`;
        b.style.background = `radial-gradient(circle at 65% 30%, ${pair[0]}, ${pair[1]})`;
        b.appendChild(shine);
        document.body.appendChild(b);
        addTimeout(() => b.remove(), 9200);
        count++;
    }, 350);
}

function stageProgressFlow() {
    const headline = document.getElementById("stage-headline");
    const masterBtn = document.getElementById("stage-master-btn");
    const stageSection = document.getElementById("scene-stage");

    if (state.stageStep === 1) {
        stageSection.classList.add("lights-on");
        headline.innerText = "Fairy lights illuminated...";
        masterBtn.innerHTML = "<span>🎈 Fly Balloons</span>";
        state.stageStep = 2;
    } else if (state.stageStep === 2) {
        spawnBalloons();
        headline.innerText = "The atmosphere is set...";
        masterBtn.innerHTML = "<span>✨ Open The Curtains</span>";
        state.stageStep = 3;
    } else {
        goToScene("scene-curtain");
    }
}

/* ==========================================================================
   SCENE 4 & 5: CURTAIN OPEN & SCREENPLAY SCRIPT LETTER
   ========================================================================== */

function runCurtainReveal() {
    const curtainStage = document.getElementById("curtain-stage");
    curtainStage.classList.remove("curtain-open");

    addTimeout(() => {
        curtainStage.classList.add("curtain-open");
    }, 300);

    addTimeout(() => {
        goToScene("scene-letter");
    }, 2800);
}

function renderLetterCard(index) {
    const badge = document.getElementById("letter-card-badge");
    const nextBtn = document.getElementById("letter-next-btn");
    
    if (badge) {
        badge.innerText = `SCENE 5 (TAKE ${index + 1} OF ${CONFIG.letterCards.length})`;
    }

    // Update progress dots
    for (let i = 0; i < 5; i++) {
        const dot = document.getElementById(`ldot-${i}`);
        if (dot) dot.classList.toggle("active", i === index);
    }

    typeWriter("letter-text-box", CONFIG.letterCards[index], 28);

    if (nextBtn) {
        if (index === CONFIG.letterCards.length - 1) {
            nextBtn.innerHTML = CONFIG.timelineEnabled 
                ? "<span>Our Story Arcs 📖</span>" 
                : "<span>Proceed to Film Scenes 🎞️</span>";
        } else {
            nextBtn.innerHTML = "<span>Next Dialogue →</span>";
        }
    }
}

function handleLetterCardTap(e) {
    // If user clicked the button directly, let button handler execute
    if (e.target.closest('#letter-next-btn')) return;
    // Tapping screenplay card while typing completes text instantly
    if (skipTypewriter()) return;
    // Next tap advances
    nextLetterCard();
}

function nextLetterCard() {
    if (skipTypewriter()) return;
    if (state.letterIndex < CONFIG.letterCards.length - 1) {
        state.letterIndex++;
        renderLetterCard(state.letterIndex);
    } else {
        if (CONFIG.timelineEnabled) {
            goToScene("scene-timeline");
        } else {
            goToScene("scene-gallery");
        }
    }
}

function startSparkles(targetId) {
    const card = document.getElementById(targetId);
    if (!card) return;

    addInterval(() => {
        if (state.currentScene !== "scene-letter") return;
        const s = document.createElement("div");
        s.className = "sparkle-particle";
        s.style.width = s.style.height = `${Math.random() * 6 + 3}px`;
        s.style.top = `${Math.random() * 95}%`;
        s.style.left = `${Math.random() * 95}%`;
        card.appendChild(s);
        addTimeout(() => s.remove(), 1200);
    }, 180);
}

/* ==========================================================================
   SCENE 5.5: "OUR STORY" DRAMA TIMELINE
   ========================================================================== */

function initTimeline() {
    const grid = document.getElementById("timeline-episodes-grid");
    if (!grid || grid.children.length > 0) return;

    CONFIG.timeline.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "timeline-card";
        card.onclick = () => card.classList.toggle("revealed");

        card.innerHTML = `
            <div class="timeline-card-header">
                <span class="timeline-ep-badge">EPISODE ${String(item.episode).padStart(2, "0")}</span>
                <span class="timeline-date-tag">${item.date}</span>
            </div>
            <h3 class="timeline-title">${item.title}</h3>
            <div class="timeline-body">
                <p class="timeline-text">${item.text}</p>
            </div>
            <span class="timeline-tap-hint">Tap to expand story ▾</span>
        `;
        grid.appendChild(card);
    });
}

/* ==========================================================================
   SCENE 6: 11 SCENES FILM REEL GALLERY (35MM SPROCKETS & WEBP)
   ========================================================================== */

function initGallery() {
    const track = document.getElementById("film-reel-track");
    if (!track || track.children.length > 0) return;

    CONFIG.scenes.forEach((scene, idx) => {
        const card = document.createElement("div");
        card.className = "scene-polaroid";
        card.onclick = () => openLightbox(idx);

        const captionHtml = scene.caption 
            ? `<p class="polaroid-caption">${scene.caption}</p>` 
            : "";

        card.innerHTML = `
            <div class="polaroid-media-wrap">
                <span class="polaroid-ep-tag">${scene.tag || `EP. ${String(scene.num).padStart(2, "0")}`}</span>
                <img src="${scene.img}" onerror="this.onerror=null;this.src='${scene.fallbackImg}'" 
                     alt="${scene.title}" class="polaroid-img" style="object-position: ${scene.focus || 'center 20%'};" loading="lazy">
            </div>
            <div class="polaroid-content">
                <h3 class="polaroid-title">${scene.title}</h3>
                ${captionHtml}
            </div>
        `;
        track.appendChild(card);
    });

    const nextLabel = document.getElementById("gallery-next-label");
    if (nextLabel) {
        nextLabel.innerText = CONFIG.openWhenEnabled ? "Open When... 💌" : "Bring Out The Cake 🎂";
    }
}

function proceedAfterGallery() {
    if (CONFIG.openWhenEnabled) {
        goToScene("scene-openwhen");
    } else {
        goToScene("scene-cake");
    }
}

function openLightbox(index) {
    state.lightboxIndex = index;
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const caption = document.getElementById("lightbox-caption");

    const scene = CONFIG.scenes[index];
    img.src = scene.img;
    img.onerror = () => { img.src = scene.fallbackImg; };
    img.style.objectPosition = scene.focus || "center 20%";
    title.innerText = `Scene ${scene.num}: ${scene.title}`;
    
    if (scene.caption) {
        caption.innerText = scene.caption;
        caption.style.display = "block";
    } else {
        caption.style.display = "none";
    }

    modal.classList.add("active");
}

function closeLightbox(e) {
    const modal = document.getElementById("lightbox-modal");
    modal.classList.remove("active");
}

function nextLightbox() {
    state.lightboxIndex = (state.lightboxIndex + 1) % CONFIG.scenes.length;
    openLightbox(state.lightboxIndex);
}

function prevLightbox() {
    state.lightboxIndex = (state.lightboxIndex - 1 + CONFIG.scenes.length) % CONFIG.scenes.length;
    openLightbox(state.lightboxIndex);
}

// Mobile swipe navigation for Lightbox
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("lightbox-modal");
    if (modal) {
        modal.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        modal.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
});

function handleSwipe() {
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
        if (diff < 0) {
            nextLightbox();
        } else {
            prevLightbox();
        }
    }
}

/* ==========================================================================
   SCENE 6.5: "OPEN WHEN..." ENVELOPE CARDS
   ========================================================================== */

function initOpenWhenCards() {
    const container = document.getElementById("openwhen-cards-container");
    if (!container || container.children.length > 0) return;

    CONFIG.openWhen.forEach(item => {
        const card = document.createElement("div");
        card.className = "openwhen-card";
        card.onclick = () => openOpenWhenModal(item);

        card.innerHTML = `
            <div class="openwhen-seal">💌</div>
            <h3 class="openwhen-card-title">${item.title}</h3>
            <p class="openwhen-card-prompt">${item.prompt}</p>
            <span class="openwhen-open-btn">Break Seal & Read ▾</span>
        `;
        container.appendChild(card);
    });
}

function openOpenWhenModal(item) {
    const modal = document.getElementById("openwhen-modal");
    const title = document.getElementById("openwhen-modal-title");
    const body = document.getElementById("openwhen-modal-body");
    if (!modal || !title || !body) return;

    title.innerText = item.title;
    body.innerText = item.message;
    modal.classList.add("active");
}

function closeOpenWhenModal() {
    const modal = document.getElementById("openwhen-modal");
    if (modal) modal.classList.remove("active");
}

/* ==========================================================================
   SCENE 7: BIRTHDAY CAKE, 3D TABLE & CONFETTI CANNON
   ========================================================================== */

function blowCandle(candleEl) {
    if (candleEl.classList.contains("blown")) return;
    candleEl.classList.add("blown");
    state.candlesRemaining--;

    // Play subtle puff sound
    try {
        initAudioContext();
        if (audioCtx) {
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.16);
        }
    } catch (e) {}

    checkAllCandlesBlown();
}

function blowAllCandles() {
    document.querySelectorAll(".candle-unit").forEach(c => c.classList.add("blown"));
    state.candlesRemaining = 0;
    checkAllCandlesBlown();
}

function checkAllCandlesBlown() {
    if (state.candlesRemaining <= 0) {
        const status = document.getElementById("cake-status-text");
        status.innerHTML = "✨ All Candles Blown! Happy 20th Birthday, Shreya! 💖";
        document.getElementById("cake-continue-btn").style.display = "inline-flex";
        launchConfetti();

        // Softly pulse footer heart after cake scene
        const heart = document.getElementById("footer-heart-btn");
        if (heart) heart.classList.add("pulse");
    }
}

function proceedAfterCake() {
    // Check CONFIG.voiceNoteEnabled flag + onerror fallback
    if (!CONFIG.voiceNoteEnabled) {
        goToScene("scene-credits");
    } else {
        const audio = document.getElementById("voice-note-audio");
        if (audio) {
            audio.onerror = () => {
                console.warn("Voice note audio failed to load. Skipping to credits.");
                goToScene("scene-credits");
            };
        }
        goToScene("scene-voicenote");
    }
}

// 60fps Canvas Confetti System
function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = ["#e62040", "#d4af37", "#fbe38b", "#ffffff", "#ff7979", "#ffbe76"];

    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: canvas.width / 2,
            y: canvas.height * 0.5,
            vx: (Math.random() - 0.5) * 18,
            vy: (Math.random() - 0.8) * 20,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 10,
            opacity: 1
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let activeCount = 0;

        confettiPieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.35; // Gravity
            p.vx *= 0.98; // Air friction
            p.rotation += p.vRot;

            if (p.y > canvas.height * 0.7) {
                p.opacity -= 0.015;
            }

            if (p.opacity > 0) {
                activeCount++;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                ctx.restore();
            }
        });

        if (activeCount > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}

/* ==========================================================================
   SCENE 9: VOICE NOTE PLAYER
   ========================================================================== */

function toggleVoiceNote() {
    const audio = document.getElementById("voice-note-audio");
    const btn = document.getElementById("voice-play-btn");
    const bar = document.getElementById("voice-progress-bar");
    const timeDisp = document.getElementById("voice-time-display");

    if (audio.paused) {
        audio.play().then(() => {
            btn.innerText = "⏸";
        }).catch(() => {
            btn.innerText = "▶";
        });
    } else {
        audio.pause();
        btn.innerText = "▶";
    }

    audio.ontimeupdate = () => {
        if (!audio.duration) return;
        const progress = (audio.currentTime / audio.duration) * 100;
        bar.style.width = `${progress}%`;
        
        const m = Math.floor(audio.currentTime / 60);
        const s = Math.floor(audio.currentTime % 60);
        timeDisp.innerText = `${m}:${String(s).padStart(2, "0")}`;
    };

    audio.onended = () => {
        btn.innerText = "▶";
        bar.style.width = "0%";
    };
}

function seekVoiceNote(e) {
    const audio = document.getElementById("voice-note-audio");
    if (!audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
}

/* ==========================================================================
   SCENE 10: CREDITS ROLL (PLAYS ONCE) & STATIC FINAL CARD
   ========================================================================== */

function startCreditsRoll() {
    const directorEl = document.getElementById("credits-director-val");
    if (directorEl) directorEl.innerText = CONFIG.directedBy;

    const rollBox = document.getElementById("credits-roll-box");
    const finalCard = document.getElementById("credits-final-card");

    if (rollBox) {
        rollBox.classList.remove("crawl-active");
        void rollBox.offsetWidth; // Force reflow
        rollBox.classList.add("crawl-active");
    }

    // Configure WhatsApp treat link on final card
    const treatBtn = document.getElementById("final-treat-btn");
    if (treatBtn) {
        const msg = encodeURIComponent(CONFIG.whatsappMessage);
        treatBtn.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`;
    }

    const finalLineEl = document.getElementById("credits-final-line");
    if (finalLineEl) finalLineEl.innerText = CONFIG.finalLine;

    const finalImg = document.getElementById("credits-final-img");
    if (finalImg) {
        finalImg.src = CONFIG.finalPhoto;
        finalImg.onerror = () => { finalImg.src = "images/11.jpg"; };
    }

    // When credits finish crawl (28s delay), reveal static final card
    addTimeout(() => {
        if (finalCard) finalCard.classList.add("show");
    }, 28000);
}

function replayExperience() {
    state.sliderIndex = 0;
    state.stageStep = 1;
    state.letterIndex = 0;
    state.candlesRemaining = 5;
    state.blossomClicked = false;
    state.pinInput = "";

    // Reset blossom scene elements
    const prompt = document.getElementById("blossom-prompt");
    if (prompt) prompt.classList.remove("hidden");
    const bloomImg = document.getElementById("floral-bloom-img");
    if (bloomImg) bloomImg.classList.remove("bloomed");
    const pinCard = document.getElementById("pin-lock-card");
    if (pinCard) pinCard.classList.remove("active", "shake");
    const hintEl = document.getElementById("pin-hint-text");
    if (hintEl) {
        hintEl.innerText = CONFIG.pinHint;
        hintEl.classList.remove("error");
    }
    updatePinDots();

    // Reset candles
    document.querySelectorAll(".candle-unit").forEach(c => c.classList.remove("blown"));
    document.getElementById("cake-continue-btn").style.display = "none";
    document.getElementById("cake-status-text").innerText = "Make a wish and tap the candles to blow them out! 🎂";

    // Reset slider
    updatePrologueProgress();
    document.getElementById("slider-subtitle-text").innerText = CONFIG.sliderSteps[0];
    const promptText = document.getElementById("prologue-prompt-text");
    if (promptText) promptText.innerText = "Tap anywhere to continue →";

    // Reset credits
    const finalCard = document.getElementById("credits-final-card");
    if (finalCard) finalCard.classList.remove("show");

    // Reset and replay YouTube stream
    if (ytPlayer && ytPlayerReady && typeof ytPlayer.seekTo === "function") {
        try {
            ytPlayer.seekTo(CONFIG.song.introStart || 0);
            ytPlayer.playVideo();
        } catch (e) {}
    }

    goToScene("scene-clapper");
}

/* ==========================================================================
   SCENE 8: SECRET EASTER EGG (3 TAPS ON FOOTER HEART)
   ========================================================================== */

function handleHeartTap() {
    state.heartTapCount++;

    if (state.heartTapTimer) {
        clearTimeout(state.heartTapTimer);
    }

    state.heartTapTimer = setTimeout(() => {
        state.heartTapCount = 0;
    }, 2000);

    if (state.heartTapCount >= 3) {
        state.heartTapCount = 0;
        document.getElementById("easter-secret-text").innerText = CONFIG.secretMessage;
        document.getElementById("easter-modal").classList.add("active");
    }
}

function closeEasterEgg() {
    document.getElementById("easter-modal").classList.remove("active");
}

/* ==========================================================================
   AMBIENT BACKGROUND PARTICLES (PAUSED WHEN DOCUMENT IS HIDDEN)
   ========================================================================== */

let isParticleCanvasPaused = false;

function initParticleCanvas() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", () => {
        isParticleCanvasPaused = document.hidden;
        if (!document.hidden) {
            requestAnimationFrame(render);
        }
    });

    const particles = [];
    const count = window.innerWidth < 600 ? 25 : 45;

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 3 + 1,
            speedY: Math.random() * 0.6 + 0.2,
            speedX: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.1,
            type: Math.random() > 0.8 ? "heart" : "bokeh"
        });
    }

    function render() {
        if (isParticleCanvasPaused) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < -10) {
                p.y = canvas.height + 10;
                p.x = Math.random() * canvas.width;
            }

            if (p.type === "heart") {
                ctx.fillStyle = `rgba(230, 32, 64, ${p.alpha * 0.7})`;
                ctx.font = `${p.r * 4}px serif`;
                ctx.fillText("❤️", p.x, p.y);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * 0.8})`;
                ctx.fill();
            }
        });

        requestAnimationFrame(render);
    }

    render();
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

window.addEventListener("DOMContentLoaded", () => {
    // Sync shared CONFIG values
    const clapperDirector = document.getElementById("clapper-director-val");
    if (clapperDirector) clapperDirector.innerText = CONFIG.directedBy.toUpperCase();

    const urlParams = new URLSearchParams(window.location.search);
    const isPreview = urlParams.get("preview") === "1";
    const sceneParam = urlParams.get("scene");
    const targetDate = new Date(CONFIG.unlockDate).getTime();
    const now = Date.now();

    if (sceneParam && document.getElementById(`scene-${sceneParam}`)) {
        goToScene(`scene-${sceneParam}`);
    } else if (isPreview) {
        // ?preview=1 skips countdown straight to blossom/PIN
        goToScene("scene-blossom");
    } else if (now < targetDate) {
        // Countdown is the default first screen before blossom/PIN
        initCountdown();
        goToScene("scene-countdown");
    } else {
        // After unlock date: show countdown with "Enter The Premiere"
        initCountdown();
        goToScene("scene-countdown");
    }

    initParticleCanvas();
});
