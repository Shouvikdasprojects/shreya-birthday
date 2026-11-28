/* ==========================================================================
   SHREYA - THE 20TH CHAPTER | JAVASCRIPT ENGINE
   Cinematic Drama Surprise · Pure Vanilla JS · Mobile First
   Recreated From Scratch · 16 Takes Gallery & Continuous Climax OST
   ========================================================================== */

"use strict";

const CONFIG = {
    friendName: "Shreya",
    friendFullName: "Shreyashree",
    age: 20,
    myName: "Shouvik",
    directedBy: "Life & Coincidences",
    unlockDate: "2026-11-29T00:00:00+05:30",
    pin: "2911",
    pinHint: "Hint: A very special date in November... (DDMM)",

    // Official Soundtrack Configuration (Plays continuously through the "Yes, yes, I love you" climax)
    song: {
        title: "Ja tebia liubliu",
        artist: "Adriano Celentano",
        youtubeId: "aNArLodcVMU",
        introStart: 46,
        letterVolume: 35,
        cakeVolume: 85,
        creditsVolume: 95
    },
    localSongEnabled: false,
    songPath: "song/theme.mp3",

    // Prologue Subtitles
    prologueSteps: [
        "It's your special day",
        "Madam Jii, the show begins",
        "Ready for your surprise?"
    ],

    // 5 Screenplay Dialogue Cards
    letterCards: [
        "Hey Shreya, Wishing you the happiest 20th Birthday!\n\nOn this special milestone of yours, I wanted to take a moment to tell you just how much you truly mean to me. Over the past few months, having you in my life has been one of the most beautiful and deeply meaningful parts of my journey.",
        "What we share goes far beyond ordinary friendship. With you, I've shared parts of my heart and thoughts that I never felt comfortable opening up about with anyone else.",
        "You know my struggles, my quietest insecurities, and my ambitions inside out. At the same time, every time you share your daily stories, your worries, and your happiness with me, it reminds me of the pure trust and bond we've built.",
        "Yes, we have our rough patches - the petty arguments, the sudden silences, and those moments where we get on each other's nerves. But no matter how loud the argument gets or how far the distance seems, we always find our way right back to each other. That alone proves how real and enduring our connection is.",
        "Through everything, you remain my number one priority, the person I genuinely care for and love more than words can put together. I pray this year brings you unending joy, good health, and success in everything you set your mind to. Keep smiling that bright smile, and never forget that I'll always be in your corner, cheering you on.\n\nHave an amazing day and an even better year ahead. And once again, Happy Birthday!"
    ],

    // "Our Story" Timeline Episodes
    timelineEnabled: true,
    timeline: [
        { episode: 1, title: "The Pilot Episode", date: "Episode 01", text: "Where two completely different worlds collided, and an unscripted story started quietly." },
        { episode: 2, title: "First Deep Conversation", date: "Episode 02", text: "The moment guarded walls came down and raw honesty became our shared language." },
        { episode: 3, title: "The Stormy Weather", date: "Episode 03", text: "Petty arguments and stubborn silences that only proved nothing could truly tear us apart." },
        { episode: 4, title: "Unbreakable Trust", date: "Episode 04", text: "Knowing that no matter how loud the fight gets, we will always find our way right back." },
        { episode: 5, title: "Season 20 Premiere", date: "Episode 05", text: "Stepping into milestone 20 with grace, dreams, and a best friend cheering for you forever." }
    ],

    // 17 Drama Takes (11 original + 6 photos from prity folder)
    scenes: [
        { num: 1, title: "Scene 01", tag: "Take 01", caption: "", focus: "center 20%", img: "images/1.webp", fallbackImg: "images/1.jpg" },
        { num: 2, title: "Scene 02", tag: "Take 02", caption: "", focus: "center 20%", img: "images/2.webp", fallbackImg: "images/2.jpg" },
        { num: 3, title: "Scene 03", tag: "Take 03", caption: "", focus: "center 20%", img: "images/3.webp", fallbackImg: "images/3.jpg" },
        { num: 4, title: "Scene 04", tag: "Take 04", caption: "", focus: "center 20%", img: "images/4.webp", fallbackImg: "images/4.jpg" },
        { num: 5, title: "Scene 05", tag: "Take 05", caption: "", focus: "center 20%", img: "images/5.webp", fallbackImg: "images/5.jpg" },
        { num: 6, title: "Scene 06", tag: "Take 06", caption: "", focus: "center 20%", img: "images/6.webp", fallbackImg: "images/6.jpg" },
        { num: 7, title: "Scene 07", tag: "Take 07", caption: "", focus: "center 20%", img: "images/7.webp", fallbackImg: "images/7.jpg" },
        { num: 8, title: "Scene 08", tag: "Take 08", caption: "", focus: "center 20%", img: "images/8.webp", fallbackImg: "images/8.jpg" },
        { num: 9, title: "Scene 09", tag: "Take 09", caption: "", focus: "center 20%", img: "images/9.webp", fallbackImg: "images/9.jpg" },
        { num: 10, title: "Scene 10", tag: "Take 10", caption: "", focus: "center 20%", img: "images/10.webp", fallbackImg: "images/10.jpg" },
        { num: 11, title: "Scene 11", tag: "Take 11", caption: "", focus: "center 20%", img: "images/11.webp", fallbackImg: "images/11.jpg" },
        { num: 12, title: "Scene 12", tag: "Take 12", caption: "", focus: "center 20%", img: "images/12.webp", fallbackImg: "images/12.jpg" },
        { num: 13, title: "Scene 13", tag: "Take 13", caption: "", focus: "center 20%", img: "images/13.webp", fallbackImg: "images/13.jpg" },
        { num: 14, title: "Scene 14", tag: "Take 14", caption: "", focus: "center 20%", img: "images/14.webp", fallbackImg: "images/14.jpg" },
        { num: 15, title: "Scene 15", tag: "Take 15", caption: "", focus: "center 20%", img: "images/15.webp", fallbackImg: "images/15.png" },
        { num: 16, title: "Scene 16", tag: "Take 16", caption: "", focus: "center 20%", img: "images/16.webp", fallbackImg: "images/16.jpg" },
        { num: 17, title: "Scene 17", tag: "Season Finale", caption: "", focus: "center 20%", img: "images/17.webp", fallbackImg: "images/17.jpg" }
    ],

    // "Open when..." Envelope Letters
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
            message: "Hey,\n\nDistance or busy schedules can never change what we share. Even in silence, you have a permanent place in my heart and thoughts. Look through these 17 takes, remember all our funny banter and midnight talks, and know that someone out here is always wishing you joy.\n\nPick up your phone and call me. I'm always here."
        }
    ],

    voiceNoteEnabled: false,
    voiceNotePath: "song/voice-note.mp3",

    // Exact 19 -> 20 Milestone Tribute Note (from user's screenshot)
    twentyTributeLines: [
        "🤍",
        "Happiest birthday to my number one, my human diary, my bestest friend 🤍 there's just so much to say and express that I don't know how to pen it down here. Thank you for being this person that you are, i feel grateful to have crossed paths with you, and grateful to have known you 🤍 you know me the best, you know my deepest secrets and you make sure to keep them safe with you, you know when I need somebody to cheer me up & you do, you know how to make me smile on my darkest days. What do i even call a person like that?",
        "You make my life happier, just by being in it.",
        "Thank you for accepting me with all my flaws, and for making me feel good about myself when I feel like shit. I dont know how to do life without you ❤️",
        "Here's to all these years, all the smiles, all the tears , what a roller coaster ride it has been!",
        "The only thing that remained the same at the end was this bond that we share. We had our share of ups & downs, well a lot of them ; but we never gave up on each other 🤍 and I know how much I value this friendship, how much I appreciate you for everything that you have done for me!!",
        "And not to forget, how proud you make everyone around you!!"
    ],

    // Final Climax Card & Direct Indian WhatsApp Invitation
    finalPhoto: "images/16.webp",
    finalPhotoFallback: "images/16.jpg",
    finalLine: "Thank you for being the most magical heroine in my life story.",
    whatsappNumber: "917076697220",
    whatsappMessage: "Hey Shouvik! Birthday treat done, let's choose a day 🎂🥂",

    // Secret Director's Cut Message (3-tap footer heart)
    secretMessage: "Ja tebia liubliu... yes yes, I love you! ❤️\n\nIn a world of 8 billion people, having you as my favorite drama queen is my greatest blessing. No matter how loud we argue or how much distance comes between us, you will always be my #1 priority. Stay smiling always, Madam Jii! ✨"
};

