
// ==========================================
// DEEPZERO V4 — EXPANSION
// ==========================================

const expansionSites = [
    {
        id: "zerocam",
        name: "ZERO CAM",
        description: "Abandoned surveillance network.",
        level: 2,
        open: renderZeroCam
    },
    {
        id: "lostmedia",
        name: "LOST MEDIA",
        description: "Forgotten fictional recordings.",
        level: 2,
        open: renderLostMedia
    },
    {
        id: "terminal",
        name: "DARK TERMINAL",
        description: "Restricted virtual command system.",
        level: 3,
        open: renderDarkTerminal
    }
];

// ==========================================
// CONNECT EXPANSION TO ORIGINAL BROWSER
// ==========================================

const originalRender = render;

render = function(id) {

    const destination = expansionSites.find(
        site => site.id === id
    );

    if (destination) {

        if (unlockedLevel < destination.level) {

            screen.innerHTML = `
                <div class="exp-denied">

                    <div class="exp-lock">🔒</div>

                    <h1>ACCESS DENIED</h1>

                    <p>
                        LEVEL 0${destination.level}
                        CLEARANCE REQUIRED
                    </p>

                    <button onclick="navigate('levels')">
                        NETWORK LEVELS
                    </button>

                </div>
            `;

            return;
        }

        destination.open();
        return;
    }

    originalRender(id);

    if (/^level[2-5]$/.test(id)) {

        const number = Number(id.slice(5));

        if (number <= unlockedLevel) {
            addExpansionDirectory(number);
        }
    }
};

function addExpansionDirectory(level) {

    const destinations = expansionSites.filter(
        site => site.level === level
    );

    if (!destinations.length) return;

    const layer = screen.querySelector(".deep-layer");

    if (!layer) return;

    const directory = document.createElement("section");

    directory.className = "exp-directory";

    directory.innerHTML = `
        <h2>// DISCOVERED DESTINATIONS</h2>

        <div class="exp-grid">

            ${destinations.map(site => `
                <button class="exp-site"
                    onclick="navigate('${site.id}')">

                    <h3>◈ ${site.name}</h3>

                    <p>${site.description}</p>

                    <small>zero://${site.id}</small>

                </button>
            `).join("")}

        </div>
    `;

    layer.appendChild(directory);
}

// ==========================================
// ZERO CAM
// ==========================================

let selectedCamera = 0;

const zeroCameras = [
    {
        name: "ENTRANCE",
        status: "ONLINE",
        type: "corridor",
        message: "No movement detected."
    },
    {
        name: "UNDERGROUND LAB",
        status: "ONLINE",
        type: "laboratory",
        message: "Temperature sensor unavailable."
    },
    {
        name: "STORAGE ROOM",
        status: "ONLINE",
        type: "storage",
        message: "Unknown object detected."
    },
    {
        name: "SECTOR 404",
        status: "OFFLINE",
        type: "offline",
        message: "Connection terminated."
    },
    {
        name: "ABANDONED HALL",
        status: "ONLINE",
        type: "corridor",
        message: "Motion detected. Simulation only."
    },
    {
        name: "PROJECT ZERO",
        status: "RESTRICTED",
        type: "restricted",
        message: "LEVEL 03 clearance required."
    }
];

function renderZeroCam() {

    screen.innerHTML = `
        <div class="zerocam">

            <div class="exp-header">

                <h1>ZERO CAM</h1>

                <span>● VIRTUAL SURVEILLANCE</span>

            </div>

            <p class="exp-muted">
                NETWORK ID: ZC-000666
            </p>

            <div class="camera-layout">

                <div>

                    <div id="cameraFeed"></div>

                    <div id="cameraDetails"></div>

                </div>

                <div class="camera-list">

                    <h3>CAMERA DIRECTORY</h3>

                    ${zeroCameras.map((camera, i) => `
                        <button
                            class="camera-button"
                            data-camera="${i}"
                            onclick="selectZeroCamera(${i})">

                            <strong>CAM_00${i + 1}</strong>

                            <span>${camera.name}</span>

                            <small>${camera.status}</small>

                        </button>
                    `).join("")}

                </div>

            </div>

            <button onclick="navigate('level2')">
                DISCONNECT
            </button>

            <p class="exp-note">
                FICTIONAL CAMERAS — NO REAL SURVEILLANCE
            </p>

        </div>
    `;

    selectZeroCamera(selectedCamera);
}

