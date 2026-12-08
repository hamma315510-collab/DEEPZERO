
// ==========================================
// DEEPZERO V5 — IMMERSION UPDATE
// ==========================================

let dzAudio = null;
let dzSoundEnabled = false;
let dzSoundNodes = [];
let dzNotifications = null;
let dzNotificationTimer = null;
let dzGlitchTimer = null;

let dzDiscovered = new Set();

try {
    const saved = JSON.parse(
        localStorage.getItem("dzDiscovered") || "[]"
    );

    if (Array.isArray(saved)) {
        dzDiscovered = new Set(saved);
    }
} catch (error) {}

// ==========================================
// V5 INTERFACE
// ==========================================

const dzPanel = document.createElement("div");

dzPanel.id = "dzPanel";
dzPanel.hidden = true;

dzPanel.innerHTML = `
    <button id="dzSound" title="Toggle sound">
        SOUND OFF
    </button>

    <button id="dzStats">
        DISCOVERIES
    </button>

    <span class="dz-online">
        ● VIRTUAL NETWORK
    </span>
`;

document.body.appendChild(dzPanel);

const dzNotification = document.createElement("div");

dzNotification.id = "dzNotification";
dzNotification.hidden = true;

dzNotification.innerHTML = `
    <div class="dz-notification-header">
        ◈ DEEPZERO SYSTEM
    </div>

    <p id="dzNotificationText"></p>

    <button id="dzCloseNotification">
        DISMISS
    </button>
`;

document.body.appendChild(dzNotification);

const dzGlitch = document.createElement("div");

dzGlitch.id = "dzGlitch";

document.body.appendChild(dzGlitch);

// ==========================================
// SOUND SYSTEM
// ==========================================

async function toggleDzSound() {

    const button = document.getElementById("dzSound");

    if (dzSoundEnabled) {

        dzSoundEnabled = false;

        dzSoundNodes.forEach(node => {
            try {
                node.stop();
            } catch (error) {}
        });

        dzSoundNodes = [];

        if (dzAudio) {
            await dzAudio.suspend();
        }

        button.textContent = "SOUND OFF";

        button.classList.remove("dz-active");

        return;
    }

    try {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) {
            showDzNotification(
                "Audio is unavailable in this browser."
            );
            return;
        }

        if (!dzAudio) {
            dzAudio = new AudioContextClass();
        }

        await dzAudio.resume();

        const volume = dzAudio.createGain();

        volume.gain.value = 0.035;

        volume.connect(dzAudio.destination);

        const frequencies = [48, 72, 96];

        frequencies.forEach((frequency, i) => {

            const oscillator =
                dzAudio.createOscillator();

            const gain = dzAudio.createGain();

            oscillator.type = "sine";

            oscillator.frequency.value = frequency;

            gain.gain.value = 0.3 / (i + 1);

            oscillator.connect(gain);

            gain.connect(volume);

            oscillator.start();

            dzSoundNodes.push(oscillator);
        });

        dzSoundEnabled = true;

        button.textContent = "SOUND ON";

        button.classList.add("dz-active");

    } catch (error) {

        showDzNotification(
            "Audio could not be initialized."
        );
    }
}

document.getElementById("dzSound").onclick =
    toggleDzSound;

// ==========================================
// NAVIGATION SOUND
// ==========================================

function dzNavigationSound() {

    if (!dzSoundEnabled || !dzAudio) return;

    const oscillator = dzAudio.createOscillator();

    const gain = dzAudio.createGain();

    const now = dzAudio.currentTime;

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(180, now);

    oscillator.frequency.exponentialRampToValueAtTime(
        65,
        now + 0.18
    );

    gain.gain.setValueAtTime(0.025, now);

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.2
    );

    oscillator.connect(gain);

    gain.connect(dzAudio.destination);

    oscillator.start();

    oscillator.stop(now + 0.21);
}

// ==========================================
// GLITCH TRANSITION
// ==========================================

function activateDzGlitch() {

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) return;

    clearTimeout(dzGlitchTimer);

    dzGlitch.classList.remove("dz-glitch-active");

    void dzGlitch.offsetWidth;

    dzGlitch.classList.add("dz-glitch-active");

    dzGlitchTimer = setTimeout(() => {

        dzGlitch.classList.remove(
            "dz-glitch-active"
        );

    }, 350);
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================

function showDzNotification(message) {

    clearTimeout(dzNotificationTimer);

    document.getElementById(
        "dzNotificationText"
    ).textContent = message;

    dzNotification.hidden = false;

    dzNotificationTimer = setTimeout(() => {

        dzNotification.hidden = true;

    }, 6500);
}

document.getElementById(
    "dzCloseNotification"
).onclick = () => {

    dzNotification.hidden = true;

};

const dzMessages = [
    "A fictional transmission has been detected.",
    "UNKNOWN_000 is waiting in DEAD CHAT.",
    "A recovered recording is available in LOST MEDIA.",
    "The virtual signal from Room 666 is unstable.",
    "Check the archives for hidden information.",
    "PROJECT ZERO remains active.",
    "An encrypted message has been recovered."
];

function startDzNotifications() {

    clearInterval(dzNotifications);

    dzNotifications = setInterval(() => {

        if (document.hidden) return;

        const message = dzMessages[
            Math.floor(Math.random() * dzMessages.length)
        ];

        showDzNotification(message);

    }, 45000);
}

// ==========================================
// ACHIEVEMENTS
// ==========================================