/* ==========================================================================
   GLOBAL STATE & SAFE TIMERS
   ========================================================================== */
const state = {
    currentScene: "scene-countdown",
    audioPlaying: false,
    wantMusic: false,
    clapperStarted: false,
    ytIntroSeeked: false,
    prologueIndex: 0,
    stageStep: 1,
    letterIndex: 0,
    galleryAutoplayInterval: null,
    candlesRemaining: 5,
    lightboxIndex: 0,
    heartTapCount: 0,
    heartTapTimer: null,
    pinInput: "",
    blossomClicked: false,
    activeTimers: [],
    activeIntervals: [],
    isTyping: false,
    typewriterSkipFn: null
};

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
    stopGalleryAutoplay();
}

/* ==========================================================================
   AUDIO ENGINE, YOUTUBE IFRAME API & PROCEDURAL UI SOUNDS
   ========================================================================== */
let audioCtx = null;
let ytPlayer = null;
let ytPlayerReady = false;

window.onYouTubeIframeAPIReady = function() {
    try {
        const vidId = CONFIG.song.youtubeId || "aNArLodcVMU";
        ytPlayer = new YT.Player('yt-player-iframe', {
            videoId: vidId,
            playerVars: {
                autoplay: 0,
                start: CONFIG.song.introStart || 0,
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
                    if (state.currentScene !== "scene-countdown" && !state.audioPlaying) {
                        state.wantMusic = true;
                        ensureMusicPlaying(65);
                    }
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
                    } else if (event.data === YT.PlayerState.PAUSED) {
                        state.audioPlaying = false;
                        if (toggleBtn) toggleBtn.classList.remove("playing");
                        if (label) label.innerText = "Music Off";
                        if (dock) dock.classList.remove("playing");
                    } else if (event.data === YT.PlayerState.ENDED) {
                        // Ensure continuous replay so "yes, yes, I love you" never cuts off
                        try {
                            if ((CONFIG.song.introStart || 0) > 0 && typeof ytPlayer.seekTo === "function") {
                                ytPlayer.seekTo(CONFIG.song.introStart, true);
                            }
                            ytPlayer.playVideo();
                        } catch (e) {}
                    }
                },
                onError: () => {
                    showMusicRetryChip();
                }
            }
        });
    } catch (e) {
        console.warn('YouTube API note:', e);
        showMusicRetryChip();
    }
};

function ensureMusicPlaying(volumeLevel) {
    if (ytPlayer && ytPlayerReady) {
        try {
            if (typeof ytPlayer.setVolume === "function" && volumeLevel !== undefined) {
                ytPlayer.setVolume(volumeLevel);
            }
            if (!state.ytIntroSeeked && (CONFIG.song.introStart || 0) > 0 && typeof ytPlayer.seekTo === "function") {
                ytPlayer.seekTo(CONFIG.song.introStart, true);
                state.ytIntroSeeked = true;
            }
            if (typeof ytPlayer.getPlayerState === "function" && ytPlayer.getPlayerState() !== YT.PlayerState.PLAYING) {
                ytPlayer.playVideo();
            }
            return;
        } catch (e) {}
    }

    if (CONFIG.localSongEnabled) {
        const audio = document.getElementById("bg-audio");
        if (audio && audio.paused) {
            if (!audio.src) audio.src = CONFIG.songPath;
            audio.play().catch(() => showMusicRetryChip());
        }
    }
}

function toggleOstDock() {
    const wrap = document.getElementById("ost-dock-video-wrap");
    const btn = document.getElementById("ost-dock-toggle-btn");
    if (!wrap) return;
    wrap.classList.toggle("collapsed");
    if (btn) btn.innerText = wrap.classList.contains("collapsed") ? "📺" : "✕";
}

function initAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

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

function playPuffSound() {
    try {
        initAudioContext();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const bufferSize = audioCtx.sampleRate * 0.15;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800, now);
        filter.frequency.exponentialRampToValueAtTime(150, now + 0.15);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now);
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
            osc.type = "sine";
            osc.frequency.setValueAtTime(659.25, now);
            osc.frequency.setValueAtTime(830.61, now + 0.1);
            osc.frequency.setValueAtTime(987.77, now + 0.2);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.25, now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.85);
        } else {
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

    if (ytPlayer && ytPlayerReady && typeof ytPlayer.getPlayerState === "function") {
        const stateCode = ytPlayer.getPlayerState();
        if (stateCode === YT.PlayerState.PLAYING) {
            state.wantMusic = false;
            ytPlayer.pauseVideo();
        } else {
            state.wantMusic = true;
            if (!state.ytIntroSeeked && (CONFIG.song.introStart || 0) > 0 && typeof ytPlayer.seekTo === "function") {
                ytPlayer.seekTo(CONFIG.song.introStart, true);
                state.ytIntroSeeked = true;
            }
            ytPlayer.playVideo();
        }
        return;
    }

    if (!CONFIG.localSongEnabled || !audio) {
        state.wantMusic = true;
        if (label) label.innerText = "Loading...";
        setTimeout(() => {
            if (state.wantMusic && !state.audioPlaying && !ytPlayerReady) {
                if (label) label.innerText = "Music Off";
                showMusicRetryChip();
            }
        }, 5000);
        return;
    }
    if (!audio.src) audio.src = CONFIG.songPath;
    if (audio.paused) {
        audio.play().then(() => {
            state.audioPlaying = true;
            if (toggleBtn) toggleBtn.classList.add("playing");
            if (label) label.innerText = "Playing";
            if (dock) dock.classList.add("playing");
        }).catch(() => showMusicRetryChip());
    } else {
        audio.pause();
        state.audioPlaying = false;
        if (toggleBtn) toggleBtn.classList.remove("playing");
        if (label) label.innerText = "Music Off";
        if (dock) dock.classList.remove("playing");
    }
}

/* ==========================================================================
   SCENE NAVIGATION CONTROLLER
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
    void target.offsetWidth;
    target.classList.add("active");
    state.currentScene = sceneId;

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (sceneId === "scene-blossom" || sceneId === "scene-bubu-invite") {
        document.body.classList.add("theme-blossom");
        document.body.classList.remove("theme-editorial");
        document.body.classList.remove("letterbox-active");
        if (sceneId === "scene-blossom") initSakuraPetals();
        if (sceneId === "scene-bubu-invite") ensureMusicPlaying(65);
    } else if (sceneId === "scene-photo-loop" || sceneId === "scene-gallery") {
        document.body.classList.remove("theme-blossom");
        document.body.classList.add("theme-editorial");
        document.body.classList.remove("letterbox-active");
    } else {
        document.body.classList.remove("theme-blossom");
        document.body.classList.remove("theme-editorial");
        if (sceneId !== "scene-countdown") {
            document.body.classList.add("letterbox-active");
        }
    }

    const isIntro = (sceneId === "scene-countdown" || sceneId === "scene-bubu-invite" || sceneId === "scene-blossom");
    const footer = document.querySelector(".global-footer");
    const topBar = document.querySelector(".top-controls-bar");
    const ostDock = document.getElementById("cinematic-ost-dock");

    if (footer) footer.style.display = isIntro ? "none" : "block";
    if (topBar) topBar.style.display = isIntro ? "none" : "flex";
    if (ostDock) ostDock.style.display = isIntro ? "none" : "flex";

    // Continuous OST volume & scene initializers (never jump backward!)
    if (sceneId === "scene-letter") {
        ensureMusicPlaying(CONFIG.song.letterVolume || 35);
        renderLetterCard(state.letterIndex);
    } else if (sceneId === "scene-timeline") {
        initTimeline();
    } else if (sceneId === "scene-photo-loop") {
        initPhotoLoopRibbon();
    } else if (sceneId === "scene-gallery") {
        initGallery();
    } else if (sceneId === "scene-openwhen") {
        initOpenWhen();
    } else if (sceneId === "scene-twenty-tribute") {
        startTwentyTributeScene();
    } else if (sceneId === "scene-cake") {
        ensureMusicPlaying(CONFIG.song.cakeVolume || 85);
    } else if (sceneId === "scene-finale-mosaic") {
        ensureMusicPlaying(CONFIG.song.creditsVolume || 95);
        initFinaleMosaic();
    } else if (sceneId === "scene-credits") {
        ensureMusicPlaying(CONFIG.song.creditsVolume || 95);
        const lyricLabel = document.getElementById("ost-dock-lyric-status");
        if (lyricLabel) lyricLabel.innerText = "♪ Yes, yes, I love you...";
        startCreditsRoll();
    }
}

/* ==========================================================================
   SCENE 0: COUNTDOWN LOGIC
   ========================================================================== */