function selectZeroCamera(index) {

    const camera = zeroCameras[index];

    if (!camera) return;

    selectedCamera = index;

    const feed = document.getElementById("cameraFeed");

    const details =
        document.getElementById("cameraDetails");

    if (!feed || !details) return;

    const blocked =
        camera.type === "restricted" &&
        unlockedLevel < 3;

    const offline = camera.type === "offline";

    feed.innerHTML = `
        <div class="camera-screen ${camera.type}">

            <div class="camera-noise"></div>

            <div class="camera-overlay">

                <span>CAM_00${index + 1}</span>

                <span>
                    ${blocked || offline
                        ? "● NO SIGNAL"
                        : "● SIMULATED REC"}
                </span>

            </div>

            ${blocked || offline ? `

                <div class="camera-error">

                    ${blocked
                        ? "ACCESS RESTRICTED"
                        : "SIGNAL LOST"}

                </div>

            ` : `

                <div class="camera-scene">

                    <div class="scene-wall"></div>

                    <div class="scene-door"></div>

                    <div class="scene-floor"></div>

                    <div class="scene-object"></div>

                </div>

            `}

            <div class="camera-timestamp">

                VIRTUAL FEED // CAM_00${index + 1}

            </div>

        </div>
    `;

    details.innerHTML = `
        <div class="camera-details">

            <h3>${camera.name}</h3>

            <p>
                STATUS:
                ${blocked
                    ? "RESTRICTED"
                    : offline
                        ? "OFFLINE"
                        : "ONLINE"}
            </p>

            <p>
                ${camera.type === "restricted" && !blocked
                    ? "Recovered transmission: ABYSS000"
                    : camera.message}
            </p>

        </div>
    `;

    document.querySelectorAll(".camera-button")
        .forEach(button => {

            button.classList.toggle(
                "camera-active",
                Number(button.dataset.camera) === index
            );

        });
}

// ==========================================
// LOST MEDIA
// ==========================================

let lostMediaTimer = null;

const lostRecordings = [
    {
        title: "THE LAST TRANSMISSION",
        date: "1998-11-06",
        duration: 18,
        type: "VHS",
        frames: [
            "RECOVERING SIGNAL...",
            "TRANSMISSION 001",
            "THE NETWORK IS STILL ACTIVE",
            "END OF TRANSMISSION"
        ]
    },
    {
        title: "UNKNOWN BROADCAST",
        date: "2003-04-17",
        duration: 20,
        type: "TV",
        frames: [
            "CHANNEL 000",
            "PLEASE STAND BY",
            "UNKNOWN SOURCE DETECTED",
            "SIGNAL TERMINATED"
        ]
    },
    {
        title: "SECTOR 404",
        date: "2006-09-12",
        duration: 16,
        type: "VHS",
        frames: [
            "FILE_404",
            "IDENTITY: NULL",
            "IDENTIFICATION NUMBER: 404",
            "ACCESS CODE: NULL404"
        ]
    },
    {
        title: "PROJECT ZERO — TAPE 01",
        date: "2010-01-01",
        duration: 24,
        type: "ARCHIVE",
        frames: [
            "PROJECT ZERO",
            "EXPERIMENT 000",
            "THE NETWORK HAS FIVE LAYERS",
            "FIND THE ZERO POINT"
        ]
    }
];

function renderLostMedia() {

    clearInterval(lostMediaTimer);

    screen.innerHTML = `
        <div class="lostmedia">

            <div class="exp-header">

                <h1>LOST MEDIA ARCHIVE</h1>

                <span>4 RECOVERED RECORDINGS</span>

            </div>

            <p class="exp-muted">

                A fictional archive of forgotten transmissions.

            </p>

            <div class="vhs-player">

                <div id="vhsScreen">

                    <div class="vhs-static"></div>

                    <div id="vhsText">
                        NO TAPE INSERTED
                    </div>

                </div>

                <div class="vhs-controls">

                    <span id="vhsTime">00:00 / 00:00</span>

                    <button onclick="stopLostMedia()">
                        ■ STOP
                    </button>

                </div>

                <div class="vhs-progress">

                    <div id="vhsProgress"></div>

                </div>

            </div>

            <div class="recording-grid">

                ${lostRecordings.map((record, i) => `

                    <div class="recording-card">

                        <div class="tape-icon">▣</div>

                        <small>
                            FILE_00${i + 1} // ${record.type}
                        </small>

                        <h3>${record.title}</h3>

                        <p>${record.date}</p>

                        <p>DURATION: ${record.duration}s</p>

                        <button onclick="playLostMedia(${i})">
                            ▶ PLAY RECORDING
                        </button>

                    </div>

                `).join("")}

            </div>

            <button onclick="navigate('level2')">
                RETURN TO NETWORK
            </button>

            <p class="exp-note">
                ORIGINAL FICTIONAL TEXT ANIMATIONS
            </p>

        </div>
    `;
}

function formatTapeTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0")
        + ":"
        + String(remaining).padStart(2, "0");
}

function playLostMedia(index) {

    clearInterval(lostMediaTimer);

    const record = lostRecordings[index];

    if (!record) return;

    const player = document.getElementById("vhsScreen");

    if (!player) return;

    let elapsed = 0;

    function updateTape() {

        if (
            currentPage !== "lostmedia" ||
            document.getElementById("vhsScreen") !== player
        ) {

            clearInterval(lostMediaTimer);
            return;
        }

        const frame = Math.min(
            record.frames.length - 1,
            Math.floor(
                elapsed / record.duration
                * record.frames.length
            )
        );

        document.getElementById("vhsText")
            .textContent = record.frames[frame];

        document.getElementById("vhsTime")
            .textContent =
                formatTapeTime(elapsed) + " / " +
                formatTapeTime(record.duration);

        document.getElementById("vhsProgress")
            .style.width =
                (elapsed / record.duration * 100) + "%";

        if (elapsed >= record.duration) {

            clearInterval(lostMediaTimer);

            document.getElementById("vhsText")
                .textContent = "END OF TAPE";

            return;
        }

        elapsed++;
    }

    updateTape();

    lostMediaTimer = setInterval(updateTape, 1000);
}

function stopLostMedia() {

    clearInterval(lostMediaTimer);

    const text = document.getElementById("vhsText");

    if (!text) return;

    text.textContent = "PLAYBACK STOPPED";

    document.getElementById("vhsProgress")
        .style.width = "0%";

    document.getElementById("vhsTime")
        .textContent = "00:00 / 00:00";
}

// ==========================================
// DARK TERMINAL
// ==========================================

function renderDarkTerminal() {

    screen.innerHTML = `
        <div class="dark-terminal">

            <div class="exp-header">

                <h1>DARK TERMINAL</h1>

                <span>● VIRTUAL SYSTEM ONLINE</span>

            </div>

            <div class="terminal-window">

                <div id="terminalOutput"></div>

                <div class="terminal-command">

                    <span>guest@deepzero:~$</span>

                    <input id="terminalInput"
                        autocomplete="off"
                        spellcheck="false"
                        maxlength="150"
                        placeholder="Type a command...">

                </div>

            </div>

            <div class="terminal-actions">

                <button onclick="runTerminalCommand('help')">
                    HELP
                </button>

                <button onclick="runTerminalCommand('scan')">
                    SCAN
                </button>

                <button onclick="runTerminalCommand('files')">
                    FILES
                </button>

                <button onclick="navigate('level3')">
                    EXIT
                </button>

            </div>

            <p class="exp-note">
                VIRTUAL TERMINAL — NO REAL SYSTEM ACCESS
            </p>

        </div>
    `;

    terminalPrint("DEEPZERO TERMINAL [VERSION 4.0]");
    terminalPrint("Initializing virtual environment...");
    terminalPrint("Connection established.");
    terminalPrint("Type 'help' to display available commands.");
    terminalPrint("----------------------------------------");

    const input = document.getElementById("terminalInput");

    input.onkeydown = event => {

        if (event.key === "Enter") {

            const command = input.value.trim();

            input.value = "";

            runTerminalCommand(command);
        }
    };

    input.focus();
}

function terminalPrint(text, type = "") {

    const output =
        document.getElementById("terminalOutput");

    if (!output) return;

    const line = document.createElement("div");

    line.className = "terminal-line " + type;

    line.textContent = text;

    output.appendChild(line);

    output.scrollTop = output.scrollHeight;
}