const dzAchievements = [
    {
        name: "FIRST CONNECTION",
        description: "Enter the DEEPZERO network.",
        condition: () => dzDiscovered.has("home")
    },
    {
        name: "THE OBSERVER",
        description: "Discover RED ROOM 666.",
        condition: () => dzDiscovered.has("redroom")
    },
    {
        name: "UNKNOWN CONTACT",
        description: "Discover DEAD CHAT.",
        condition: () => dzDiscovered.has("deadchat")
    },
    {
        name: "SECRET HUNTER",
        description: "Unlock PROJECT ZERO.",
        condition: () => projectUnlocked
    },
    {
        name: "DEEP EXPLORER",
        description: "Unlock Level 2.",
        condition: () => unlockedLevel >= 2
    },
    {
        name: "SURVEILLANCE",
        description: "Discover ZERO CAM.",
        condition: () => dzDiscovered.has("zerocam")
    },
    {
        name: "THE ARCHIVIST",
        description: "Discover LOST MEDIA.",
        condition: () => dzDiscovered.has("lostmedia")
    },
    {
        name: "TERMINAL OPERATOR",
        description: "Discover DARK TERMINAL.",
        condition: () => dzDiscovered.has("terminal")
    },
    {
        name: "INTO THE ABYSS",
        description: "Unlock Level 4.",
        condition: () => unlockedLevel >= 4
    },
    {
        name: "ZERO POINT",
        description: "Unlock the final level.",
        condition: () => unlockedLevel >= 5
    }
];

let dzEarned = new Set();

try {

    const saved = JSON.parse(
        localStorage.getItem("dzEarned") || "[]"
    );

    if (Array.isArray(saved)) {
        dzEarned = new Set(saved);
    }

} catch (error) {}

function checkDzAchievements() {

    dzAchievements.forEach(achievement => {

        if (
            achievement.condition() &&
            !dzEarned.has(achievement.name)
        ) {

            dzEarned.add(achievement.name);

            showDzNotification(
                "ACHIEVEMENT UNLOCKED: " +
                achievement.name
            );
        }
    });

    try {

        localStorage.setItem(
            "dzEarned",
            JSON.stringify([...dzEarned])
        );

    } catch (error) {}
}

// ==========================================
// DISCOVERY PAGE
// ==========================================

function renderDzStats() {

    const completed = dzAchievements.filter(
        achievement => achievement.condition()
    ).length;

    screen.innerHTML = `
        <div class="dz-stats-page">

            <h1>EXPLORER PROFILE</h1>

            <p>IDENTITY: ANONYMOUS</p>

            <div class="dz-stat-grid">

                <div class="dz-stat">

                    <strong>${dzDiscovered.size}</strong>

                    <span>DISCOVERED PAGES</span>

                </div>

                <div class="dz-stat">

                    <strong>0${unlockedLevel}</strong>

                    <span>NETWORK LEVEL</span>

                </div>

                <div class="dz-stat">

                    <strong>
                        ${completed}/${dzAchievements.length}
                    </strong>

                    <span>ACHIEVEMENTS</span>

                </div>

            </div>

            <h2>// ACHIEVEMENTS</h2>

            <div class="dz-achievements">

                ${dzAchievements.map(achievement => {

                    const earned =
                        achievement.condition();

                    return `
                        <div class="dz-achievement
                            ${earned ? "dz-earned" : ""}">

                            <div class="dz-achievement-icon">
                                ${earned ? "◆" : "◇"}
                            </div>

                            <div>

                                <h3>${achievement.name}</h3>

                                <p>
                                    ${achievement.description}
                                </p>

                                <small>
                                    ${earned
                                        ? "UNLOCKED"
                                        : "LOCKED"}
                                </small>

                            </div>

                        </div>
                    `;

                }).join("")}

            </div>

            <button onclick="navigate('home')">
                RETURN TO NETWORK
            </button>

            <p class="dz-fiction">
                FICTIONAL EXPLORER PROFILE
            </p>

        </div>
    `;
}

document.getElementById("dzStats").onclick =
    () => navigate("discoveries");

// ==========================================
// CONNECT V5 TO THE BROWSER
// ==========================================

const dzPreviousRender = render;

render = function(id) {

    if (id === "discoveries") {

        renderDzStats();

    } else {

        dzPreviousRender(id);

    }

    const regularSite = sites.some(
        site => site.id === id
    );

    const expansionSite = expansionSites.find(
        site => site.id === id
    );

    const validLevel =
        /^level[2-5]$/.test(id) &&
        Number(id.slice(5)) <= unlockedLevel;

    const canDiscover =
        id === "home" ||
        regularSite ||
        validLevel ||
        (id === "project-zero" && projectUnlocked) ||
        (expansionSite &&
            unlockedLevel >= expansionSite.level);

    if (canDiscover) {

        dzDiscovered.add(id);

        try {

            localStorage.setItem(
                "dzDiscovered",
                JSON.stringify([...dzDiscovered])
            );

        } catch (error) {}
    }

    checkDzAchievements();
};

const dzPreviousNavigate = navigate;

navigate = function(id, saveHistory = true) {

    dzPreviousNavigate(id, saveHistory);

    activateDzGlitch();

    dzNavigationSound();
};

// ==========================================
// START V5 AFTER ACCEPTING THE WARNING
// ==========================================

document.getElementById("accept")
    .addEventListener("click", () => {

        dzPanel.hidden = false;

        startDzNotifications();

    });

// ==========================================
// END OF DEEPZERO V5
// ==========================================