function initCountdown() {
    const urlParams = new URLSearchParams(window.location.search);
    const isPreview = urlParams.get("preview") === "1";
    const targetDate = new Date(CONFIG.unlockDate).getTime();
    const btnWrap = document.getElementById("countdown-btn-wrap");
    const btnLabel = document.getElementById("btn-enter-label");

    function tick() {
        const now = Date.now();
        const diff = targetDate - now;

        if (diff <= 0 || isPreview) {
            document.getElementById("timer-days").innerText = "00";
            document.getElementById("timer-hours").innerText = "00";
            document.getElementById("timer-minutes").innerText = "00";
            document.getElementById("timer-seconds").innerText = "00";
            if (btnWrap) btnWrap.style.display = "block";
            if (btnLabel) btnLabel.innerText = "🎬 Enter The Premiere";
            return;
        }

        // Strict gatekeeper: keep entry button hidden before unlock date unless ?preview=1
        if (btnWrap) btnWrap.style.display = "none";

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const daysStr = String(days).padStart(2, "0");
        const hoursStr = String(hours).padStart(2, "0");
        const minsStr = String(minutes).padStart(2, "0");
        const secsStr = String(seconds).padStart(2, "0");

        updateCountdownDigit("timer-days", daysStr);
        updateCountdownDigit("timer-hours", hoursStr);
        updateCountdownDigit("timer-minutes", minsStr);
        updateCountdownDigit("timer-seconds", secsStr);

        addTimeout(tick, 1000);
    }

    tick();
}

function updateCountdownDigit(elId, newVal) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (el.innerText !== newVal) {
        el.innerText = newVal;
        el.classList.remove("tick-pop");
        void el.offsetWidth; // Force CSS animation restart on every tick
        el.classList.add("tick-pop");
    }
}

function unlockPremiere() {
    goToScene("scene-bubu-invite");
}

/* ==========================================================================
   SCENE 0.25: CUTE BUBU & DUDU INVITE (YES / NO -> WHY DID U CLICK NO)
   ========================================================================== */
function handleBubuYes() {
    ensureMusicPlaying(65);
    playChimeSound(true);
    goToScene("scene-blossom");
}

function handleBubuNo() {
    ensureMusicPlaying(65);
    playChimeSound(false);
    const askView = document.getElementById("bubu-ask-view");
    const noView = document.getElementById("bubu-no-view");
    if (askView) askView.classList.remove("active");
    if (noView) noView.classList.add("active");
}

function handleBubuTryAgain() {
    ensureMusicPlaying(65);
    playChimeSound(true);
    const askView = document.getElementById("bubu-ask-view");
    const noView = document.getElementById("bubu-no-view");
    if (noView) noView.classList.remove("active");
    if (askView) askView.classList.add("active");
}

/* ==========================================================================
   SCENE 0.5: BLOSSOM TOUCH, PETALS & PIN LOCK
   ========================================================================== */
function initSakuraPetals() {
    const layer = document.getElementById("sakura-petals-layer");
    if (!layer || layer.children.length > 0) return;

    for (let i = 0; i < 14; i++) {
        const petal = document.createElement("div");
        petal.className = "sakura-petal";
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.animationDuration = `${7 + Math.random() * 6}s`;
        petal.style.animationDelay = `${Math.random() * 5}s`;
        petal.style.transform = `scale(${0.6 + Math.random() * 0.6})`;
        layer.appendChild(petal);
    }
}

function handleBlossomClick() {
    if (state.blossomClicked) return;
    state.blossomClicked = true;

    playChimeSound(true);

    const prompt = document.getElementById("blossom-prompt");
    if (prompt) prompt.classList.add("hidden");

    // Softly fade in subtle watercolor backdrop behind the blooming flowers
    const bloomLeft = document.getElementById("floral-bloom-img");
    if (bloomLeft) {
        addTimeout(() => bloomLeft.classList.add("bloomed"), 600);
    }

    // Start 1-by-1, 2-by-2 petal-opening watercolor flower bloom across the whole screen
    triggerOneByOneWatercolorBloom();

    // Reveal PIN Lock Card AFTER flowers have bloomed 1-by-1 across the screen
    const pinCard = document.getElementById("pin-lock-card");
    addTimeout(() => {
        if (pinCard) pinCard.classList.add("active");
    }, 2350);
}