function runTerminalCommand(raw) {

    if (currentPage !== "terminal") return;

    raw = raw.trim();

    if (!raw) return;

    terminalPrint(
        "guest@deepzero:~$ " + raw,
        "terminal-user"
    );

    const parts = raw.toLowerCase().split(/\s+/);

    const command = parts.shift();

    const argument = parts.join(" ");

    switch (command) {

        case "help":

            terminalPrint("AVAILABLE COMMANDS:");
            terminalPrint("help           Show commands");
            terminalPrint("scan           List virtual nodes");
            terminalPrint("status         Network status");
            terminalPrint("files          List fictional files");
            terminalPrint("read <file>    Read fictional file");
            terminalPrint("connect <node> Open internal page");
            terminalPrint("decrypt <hex>  Decode text");
            terminalPrint("whoami         Virtual identity");
            terminalPrint("clear          Clear terminal");
            terminalPrint("exit           Disconnect");

            break;

        case "scan":

            terminalPrint("Scanning fictional network...");
            terminalPrint("[ONLINE] zero://zerocam");
            terminalPrint("[ONLINE] zero://lostmedia");
            terminalPrint("[ONLINE] zero://archives");
            terminalPrint("[ONLINE] zero://deadchat");
            terminalPrint("[HIDDEN] zero://level4");

            break;

        case "status":

            terminalPrint("NETWORK: DEEPZERO");
            terminalPrint("CONNECTION: SIMULATED");
            terminalPrint("CLEARANCE: LEVEL 0" + unlockedLevel);
            terminalPrint("REAL NETWORK ACCESS: DISABLED");

            break;

        case "whoami":

            terminalPrint("USER: ANONYMOUS");
            terminalPrint("ROLE: EXPLORER");
            terminalPrint("IDENTITY: FICTIONAL");

            break;

        case "files":

            terminalPrint("project_zero.txt");
            terminalPrint("sector404.log");
            terminalPrint("abyss.enc");

            break;

        case "read":

            if (argument === "project_zero.txt") {

                terminalPrint("PROJECT ZERO — DOCUMENT 000");
                terminalPrint("The network contains five layers.");

            } else if (argument === "sector404.log") {

                terminalPrint("USER: NULL");
                terminalPrint("IDENTIFICATION: 404");

            } else if (argument === "abyss.enc") {

                terminalPrint("ENCRYPTED TRANSMISSION:");
                terminalPrint("41 42 59 53 53 30 30 30");
                terminalPrint("Use the decrypt command.");

            } else {

                terminalPrint(
                    "FILE NOT FOUND",
                    "terminal-error"
                );
            }

            break;

        case "decrypt":

            const hex = argument.replace(/\s/g, "");

            if (
                !hex ||
                hex.length % 2 !== 0 ||
                !/^[0-9a-f]+$/i.test(hex)
            ) {

                terminalPrint(
                    "Invalid hexadecimal text.",
                    "terminal-error"
                );

                break;
            }

            const decoded = hex.match(/.{2}/g)
                .map(byte =>
                    String.fromCharCode(parseInt(byte, 16))
                )
                .join("");

            terminalPrint("DECODED: " + decoded);

            break;

        case "connect":

            const destination =
                argument.replace(/^zero:\/\//, "");

            const allowed = [
                "home",
                "wiki",
                "zerocam",
                "lostmedia",
                "archives",
                "deadchat",
                "blackmail",
                "levels",
                "level2",
                "level3",
                "level4",
                "level5",
                "redroom"
            ];

            if (allowed.includes(destination)) {

                navigate(destination);

            } else {

                terminalPrint(
                    "UNKNOWN INTERNAL DESTINATION",
                    "terminal-error"
                );
            }

            break;

        case "clear":

            document.getElementById("terminalOutput")
                .innerHTML = "";

            break;

        case "exit":

            navigate("level3");

            break;

        default:

            terminalPrint(
                "COMMAND NOT FOUND. Type 'help'.",
                "terminal-error"
            );
    }
}

// ==========================================
// CLEAN UP EXPANSION TIMERS
// ==========================================

const originalStopTimers = stopTimers;

stopTimers = function() {

    originalStopTimers();

    clearInterval(lostMediaTimer);

    lostMediaTimer = null;
};

// ==========================================
// END OF EXPANSION V4
// ==========================================