function triggerOneByOneWatercolorBloom() {
    const canvas = document.getElementById("floral-bloom-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Exact painterly watercolor palette matching flowers-bloom.jpg
    const palettes = [
        { outer: "rgba(255,255,255,0.92)", mid: "rgba(244,241,234,0.88)", edge: "rgba(216,226,220,0.8)", core: "#b5a642", dots: "#6b705c" }, // Ivory Magnolia
        { outer: "rgba(225,45,65,0.88)", mid: "rgba(255,115,130,0.82)", edge: "rgba(155,15,35,0.85)", core: "#2b090e", dots: "#f4a261" },     // Crimson Anemone
        { outer: "rgba(149,213,178,0.88)", mid: "rgba(216,243,220,0.85)", edge: "rgba(82,183,136,0.82)", core: "#2b3a32", dots: "#d8f3dc" },   // Mint Anemone
        { outer: "rgba(231,111,81,0.88)", mid: "rgba(244,162,97,0.85)", edge: "rgba(180,65,35,0.85)", core: "#3d180c", dots: "#e9c46a" },      // Burnt Poppy
        { outer: "rgba(130,65,195,0.86)", mid: "rgba(199,125,255,0.82)", edge: "rgba(75,20,130,0.85)", core: "#240046", dots: "#ffd166" },     // Royal Purple
        { outer: "rgba(255,143,171,0.9)", mid: "rgba(255,229,236,0.88)", edge: "rgba(201,24,74,0.75)", core: "#ffb703", dots: "#c9184a" }      // Blush Sakura
    ];

    // Create staggered flower positions across the entire screen so they bloom 1-by-1 / 2-by-2
    const cols = w < 600 ? 5 : 9;
    const rows = w < 600 ? 8 : 6;
    const cellW = w / cols;
    const cellH = h / rows;
    const flowers = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            flowers.push({
                x: (c + 0.15 + Math.random() * 0.7) * cellW,
                y: (r + 0.15 + Math.random() * 0.7) * cellH,
                radius: (w < 600 ? 34 : 48) + Math.random() * 38,
                petals: 5 + Math.floor(Math.random() * 4), // 5 to 8 petals
                rot: Math.random() * Math.PI * 2,
                pal: palettes[Math.floor(Math.random() * palettes.length)],
                hasLeaves: Math.random() > 0.3,
                duration: 650 + Math.random() * 300
            });
        }
    }

    // Shuffle order so flowers bloom 1 by 1, 2 by 2 organically across the screen!
    for (let i = flowers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flowers[i], flowers[j]] = [flowers[j], flowers[i]];
    }
    flowers.forEach((f, idx) => {
        // Staggered 1-by-1 / 2-by-2 bloom timing over ~2.1 seconds
        f.delay = idx * (2050 / flowers.length);
    });

    const startTime = performance.now();
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function drawWatercolorFlower(f, p, now) {
        if (p <= 0) return;
        const openP = easeOutCubic(p);
        const breathe = 1 + Math.sin(now * 0.0018 + f.x) * 0.025;

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot + (1 - openP) * -0.45);
        ctx.globalAlpha = Math.min(1, p * 1.6);

        // 1. Botanical leaves unfurl first
        if (f.hasLeaves) {
            const leafScale = Math.min(1, openP * 1.2) * breathe;
            ctx.fillStyle = "rgba(88, 129, 87, 0.55)";
            for (let l = 0; l < 3; l++) {
                ctx.save();
                ctx.rotate(l * 2.1 + 0.3);
                ctx.beginPath();
                ctx.ellipse(f.radius * 0.72 * leafScale, 0, f.radius * 0.42 * leafScale, f.radius * 0.18 * leafScale, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // 2. Outer watercolor petals open outward from bud
        const step = (Math.PI * 2) / f.petals;
        const petalReach = (0.25 + 0.75 * openP) * breathe;
        const petalSpread = 0.28 + 0.72 * openP;

        for (let i = 0; i < f.petals; i++) {
            ctx.save();
            ctx.rotate(i * step);
            const r = f.radius * petalReach;
            const pw = f.radius * 0.42 * petalSpread;

            const grad = ctx.createRadialGradient(0, -r * 0.25, 2, 0, -r * 0.55, r * 0.75);
            grad.addColorStop(0, f.pal.mid);
            grad.addColorStop(0.7, f.pal.outer);
            grad.addColorStop(1, f.pal.edge);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-pw, -r * 0.35, -pw * 0.9, -r * 0.95, 0, -r);
            ctx.bezierCurveTo(pw * 0.9, -r * 0.95, pw, -r * 0.35, 0, 0);
            ctx.fill();

            // Delicate watercolor vein
            ctx.strokeStyle = "rgba(0,0,0,0.06)";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -4);
            ctx.lineTo(0, -r * 0.72);
            ctx.stroke();
            ctx.restore();
        }

        // 3. Inner layered petals open slightly delayed
        const innerP = Math.max(0, (openP - 0.2) / 0.8);
        if (innerP > 0) {
            for (let i = 0; i < f.petals; i++) {
                ctx.save();
                ctx.rotate(i * step + step * 0.5);
                const ir = f.radius * 0.62 * innerP * breathe;
                const ipw = f.radius * 0.28 * innerP;
                ctx.fillStyle = f.pal.mid;
                ctx.beginPath();
                ctx.ellipse(0, -ir * 0.5, ipw, ir * 0.5, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // 4. Textured botanical pistil & stamen ring
        const coreP = Math.max(0, (openP - 0.35) / 0.65);
        if (coreP > 0) {
            const cr = f.radius * 0.18 * coreP * breathe;
            ctx.beginPath();
            ctx.arc(0, 0, cr, 0, Math.PI * 2);
            ctx.fillStyle = f.pal.core;
            ctx.fill();

            ctx.fillStyle = f.pal.dots;
            for (let d = 0; d < 8; d++) {
                const a = (d / 8) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * cr * 1.25, Math.sin(a) * cr * 1.25, 1.6 * coreP, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        ctx.restore();
    }

    const maxEndTime = Math.max(...flowers.map(f => f.delay + f.duration)) + 150;

    function animate(now) {
        if (state.currentScene !== "scene-blossom") return;
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < flowers.length; i++) {
            const f = flowers[i];
            if (elapsed < f.delay) continue;
            const p = Math.min(1, (elapsed - f.delay) / f.duration);
            drawWatercolorFlower(f, p, now);
        }

        // Stop 60fps loop once all flowers have finished blooming
        if (elapsed < maxEndTime) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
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
    if (state.pinInput.length === 4) verifyPin();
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
    const hint = document.getElementById("pin-hint-text");

    if (state.pinInput === CONFIG.pin) {
        playChimeSound(true);
        for (let i = 0; i < 4; i++) {
            const dot = document.getElementById(`pdot-${i}`);
            if (dot) dot.classList.add("success");
        }
        if (hint) {
            hint.innerText = "Access Granted! Welcome Heroine ✨";
            hint.style.color = "#2ed573";
        }
        addTimeout(() => runFloralToNoirTransition(), 750);
    } else {
        playChimeSound(false);
        if (pinCard) pinCard.classList.add("shake");
        if (hint) {
            hint.innerText = "Oops! Wrong PIN, Madam Jii! Hint: Your birthday (DDMM) 🌸";
            hint.classList.add("error");
        }
        addTimeout(() => {
            if (pinCard) pinCard.classList.remove("shake");
            resetPinInput();
        }, 600);
    }
}

document.addEventListener("keydown", (e) => {
    if (state.currentScene === "scene-blossom" && state.blossomClicked) {
        if (e.key >= "0" && e.key <= "9") pressPin(e.key);
        else if (e.key === "Backspace") backspacePin();
        else if (e.key === "Escape") resetPinInput();
    }
});

/* ==========================================================================
   VINTAGE 3-2-1 FILM LEADER COUNTDOWN
   ========================================================================== */
function runFloralToNoirTransition() {
    document.body.classList.remove("theme-blossom");
    document.body.classList.add("letterbox-active");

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
    }, 1000);
}

/* ==========================================================================
   SCENE 1: CLAPPERBOARD INTRO
   ========================================================================== */
function startMovieExperience() {
    if (state.clapperStarted) return;
    state.clapperStarted = true;

    const playBtn = document.getElementById("clapper-play-btn");
    if (playBtn) playBtn.disabled = true;

    const stick = document.getElementById("clapper-stick");
    if (stick) stick.classList.add("snapped");
    playClapperSound();

    // Keep the Adriano Celentano soundtrack playing continuously
    state.wantMusic = true;
    ensureMusicPlaying(65);

    addTimeout(() => {
        goToScene("scene-slider");
        playPrologueStep(0);
    }, 700);
}

/* ==========================================================================
   SCENE 2: PROLOGUE (CINEMA SUBTITLE CARDS)
   ========================================================================== */
function typewriterEffect(elementId, fullText, speed = 35, onComplete = null) {
    const el = document.getElementById(elementId);
    if (!el) return;

    el.innerText = "";
    state.isTyping = true;
    let charIdx = 0;

    state.typewriterSkipFn = () => {
        state.isTyping = false;
        el.innerText = fullText;
        if (onComplete) onComplete();
    };

    function step() {
        if (!state.isTyping) return;
        if (charIdx < fullText.length) {
            el.innerText += fullText.charAt(charIdx);
            charIdx++;
            addTimeout(step, speed);
        } else {
            state.isTyping = false;
            if (onComplete) onComplete();
        }
    }

    step();
}

function skipCurrentTypewriter() {
    if (state.isTyping && typeof state.typewriterSkipFn === "function") {
        state.typewriterSkipFn();
        state.typewriterSkipFn = null;
        return true;
    }
    return false;
}

function playPrologueStep(idx) {
    state.prologueIndex = idx;
    const steps = CONFIG.prologueSteps;
    const fill = document.getElementById("prologue-progress-fill");
    const btnWrap = document.getElementById("prologue-btn-wrap");

    if (fill) fill.style.width = `${((idx + 1) / steps.length) * 100}%`;
    if (btnWrap) btnWrap.style.display = (idx === steps.length - 1) ? "block" : "none";

    typewriterEffect("slider-subtitle-text", steps[idx], 40);
}

function handlePrologueTap(event) {
    if (event.target.closest("button")) return;
    if (skipCurrentTypewriter()) return;

    if (state.prologueIndex < CONFIG.prologueSteps.length - 1) {
        playPrologueStep(state.prologueIndex + 1);
    } else {
        proceedFromPrologue();
    }
}

function proceedFromPrologue(event) {
    if (event) event.stopPropagation();
    goToScene("scene-stage");
}

/* ==========================================================================
   SCENE 3: THEATRICAL STAGE
   ========================================================================== */
function initFairyLights() {
    const container = document.getElementById("fairy-lights-container");
    if (!container || container.children.length > 0) return;
    for (let i = 0; i < 22; i++) {
        const bulb = document.createElement("div");
        bulb.className = "fairy-bulb";
        container.appendChild(bulb);
    }
}

function advanceStage() {
    const stage = document.getElementById("scene-stage");
    const heading = document.getElementById("stage-heading");
    const desc = document.getElementById("stage-desc");
    const btn = document.getElementById("stage-action-btn");

    if (state.stageStep === 1) {
        initFairyLights();
        document.querySelectorAll(".fairy-bulb").forEach((b, i) => {
            addTimeout(() => b.classList.add("lit"), i * 40);
        });
        if (stage) stage.classList.add("stage-spotlights-active");
        playChimeSound(true);

        if (heading) heading.innerText = "The Lights Are Glowing";
        if (desc) desc.innerText = "Now let's release the balloons into the theater ceiling!";
        if (btn) btn.innerHTML = "<span>🎈 Fly Balloons</span>";
        state.stageStep = 2;
    } else if (state.stageStep === 2) {
        spawnStageBalloons();
        playChimeSound(true);

        if (heading) heading.innerText = "Colors Fill The Air";
        if (desc) desc.innerText = "The stage is ready. It's time to open the curtains!";
        if (btn) btn.innerHTML = "<span>🎭 Open The Curtains</span>";
        state.stageStep = 3;
    } else if (state.stageStep === 3) {
        goToScene("scene-curtain");
        addTimeout(() => {
            const curtain = document.getElementById("scene-curtain");
            if (curtain) curtain.classList.add("curtain-open");
        }, 100);

        addTimeout(() => {
            goToScene("scene-letter");
        }, 1600);
    }
}

function spawnStageBalloons() {
    const box = document.getElementById("balloons-floating-box");
    if (!box) return;
    const colors = ["#e62040", "#d4af37", "#f368e0", "#54a0ff", "#5f27cd", "#ff9f43"];
    for (let i = 0; i < 20; i++) {
        const b = document.createElement("div");
        b.className = "balloon-item";
        b.style.left = `${Math.random() * 90}%`;
        b.style.backgroundColor = colors[i % colors.length];
        b.style.animationDelay = `${Math.random() * 1.5}s`;
        b.style.animationDuration = `${5 + Math.random() * 3}s`;
        box.appendChild(b);
    }
}

/* ==========================================================================
   SCENE 5: SCREENPLAY LETTER
   ========================================================================== */
function renderLetterCard(idx) {
    state.letterIndex = idx;
    const cards = CONFIG.letterCards;
    const badge = document.getElementById("letter-progress-badge");
    const dotsWrap = document.getElementById("letter-dots-wrap");
    const btn = document.getElementById("letter-next-btn");
    const polaroidImg = document.getElementById("letter-polaroid-img");

    if (badge) badge.innerText = `SCENE 05 · CARD ${idx + 1}/${cards.length}`;
    if (polaroidImg) {
        const scenePhoto = CONFIG.scenes[idx] ? CONFIG.scenes[idx].img : "images/1.webp";
        const sceneFallback = CONFIG.scenes[idx] ? CONFIG.scenes[idx].fallbackImg : "images/1.jpg";
        polaroidImg.onerror = () => {
            polaroidImg.onerror = null;
            polaroidImg.src = sceneFallback;
        };
        polaroidImg.src = scenePhoto;
    }

    if (dotsWrap) {
        dotsWrap.innerHTML = "";
        for (let i = 0; i < cards.length; i++) {
            const dot = document.createElement("span");
            dot.className = `ldot ${i === idx ? "active" : ""}`;
            dotsWrap.appendChild(dot);
        }
    }

    if (btn) {
        btn.innerHTML = (idx === cards.length - 1)
            ? (CONFIG.timelineEnabled ? "<span>Our Story Timeline ➔</span>" : "<span>Proceed to Gallery 🎞️</span>")
            : "<span>Next Dialogue →</span>";
    }

    typewriterEffect("letter-dialogue-text", cards[idx], 24);
}

function handleLetterCardTap(event) {
    if (event.target.closest("button")) return;
    if (skipCurrentTypewriter()) return;
    nextLetterCard();
}

function nextLetterCard() {
    if (skipCurrentTypewriter()) return;
    if (state.letterIndex < CONFIG.letterCards.length - 1) {
        renderLetterCard(state.letterIndex + 1);
    } else {
        goToScene(CONFIG.timelineEnabled ? "scene-timeline" : "scene-photo-loop");
    }
}

/* ==========================================================================
   SCENE 5.5: "OUR STORY" TIMELINE
   ========================================================================== */
function initTimeline() {
    const list = document.getElementById("timeline-episodes-list");
    if (!list || list.children.length > 0) return;

    CONFIG.timeline.forEach((item, i) => {
        const card = document.createElement("div");
        card.className = `timeline-card ${i === 0 ? "expanded" : ""}`;
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.innerHTML = `
            <div class="timeline-card-header">
                <div>
                    <span class="episode-tag">${item.date}</span>
                    <h3 class="episode-title">${item.title}</h3>
                </div>
                <span class="episode-expand-icon">›</span>
            </div>
            <div class="timeline-card-body"><p>${item.text}</p></div>
        `;
        card.addEventListener("click", () => card.classList.toggle("expanded"));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.classList.toggle("expanded");
            }
        });
        list.appendChild(card);
    });
}

/* ==========================================================================
   SCENE 5.8: EDITORIAL PHOTO LOOP-DE-LOOP RIBBON ANIMATION
   ========================================================================== */
let photoLoopAnimId = null;

function initPhotoLoopRibbon() {
    const stage = document.getElementById("photo-loop-stage");
    if (!stage) return;

    if (photoLoopAnimId) {
        cancelAnimationFrame(photoLoopAnimId);
        photoLoopAnimId = null;
    }

    if (stage.children.length === 0) {
        CONFIG.scenes.forEach((s, idx) => {
            const tile = document.createElement("div");
            tile.className = "loop-photo-tile";
            tile.setAttribute("role", "button");
            tile.setAttribute("tabindex", "0");
            tile.innerHTML = `<img src="${s.img}" onerror="this.onerror=null;this.src='${s.fallbackImg}'" alt="${s.title}">`;
            tile.addEventListener("click", () => {
                goToScene("scene-gallery");
                addTimeout(() => openLightbox(idx), 250);
            });
            stage.appendChild(tile);
        });
    }

    const tiles = Array.from(stage.querySelectorAll(".loop-photo-tile"));
    const total = tiles.length;
    let phaseOffset = 0;

    // Parametric loop-de-loop curve matching the editorial screenshot:
    // Enters bottom-left -> rises into an overhead loop -> sweeps out right
    function evalLoopCurve(u, w, h) {
        // u in [0, 1]
        const isWide = window.innerWidth >= 820;
        const startX = isWide ? w * 0.14 : -w * 0.04;
        const endX = w * 1.04;
        const loopCenterX = isWide ? w * 0.56 : w * 0.52;
        const loopRadiusX = isWide ? w * 0.11 : w * 0.22;
        const loopRadiusY = h * 0.34;
        const baseY = h * 0.78;

        // Smooth loop pulse centered at u = 0.48
        const d = (u - 0.48) / 0.16;
        const env = Math.exp(-d * d);
        const angle = (u - 0.48) * Math.PI * 6.5;

        const x = startX + (endX - startX) * u + Math.sin(angle) * loopRadiusX * env;
        const y = baseY - Math.sin(u * Math.PI) * (h * 0.08) - (1 + Math.cos(angle)) * 0.5 * loopRadiusY * env;
        return { x, y };
    }

    let lastTime = performance.now();
    function animateRibbon(now) {
        if (state.currentScene !== "scene-photo-loop") {
            photoLoopAnimId = null;
            return;
        }
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        // Smooth continuous glide along the loop-de-loop ribbon
        phaseOffset = (phaseOffset + dt * 0.045) % 1;

        const rect = stage.getBoundingClientRect();
        const w = rect.width || window.innerWidth;
        const h = rect.height || 360;
        const tileSize = tiles[0] ? tiles[0].offsetWidth : 70;

        tiles.forEach((tile, i) => {
            const u = (i / total + phaseOffset) % 1;
            const p0 = evalLoopCurve(u, w, h);
            const p1 = evalLoopCurve(Math.min(1, u + 0.01), w, h);
            const deg = Math.atan2(p1.y - p0.y, p1.x - p0.x) * (180 / Math.PI);

            // Fade smoothly at the far left & right edges
            const edgeFade = u < 0.06 ? u / 0.06 : (u > 0.94 ? (1 - u) / 0.06 : 1);
            tile.style.opacity = String(Math.max(0, Math.min(1, edgeFade)));
            tile.style.zIndex = String(Math.round(u * 20));
            tile.style.transform = `translate3d(${p0.x - tileSize / 2}px, ${p0.y - tileSize / 2}px, 0) rotate(${deg.toFixed(1)}deg)`;
        });

        photoLoopAnimId = requestAnimationFrame(animateRibbon);
    }

    photoLoopAnimId = requestAnimationFrame(animateRibbon);
}

/* ==========================================================================
   SCENE 6: THE HEROINE IN 17 TAKES (DRAGGABLE POLAROID BOARD & BUTTERFLIES)
   ========================================================================== */
let butterflyAnimId = null;
let polaroidTopZ = 30;

function initGallery() {
    const board = document.getElementById("polaroid-board");
    if (!board) return;

    if (board.children.length === 0) {
        CONFIG.scenes.forEach((s, idx) => {
            const card = document.createElement("div");
            card.className = "polaroid-drag-card";
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.innerHTML = `
                <span class="polaroid-heart-pin" aria-hidden="true">🩷</span>
                <div class="polaroid-drag-img-wrap">
                    <img src="${s.img}" onerror="this.onerror=null;this.src='${s.fallbackImg}'" alt="${s.title}" loading="lazy" style="object-position: ${s.focus};">
                </div>
                <div class="polaroid-drag-label">${s.title} ✨</div>
            `;
            enablePolaroidDrag(card, idx);
            board.appendChild(card);
        });
        scatterPolaroids();
    }

    startButterflies();
}

function scatterPolaroids() {
    const board = document.getElementById("polaroid-board");
    if (!board) return;
    const cards = Array.from(board.querySelectorAll(".polaroid-drag-card"));
    const bw = board.clientWidth || window.innerWidth;
    const bh = board.clientHeight || 480;
    const cardW = cards[0] ? cards[0].offsetWidth || 150 : 150;
    const cardH = cards[0] ? cards[0].offsetHeight || 185 : 185;

    const maxX = Math.max(10, bw - cardW - 12);
    const maxY = Math.max(10, bh - cardH - 12);

    cards.forEach((card, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const baseX = (col / 4.2) * maxX + (Math.random() - 0.5) * 50;
        const baseY = (row / 3) * maxY + (Math.random() - 0.5) * 40;
        const x = Math.max(6, Math.min(maxX, baseX));
        const y = Math.max(6, Math.min(maxY, baseY));
        const rot = (Math.random() - 0.5) * 22;

        card.style.left = `${x}px`;
        card.style.top = `${y}px`;
        card.style.transform = `rotate(${rot.toFixed(1)}deg)`;
        card.style.zIndex = String(10 + i);
    });
    polaroidTopZ = 30;
}

function enablePolaroidDrag(card, sceneIdx) {
    let startX = 0, startY = 0, origLeft = 0, origTop = 0, isDragging = false, moved = false;

    card.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        isDragging = true;
        moved = false;
        polaroidTopZ++;
        card.style.zIndex = String(polaroidTopZ);
        card.classList.add("dragging");

        startX = e.clientX;
        startY = e.clientY;
        origLeft = parseFloat(card.style.left) || 0;
        origTop = parseFloat(card.style.top) || 0;
        card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 6) moved = true;
        card.style.left = `${origLeft + dx}px`;
        card.style.top = `${origTop + dy}px`;
    });

    const endDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        card.classList.remove("dragging");
        try { card.releasePointerCapture(e.pointerId); } catch (err) {}
        if (!moved) openLightbox(sceneIdx);
    };

    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
    card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(sceneIdx);
        }
    });
}

function startButterflies() {
    const layer = document.getElementById("butterfly-layer");
    if (!layer) return;

    if (butterflyAnimId) {
        cancelAnimationFrame(butterflyAnimId);
        butterflyAnimId = null;
    }

    const colors = [
        "rgba(244, 162, 184, 0.92)",
        "rgba(162, 210, 255, 0.92)",
        "rgba(205, 180, 219, 0.92)",
        "rgba(255, 200, 221, 0.92)"
    ];

    if (layer.children.length === 0) {
        for (let i = 0; i < 8; i++) {
            const bf = document.createElement("div");
            bf.className = "butterfly";
            const col = colors[i % colors.length];
            bf.innerHTML = `
                <div class="bf-wing left" style="background: ${col};"></div>
                <div class="bf-body"></div>
                <div class="bf-wing right" style="background: ${col};"></div>
            `;
            layer.appendChild(bf);
        }
    }

    const bfs = Array.from(layer.querySelectorAll(".butterfly")).map((el, i) => ({
        el,
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight * 0.75) + 40,
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.6 + Math.random() * 0.8),
        vy: (Math.random() - 0.5) * 0.6,
        phase: i * 1.3
    }));

    function fly(now) {
        if (state.currentScene !== "scene-gallery") {
            butterflyAnimId = null;
            return;
        }
        const w = window.innerWidth;
        const h = layer.clientHeight || window.innerHeight;

        bfs.forEach(b => {
            b.x += b.vx + Math.sin(now * 0.002 + b.phase) * 0.45;
            b.y += b.vy + Math.cos(now * 0.0025 + b.phase) * 0.55;

            if (b.x < -40) b.x = w + 30;
            if (b.x > w + 40) b.x = -30;
            if (b.y < 30) b.vy = Math.abs(b.vy) + 0.2;
            if (b.y > h - 60) b.vy = -Math.abs(b.vy) - 0.2;

            const angle = Math.atan2(b.vy, b.vx) * (180 / Math.PI) + 90;
            b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${(angle * 0.25).toFixed(1)}deg)`;
        });

        butterflyAnimId = requestAnimationFrame(fly);
    }

    butterflyAnimId = requestAnimationFrame(fly);
}

function stopGalleryAutoplay() {
    if (butterflyAnimId) {
        cancelAnimationFrame(butterflyAnimId);
        butterflyAnimId = null;
    }
}

function proceedAfterGallery() {
    stopGalleryAutoplay();
    goToScene(CONFIG.openWhenEnabled ? "scene-openwhen" : "scene-twenty-tribute");
}

function openLightbox(idx) {
    stopGalleryAutoplay();
    state.lightboxIndex = idx;
    const box = document.getElementById("gallery-lightbox");
    const img = document.getElementById("lightbox-img");
    const tag = document.getElementById("lightbox-tag");
    const title = document.getElementById("lightbox-title");
    const caption = document.getElementById("lightbox-caption");

    const scene = CONFIG.scenes[idx];
    if (!scene || !box) return;

    if (img) {
        img.onerror = () => {
            img.onerror = null;
            img.src = scene.fallbackImg;
        };
        img.src = scene.img;
        img.classList.remove("kenburns-active");
        void img.offsetWidth;
        img.classList.add("kenburns-active");
    }
    if (tag) tag.innerText = scene.tag;
    if (title) title.innerText = scene.title;
    if (caption) caption.innerText = scene.caption || "A priceless memory from the 20th Chapter.";

    box.classList.add("active");
}

function closeLightbox(e) {
    if (e) e.stopPropagation();
    const box = document.getElementById("gallery-lightbox");
    if (box) box.classList.remove("active");
    if (state.currentScene === "scene-gallery") {
        startButterflies();
    }
}

function lightboxNav(dir, e) {
    if (e) e.stopPropagation();
    let nextIdx = state.lightboxIndex + dir;
    if (nextIdx < 0) nextIdx = CONFIG.scenes.length - 1;
    if (nextIdx >= CONFIG.scenes.length) nextIdx = 0;
    openLightbox(nextIdx);
}

let touchStartX = 0;
document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", (e) => {
    const box = document.getElementById("gallery-lightbox");
    if (!box || !box.classList.contains("active")) return;
    const touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) lightboxNav(1);
    if (touchEndX - touchStartX > 50) lightboxNav(-1);
}, { passive: true });

/* ==========================================================================
   SCENE 6.5: "OPEN WHEN..." ENVELOPES
   ========================================================================== */
function initOpenWhen() {
    const wrap = document.getElementById("openwhen-envelopes-wrap");
    if (!wrap || wrap.children.length > 0) return;

    CONFIG.openWhen.forEach(letter => {
        const card = document.createElement("div");
        card.className = "envelope-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.innerHTML = `
            <div class="envelope-seal">💌</div>
            <h3 class="envelope-title">${letter.title}</h3>
            <p class="envelope-prompt">${letter.prompt}</p>
        `;
        card.addEventListener("click", () => openOpenWhenModal(letter));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openOpenWhenModal(letter);
            }
        });
        wrap.appendChild(card);
    });
}

function openOpenWhenModal(letter) {
    const modal = document.getElementById("openwhen-modal");
    const title = document.getElementById("openwhen-modal-title");
    const body = document.getElementById("openwhen-modal-body");

    if (title) title.innerText = letter.title;
    if (body) body.innerText = letter.message;
    if (modal) modal.classList.add("active");
    playChimeSound(true);
}

function closeOpenWhenModal(e) {
    if (e) e.stopPropagation();
    const modal = document.getElementById("openwhen-modal");
    if (modal) modal.classList.remove("active");
}

/* ==========================================================================
   SCENE 6.8: 19 -> 20 MILESTONE TRANSITION & TRIBUTE NOTE
   ========================================================================== */
function startTwentyTributeScene() {
    const milestone = document.getElementById("milestone-19-20");
    const caption = document.getElementById("milestone-caption");
    const card = document.getElementById("twenty-tribute-card");
    const linesWrap = document.getElementById("twenty-tribute-lines");
    const ctaWrap = document.getElementById("tribute-cta-wrap");

    if (milestone) milestone.classList.remove("flipped");
    if (caption) caption.innerText = "Closing Chapter 19...";
    if (card) card.classList.remove("visible");
    if (ctaWrap) ctaWrap.classList.remove("shown");

    if (linesWrap) {
        linesWrap.innerHTML = "";
        CONFIG.twentyTributeLines.forEach(text => {
            const p = document.createElement("p");
            p.className = "tribute-line";
            p.innerText = text;
            linesWrap.appendChild(p);
        });
    }

    // Step 1: Flip 19 -> 20 with golden chime
    addTimeout(() => {
        if (milestone) milestone.classList.add("flipped");
        if (caption) caption.innerText = "Welcome to Chapter 20 ✨";
        playChimeSound(true);
    }, 850);

    // Step 2: Reveal the heartfelt tribute card & animate lines one by one
    addTimeout(() => {
        if (card) card.classList.add("visible");
        const lineEls = document.querySelectorAll("#twenty-tribute-lines .tribute-line");
        lineEls.forEach((el, idx) => {
            addTimeout(() => el.classList.add("shown"), 350 + idx * 650);
        });
        addTimeout(() => {
            if (ctaWrap) ctaWrap.classList.add("shown");
        }, 350 + lineEls.length * 650);
    }, 2200);
}

function revealAllTributeLines() {
    document.querySelectorAll("#twenty-tribute-lines .tribute-line").forEach(el => el.classList.add("shown"));
    const ctaWrap = document.getElementById("tribute-cta-wrap");
    if (ctaWrap) ctaWrap.classList.add("shown");
}

/* ==========================================================================
   SCENE 7: BIRTHDAY CAKE & CONFETTI CLIMAX
   ========================================================================== */
function blowCandle(idx) {
    const candle = document.querySelector(`.candle[data-idx="${idx}"]`);
    if (!candle || candle.classList.contains("blown")) return;

    candle.classList.add("blown");
    playPuffSound();
    state.candlesRemaining--;

    const counterEl = document.getElementById("cake-wish-counter");
    if (counterEl) {
        counterEl.innerText = state.candlesRemaining > 0
            ? `🕯️ ${state.candlesRemaining} Candle${state.candlesRemaining > 1 ? "s" : ""} Left`
            : "✨ All Wishes Made!";
    }

    if (state.candlesRemaining === 0) {
        addTimeout(() => triggerCakeClimax(), 350);
    }
}

function blowAllCandles() {
    const candles = Array.from(document.querySelectorAll(".candle:not(.blown)"));
    candles.forEach((c, i) => {
        const idx = Number(c.dataset.idx);
        addTimeout(() => blowCandle(idx), i * 110);
    });
}

function triggerCakeClimax() {
    playChimeSound(true);
    fireConfettiCannon();
    ensureMusicPlaying(CONFIG.song.creditsVolume || 95);

    const glow = document.getElementById("cake-ambient-glow");
    const blowAllWrap = document.getElementById("cake-blow-all-wrap");
    const banner = document.getElementById("cake-celebration-banner");
    const continueWrap = document.getElementById("cake-continue-wrap");
    const instruction = document.getElementById("cake-instruction");

    if (glow) glow.classList.add("dimmed");
    if (blowAllWrap) blowAllWrap.style.display = "none";
    if (instruction) instruction.style.display = "none";
    if (banner) banner.style.display = "block";
    if (continueWrap) continueWrap.style.display = "block";

    const heart = document.getElementById("footer-heart-btn");
    if (heart) heart.classList.add("pulse");
}

function proceedAfterCake() {
    if (CONFIG.voiceNoteEnabled) goToScene("scene-voicenote");
    else goToScene("scene-finale-mosaic");
}

/* ==========================================================================
   SCENE 7.5: GRAND 17-PHOTO MOSAIC & FINAL BIRTHDAY BLESSING
   ========================================================================== */
function initFinaleMosaic() {
    const wall = document.getElementById("mosaic-bg-wall");
    if (wall && wall.children.length === 0) {
        CONFIG.scenes.forEach(s => {
            const tile = document.createElement("div");
            tile.className = "mosaic-tile";
            tile.innerHTML = `<img src="${s.img}" onerror="this.onerror=null;this.src='${s.fallbackImg}'" alt="${s.title}" style="object-position: ${s.focus};">`;
            wall.appendChild(tile);
        });
    }

    const tiles = document.querySelectorAll("#mosaic-bg-wall .mosaic-tile");
    tiles.forEach((t, i) => {
        t.classList.remove("shown");
        addTimeout(() => t.classList.add("shown"), 80 + i * 75);
    });

    const lines = document.querySelectorAll("#mosaic-wish-lines .mosaic-line");
    lines.forEach((line, i) => {
        line.classList.remove("shown");
        addTimeout(() => line.classList.add("shown"), 450 + i * 650);
    });
}

function fireConfettiCannon() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ["#d4af37", "#fbe38b", "#e62040", "#ffffff", "#f8bbd0", "#ff758c"];

    for (let i = 0; i < 140; i++) {
        pieces.push({
            x: canvas.width / 2,
            y: canvas.height * 0.65,
            vx: (Math.random() - 0.5) * 20,
            vy: -Math.random() * 17 - 7,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 14,
            gravity: 0.36,
            opacity: 1
        });
    }

    function renderConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;

        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.vRot;
            p.opacity -= 0.0065;

            if (p.opacity > 0) {
                active = true;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                ctx.restore();
            }
        });

        if (active) requestAnimationFrame(renderConfetti);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    renderConfetti();
}

/* ==========================================================================
   SCENE 8 & 9: VOICE NOTE, END CREDITS & STATIC FINAL CLIMAX CARD
   ========================================================================== */
function toggleVoiceNote() {
    const audio = document.getElementById("voice-audio-el");
    const btn = document.getElementById("voice-play-btn");
    if (!audio) return;

    if (!audio.src) {
        audio.src = CONFIG.voiceNotePath;
        audio.onerror = () => goToScene("scene-credits");
        audio.onended = () => {
            if (btn) btn.innerText = "▶";
            ensureMusicPlaying(CONFIG.song.creditsVolume || 95);
        };
    }

    if (audio.paused) {
        // Pause background OST so voice note doesn't overlap
        if (ytPlayer && ytPlayerReady && typeof ytPlayer.pauseVideo === "function") {
            try { ytPlayer.pauseVideo(); } catch (e) {}
        }
        const bgAudio = document.getElementById("bg-audio");
        if (bgAudio && !bgAudio.paused) bgAudio.pause();

        audio.play().then(() => { if (btn) btn.innerText = "❚❚"; })
            .catch(() => goToScene("scene-credits"));
    } else {
        audio.pause();
        if (btn) btn.innerText = "▶";
        ensureMusicPlaying(CONFIG.song.cakeVolume || 85);
    }
}

function startCreditsRoll() {
    const directorEl = document.getElementById("credits-director-val");
    if (directorEl) directorEl.innerText = CONFIG.directedBy;

    const rollBox = document.getElementById("credits-roll-box");
    const skipBtn = document.getElementById("credits-skip-btn");
    const finalCard = document.getElementById("credits-final-card");

    if (rollBox) rollBox.style.display = "block";
    if (skipBtn) skipBtn.style.display = "inline-block";
    if (finalCard) finalCard.classList.remove("show");

    const treatBtn = document.getElementById("final-treat-btn");
    if (treatBtn) {
        const msg = encodeURIComponent(CONFIG.whatsappMessage);
        treatBtn.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`;
    }

    const finalLineEl = document.getElementById("credits-final-line");
    if (finalLineEl) finalLineEl.innerText = CONFIG.finalLine;

    const finalImg = document.getElementById("credits-final-img");
    if (finalImg) {
        finalImg.onerror = () => {
            finalImg.onerror = null;
            finalImg.src = CONFIG.finalPhotoFallback;
        };
        finalImg.src = CONFIG.finalPhoto;
    }

    addTimeout(() => revealFinalCardNow(), 28000);
}

function revealFinalCardNow() {
    const rollBox = document.getElementById("credits-roll-box");
    const skipBtn = document.getElementById("credits-skip-btn");
    const finalCard = document.getElementById("credits-final-card");

    if (rollBox) rollBox.style.display = "none";
    if (skipBtn) skipBtn.style.display = "none";
    if (finalCard) finalCard.classList.add("show");
}

function replayExperience() {
    state.clapperStarted = false;
    state.prologueIndex = 0;
    state.stageStep = 1;
    state.letterIndex = 0;
    state.candlesRemaining = 5;
    state.blossomClicked = false;

    const playBtn = document.getElementById("clapper-play-btn");
    if (playBtn) playBtn.disabled = false;
    const stick = document.getElementById("clapper-stick");
    if (stick) stick.classList.remove("snapped");

    // Reset Scene 3 (#scene-stage) DOM state
    const stage = document.getElementById("scene-stage");
    const heading = document.getElementById("stage-heading");
    const desc = document.getElementById("stage-desc");
    const stageBtn = document.getElementById("stage-action-btn");
    const balloonsBox = document.getElementById("balloons-floating-box");
    if (stage) stage.classList.remove("stage-spotlights-active");
    if (heading) heading.innerText = "The Auditorium Is Quiet";
    if (desc) desc.innerText = "Before the grand revelation, every theater needs light, color, and drama.";
    if (stageBtn) stageBtn.innerHTML = "<span>✨ Turn On The Lights</span>";
    if (balloonsBox) balloonsBox.innerHTML = "";
    document.querySelectorAll(".fairy-bulb").forEach(b => b.classList.remove("lit"));

    // Reset cake, curtains, credits, footer heart & OST lyric subtitle
    document.querySelectorAll(".candle").forEach(c => c.classList.remove("blown"));
    const glow = document.getElementById("cake-ambient-glow");
    const blowAllWrap = document.getElementById("cake-blow-all-wrap");
    const wishCounter = document.getElementById("cake-wish-counter");
    const banner = document.getElementById("cake-celebration-banner");
    const continueWrap = document.getElementById("cake-continue-wrap");
    const instruction = document.getElementById("cake-instruction");
    if (glow) glow.classList.remove("dimmed");
    if (blowAllWrap) blowAllWrap.style.display = "block";
    if (wishCounter) wishCounter.innerText = "🕯️ 5 Candles Lit · Tap to Blow";
    if (banner) banner.style.display = "none";
    if (continueWrap) continueWrap.style.display = "none";
    if (instruction) instruction.style.display = "block";

    const curtain = document.getElementById("scene-curtain");
    if (curtain) curtain.classList.remove("curtain-open");

    const finalCard = document.getElementById("credits-final-card");
    if (finalCard) finalCard.classList.remove("show");

    const heart = document.getElementById("footer-heart-btn");
    if (heart) heart.classList.remove("pulse");

    const lyricLabel = document.getElementById("ost-dock-lyric-status");
    if (lyricLabel) lyricLabel.innerText = CONFIG.song.artist;

    goToScene("scene-clapper");
}

/* ==========================================================================
   EASTER EGG & AMBIENT PARTICLE CANVAS
   ========================================================================== */
function handleHeartTap() {
    state.heartTapCount++;
    if (state.heartTapTimer) clearTimeout(state.heartTapTimer);
    state.heartTapTimer = setTimeout(() => { state.heartTapCount = 0; }, 2000);

    if (state.heartTapCount >= 3) {
        state.heartTapCount = 0;
        document.getElementById("easter-secret-text").innerText = CONFIG.secretMessage;
        document.getElementById("easter-modal").classList.add("active");
        playChimeSound(true);
    }
}

function closeEasterEgg(e) {
    if (e && e.target.closest(".easter-card") && !e.target.closest("button")) return;
    document.getElementById("easter-modal").classList.remove("active");
}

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
        if (!document.hidden) requestAnimationFrame(render);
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
   AUTO DEVICE DETECTION & RESPONSIVE VIEWPORT ENGINE
   ========================================================================== */
function detectDeviceProfile() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isTouch = window.matchMedia("(pointer: coarse)").matches || ("ontouchstart" in window);

    document.body.classList.toggle("device-touch", isTouch);
    document.body.classList.toggle("device-desktop", !isTouch);
    document.body.classList.toggle("device-mobile", w <= 600);
    document.body.classList.toggle("device-tablet", w > 600 && w <= 1024);
    document.body.classList.toggle("device-laptop", w > 1024);
    document.body.classList.toggle("device-landscape", w > h && h < 600);
}

window.addEventListener("resize", detectDeviceProfile);
window.addEventListener("orientationchange", () => setTimeout(detectDeviceProfile, 120));

/* ==========================================================================
   INITIALIZATION & WINDOW EXPORTS
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
    detectDeviceProfile();
    const clapperDirector = document.getElementById("clapper-director-val");
    if (clapperDirector) clapperDirector.innerText = CONFIG.directedBy.toUpperCase();

    const urlParams = new URLSearchParams(window.location.search);
    const isPreview = urlParams.get("preview") === "1";
    const sceneParam = urlParams.get("scene");
    const targetDate = new Date(CONFIG.unlockDate).getTime();
    const now = Date.now();

    if (sceneParam && document.getElementById(`scene-${sceneParam}`)) {
        if (sceneParam !== "countdown" && sceneParam !== "blossom" && sceneParam !== "bubu-invite" && sceneParam !== "photo-loop" && sceneParam !== "gallery") {
            document.body.classList.add("letterbox-active");
        }
        goToScene(`scene-${sceneParam}`);
    } else if (isPreview) {
        goToScene("scene-bubu-invite");
    } else {
        // Run goToScene FIRST so clearAllSceneTimers() doesn't cancel initCountdown()
        goToScene("scene-countdown");
        initCountdown();
    }

    initParticleCanvas();

    // First-gesture music unlock so song starts right on the YES/NO page even if browser blocks unmuted autoplay
    const unlockMusicOnce = () => {
        if (state.currentScene !== "scene-countdown" && !state.audioPlaying) {
            ensureMusicPlaying(65);
        }
        document.removeEventListener("pointerdown", unlockMusicOnce);
        document.removeEventListener("keydown", unlockMusicOnce);
    };
    document.addEventListener("pointerdown", unlockMusicOnce, { passive: true });
    document.addEventListener("keydown", unlockMusicOnce, { passive: true });
});

window.unlockPremiere = unlockPremiere;
window.handleBubuYes = handleBubuYes;
window.handleBubuNo = handleBubuNo;
window.handleBubuTryAgain = handleBubuTryAgain;
window.handleBlossomClick = handleBlossomClick;
window.pressPin = pressPin;
window.backspacePin = backspacePin;
window.resetPinInput = resetPinInput;
window.startMovieExperience = startMovieExperience;
window.handlePrologueTap = handlePrologueTap;
window.proceedFromPrologue = proceedFromPrologue;
window.advanceStage = advanceStage;
window.handleLetterCardTap = handleLetterCardTap;
window.nextLetterCard = nextLetterCard;
window.scatterPolaroids = scatterPolaroids;
window.proceedAfterGallery = proceedAfterGallery;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.lightboxNav = lightboxNav;
window.closeOpenWhenModal = closeOpenWhenModal;
window.revealAllTributeLines = revealAllTributeLines;
window.blowCandle = blowCandle;
window.blowAllCandles = blowAllCandles;
window.proceedAfterCake = proceedAfterCake;
window.toggleVoiceNote = toggleVoiceNote;
window.revealFinalCardNow = revealFinalCardNow;
window.replayExperience = replayExperience;
window.handleHeartTap = handleHeartTap;
window.closeEasterEgg = closeEasterEgg;
window.toggleOstDock = toggleOstDock;
window.toggleAudio = toggleAudio;
window.retryMusic = retryMusic;
window.goToScene = goToScene;
