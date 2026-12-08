
// ==========================================
// DEEPZERO V3 — COMPLETE JAVASCRIPT
// ==========================================

const screen = document.getElementById("screen");
const address = document.getElementById("address");

let currentPage = "home";
let browserHistory = [];
let historyIndex = -1;
let visited = [];

let redRoomTimer = null;
let deadChatTimer = null;
let projectUnlocked = false;
let openedMails = new Set();
let unlockedLevel = 1;

// ==========================================
// SAVE PROGRESS
// ==========================================

try {
    unlockedLevel = Math.max(
        1,
        Math.min(
            5,
            Math.floor(
                Number(localStorage.getItem("deepzeroLevel")) || 1
            )
        )
    );

    projectUnlocked =
        localStorage.getItem("deepzeroProject") === "true";

} catch (error) {
    unlockedLevel = 1;
}

// ==========================================
// NETWORK DIRECTORY
// ==========================================

const sites = [
    {
        id: "wiki",
        name: "HIDDEN WIKI",
        description: "The directory of the hidden network."
    },
    {
        id: "forum",
        name: "ANONYMOUS FORUM",
        description: "Unknown users. Forgotten conversations."
    },
    {
        id: "market",
        name: "DARK MARKET",
        description: "Rare fictional artifacts and objects."
    },
    {
        id: "archives",
        name: "SECRET ARCHIVES",
        description: "Restricted fictional documents."
    },
    {
        id: "mystery",
        name: "MYSTERY ROOM",
        description: "Something is waiting inside."
    },
    {
        id: "encrypted",
        name: "ENCRYPTED MESSAGES",
        description: "Decode the unknown transmission."
    },
    {
        id: "ghost",
        name: "GHOST NETWORK",
        description: "Signals from a forgotten network."
    },
    {
        id: "knowledge",
        name: "CYBER KNOWLEDGE",
        description: "Learn about internet privacy."
    },
    {
        id: "redroom",
        name: "RED ROOM 666",
        description: "An unknown fictional broadcast."
    },
    {
        id: "blackmail",
        name: "BLACK MAIL",
        description: "Your anonymous fictional mailbox."
    },
    {
        id: "deadchat",
        name: "DEAD CHAT",
        description: "Someone is waiting for you."
    },
    {
        id: "levels",
        name: "NETWORK LEVELS",
        description: "Explore deeper layers of DEEPZERO."
    }
];

// ==========================================
// ACCEPT WARNING
// ==========================================

document.getElementById("accept").onclick = () => {
    document.getElementById("warning").hidden = true;
    document.getElementById("browser").hidden = false;

    navigate("home");
};

// ==========================================
// BROWSER SYSTEM
// ==========================================

function stopTimers() {
    clearInterval(redRoomTimer);
    clearTimeout(deadChatTimer);

    redRoomTimer = null;
    deadChatTimer = null;
}

function navigate(id, saveHistory = true) {

    stopTimers();

    currentPage = id;
    address.value = "zero://" + id;

    if (saveHistory) {

        browserHistory = browserHistory.slice(
            0,
            historyIndex + 1
        );

        browserHistory.push(id);
        historyIndex = browserHistory.length - 1;

        visited.push({
            id: id,
            time: new Date().toLocaleTimeString()
        });
    }

    render(id);

    document.getElementById("back").disabled =
        historyIndex <= 0;

    document.getElementById("forward").disabled =
        historyIndex >= browserHistory.length - 1;

    window.scrollTo(0, 0);
}

function render(id) {

    switch (id) {

        case "home":
            renderHome();
            break;

        case "wiki":
            renderWiki();
            break;

        case "forum":
            renderForum();
            break;

        case "market":
            renderMarket();
            break;

        case "archives":
            renderArchives();
            break;

        case "mystery":
            renderMystery();
            break;

        case "encrypted":
            renderEncrypted();
            break;

        case "ghost":
            renderGhost();
            break;

        case "knowledge":
            renderKnowledge();
            break;

        case "redroom":
            renderRedRoom();
            break;

        case "blackmail":
            renderBlackMail();
            break;

        case "deadchat":
            renderDeadChat();
            break;

        case "levels":
            renderLevels();
            break;

        case "level2":
        case "level3":
        case "level4":
        case "level5":
            renderDeepLevel(id);
            break;

        case "project-zero":
            renderSecret();
            break;

        case "history":
            renderHistory();
            break;

        default:
            renderError();
    }
}

// ==========================================
// HOME PAGE
// ==========================================

function renderHome() {

    screen.innerHTML = `
        <section class="hero">

            <div class="symbol">◈</div>

            <h1 class="logo">DEEPZERO</h1>

            <p class="subtitle">
                BEYOND THE SURFACE
            </p>

            <div class="search-box">

                <input id="search"
                    placeholder="Search the hidden network..."
                    autocomplete="off">

                <button id="searchBtn">
                    SEARCH
                </button>

            </div>

            <p class="terminal">
                > Virtual connection established.
                Welcome, stranger.
            </p>

        </section>

        <section class="container">

            <h2 class="section-title">
                // NETWORK DIRECTORY
            </h2>

            <div id="results" class="grid"></div>

        </section>
    `;

    showResults();

    const search = document.getElementById("search");

    search.oninput = () => {
        showResults(search.value);
    };

    document.getElementById("searchBtn").onclick = () => {
        showResults(search.value);
    };

    search.onkeydown = event => {

        if (event.key === "Enter") {
            showResults(search.value);
        }

    };
}

function showResults(query = "") {

    const results = document.getElementById("results");

    const filtered = sites.filter(site =>
        `${site.name} ${site.id} ${site.description}`
            .toLowerCase()
            .includes(query.toLowerCase().trim())
    );

    results.innerHTML = filtered.map(site => `

        <button class="site-card"
            onclick="navigate('${site.id}')">

            <h3>◈ ${site.name}</h3>

            <p>${site.description}</p>

            <small>zero://${site.id}</small>

        </button>

    `).join("");

    if (!filtered.length) {
        results.textContent = "No results found.";
    }
}

// ==========================================
// HIDDEN WIKI
// ==========================================

function renderWiki() {

    screen.innerHTML = `
        <div class="wiki">

            <h1>The Hidden Wiki</h1>

            <p>
                Welcome to the DEEPZERO directory.
                All destinations are fictional.
            </p>

            <h2>Community</h2>

            <button onclick="navigate('forum')">
                Anonymous Forum
            </button>

            <button onclick="navigate('deadchat')">
                Dead Chat
            </button>

            <button onclick="navigate('blackmail')">
                Black Mail
            </button>

            <h2>Markets</h2>

            <button onclick="navigate('market')">
                Dark Market
            </button>

            <h2>Documents and Archives</h2>

            <button onclick="navigate('archives')">
                Secret Archives
            </button>

            <button onclick="navigate('encrypted')">
                Encrypted Messages
            </button>

            <h2>Unknown Destinations</h2>

            <button onclick="navigate('mystery')">
                Mystery Room
            </button>

            <button onclick="navigate('ghost')">
                Ghost Network
            </button>

            <button onclick="navigate('redroom')">
                Red Room 666 — Fictional Horror
            </button>

            <h2>Network Depth</h2>

            <button onclick="navigate('levels')">
                Network Levels
            </button>

            <h2>Education</h2>

            <button onclick="navigate('knowledge')">
                Cyber Knowledge
            </button>

            <hr style="margin:30px 0">

            <p>
                Some destinations have been removed
                from this directory.
            </p>

            <small>DEEPZERO — FICTIONAL NETWORK</small>

        </div>
    `;
}

// ==========================================
// ANONYMOUS FORUM
// ==========================================

function renderForum() {

    screen.innerHTML = `
        <div class="forum">

            <h1>ANONYMOUS BOARD</h1>

            <p>Fictional discussion threads</p>

            <div class="post">

                <div class="username">
                    Anonymous_404
                </div>

                <p>
                    Has anyone discovered what happened
                    to Project Zero?
                </p>

                <small>Thread #001 — 23:41</small>

            </div>

            <div class="post">

                <div class="username">
                    Ghost_User
                </div>

                <p>
                    The archives contain a clue.
                    Look for the missing document.
                </p>

                <small>Reply #002 — 23:46</small>

            </div>

            <div class="post">

                <div class="username">
                    Unknown_17
                </div>

                <p>
                    I found a strange transmission.
                    It contains eight hexadecimal values.
                </p>

                <small>Reply #003 — 00:03</small>

            </div>

            <div class="post">

                <div class="username">NULL</div>

                <p>
                    The password is the name of the network.
                </p>

                <small>Reply #004 — 00:17</small>

            </div>

            <div class="post">

                <div class="username">Observer_666</div>

                <p>
                    The Red Room signal is back.
                    Check your Black Mail inbox.
                </p>

                <small>Reply #005 — 01:13</small>

            </div>

            <button onclick="navigate('archives')">
                VISIT ARCHIVES
            </button>

            <button onclick="navigate('blackmail')">
                OPEN BLACK MAIL
            </button>

        </div>
    `;
}

// ==========================================
// DARK MARKET
// ==========================================

function renderMarket() {

    screen.innerHTML = `
        <div class="market">

            <h1>THE BLACK BAZAAR</h1>

            <p>
                Fictional collectibles.
                No real purchases or payments.
            </p>

            <div class="grid">

                <div class="product">

                    <div class="item-icon">📕</div>

                    <h3>The Forgotten Journal</h3>

                    <p>A mysterious fictional notebook.</p>

                    <span class="price">120 ZERO</span>

                </div>

                <div class="product">

                    <div class="item-icon">💾</div>

                    <h3>Unknown Data Disk</h3>

                    <p>
                        A disk from an abandoned laboratory.
                    </p>

                    <span class="price">350 ZERO</span>

                </div>

                <div class="product">

                    <div class="item-icon">🗝</div>

                    <h3>The Black Key</h3>

                    <p>A key with an unknown destination.</p>

                    <span class="price">700 ZERO</span>

                </div>

                <div class="product">

                    <div class="item-icon">📦</div>

                    <h3>Mystery Package</h3>

                    <p>Contents unknown. Fictional prop.</p>

                    <span class="price">500 ZERO</span>

                </div>

            </div>

        </div>
    `;
}

// ==========================================
// SECRET ARCHIVES
// ==========================================

function renderArchives() {

    screen.innerHTML = `
        <div class="archive">

            <h1>RESTRICTED ARCHIVES</h1>

            <p>FICTIONAL CLASSIFIED DATABASE</p>

            <div class="file">

                <h3>FILE_001 — PROJECT ZERO</h3>

                <p>
                    Status: RESTRICTED<br>
                    Location: UNKNOWN<br>
                    Access code required.
                </p>

                <button onclick="navigate('mystery')">
                    REQUEST ACCESS
                </button>

            </div>

            <div class="file">

                <h3>FILE_002 — TRANSMISSION</h3>

                <p>
                    A message was recovered from
                    an abandoned virtual server.
                </p>

                <button onclick="navigate('encrypted')">
                    VIEW MESSAGE
                </button>

            </div>

            <div class="file">

                <h3>FILE_003 — GHOST SIGNAL</h3>

                <p>
                    Origin: UNKNOWN<br>
                    Status: ACTIVE
                </p>

                <button onclick="navigate('ghost')">
                    INVESTIGATE
                </button>

            </div>

            <div class="file">

                <h3>FILE_004 — ROOM 666</h3>

                <p>
                    Unknown fictional broadcast detected.
                </p>

                <button onclick="navigate('redroom')">
                    OPEN BROADCAST
                </button>

            </div>

        </div>
    `;
}

// ==========================================
// MYSTERY ROOM
// ==========================================

function renderMystery() {

    screen.innerHTML = `
        <div class="mystery">

            <h1>ROOM 000</h1>

            <p>You were not supposed to find this.</p>

            <p>Enter the access code.</p>

            <input id="secretCode"
                placeholder="ACCESS CODE"
                autocomplete="off">

            <button id="unlock">
                UNLOCK
            </button>

            <p id="secretResult"></p>

        </div>
    `;

    function verifyCode() {

        const code = document
            .getElementById("secretCode")
            .value.trim().toUpperCase();

        if (code === "DEEPZERO") {

            projectUnlocked = true;

            try {
                localStorage.setItem(
                    "deepzeroProject",
                    "true"
                );
            } catch (error) {}

            navigate("project-zero");

        } else {

            document.getElementById("secretResult")
                .textContent = "ACCESS DENIED";

        }
    }

    document.getElementById("unlock").onclick =
        verifyCode;

    document.getElementById("secretCode").onkeydown =
        event => {

            if (event.key === "Enter") {
                verifyCode();
            }

        };
}

// ==========================================
// ENCRYPTED MESSAGES
// ==========================================

function renderEncrypted() {

    screen.innerHTML = `
        <div class="container">

            <h1>ENCRYPTED TRANSMISSION</h1>

            <div class="file">

                <p>MESSAGE ID: 00017</p>
                <p>SOURCE: UNKNOWN</p>
                <p>FORMAT: HEXADECIMAL</p>

                <h2 style="overflow-wrap:anywhere">
                    44 45 45 50 5A 45 52 4F
                </h2>

                <p>
                    Decode the message to find
                    the access code.
                </p>

                <button onclick="navigate('mystery')">
                    OPEN MYSTERY ROOM
                </button>

            </div>

        </div>
    `;
}

// ==========================================
// GHOST NETWORK
// ==========================================

function renderGhost() {

    screen.innerHTML = `
        <div class="mystery">

            <h1>GHOST NETWORK</h1>

            <p>[ SIGNAL DETECTED ]</p>

            <p>[ SOURCE UNKNOWN ]</p>

            <br><br>

            <p>We are still here.</p>

            <p>Find Project Zero.</p>

            <br>

            <button onclick="navigate('archives')">
                TRACE FICTIONAL SIGNAL
            </button>

            <button onclick="navigate('redroom')">
                OPEN ROOM 666
            </button>

        </div>
    `;
}

// ==========================================
// CYBER KNOWLEDGE
// ==========================================

function renderKnowledge() {

    screen.innerHTML = `
        <div class="container">

            <h1>CYBER KNOWLEDGE</h1>

            <div class="file">

                <h2>Surface Web</h2>

                <p>
                    Public websites that can generally
                    be indexed by search engines.
                </p>

            </div>

            <div class="file">

                <h2>Deep Web</h2>

                <p>
                    Internet content not indexed by
                    ordinary search engines, including
                    private accounts and databases.
                </p>

            </div>

            <div class="file">

                <h2>Dark Web</h2>

                <p>
                    A subset of the deep web accessible
                    through specialized networks.
                    It has both legal and illegal uses.
                </p>

            </div>

            <div class="file">

                <h2>DEEPZERO</h2>

                <p>
                    A fictional educational simulation.
                    No connection to the real dark web.
                </p>

            </div>

        </div>
    `;
}

// ==========================================
// PROJECT ZERO
// ==========================================

function renderSecret() {

    if (!projectUnlocked) {

        screen.innerHTML = `
            <div class="mystery">

                <h1>ACCESS DENIED</h1>

                <p>Access code required.</p>

                <button onclick="navigate('mystery')">
                    ENTER ACCESS CODE
                </button>

            </div>
        `;

        return;
    }

    screen.innerHTML = `
        <div class="archive">

            <h1>PROJECT ZERO</h1>

            <p>ACCESS GRANTED</p>

            <div class="file">

                <h2>DOCUMENT 000</h2>

                <p>
                    The network was never abandoned.
                    Every signal leads to the same source.
                </p>

                <p>
                    You have discovered the first secret.
                    But this is only the beginning.
                </p>

                <p>
                    Contact UNKNOWN_000 in DEAD CHAT.
                    Tell them: PROJECT ZERO.
                </p>

                <h3>THE NETWORK GOES DEEPER...</h3>

            </div>

            <button onclick="navigate('deadchat')">
                CONTACT UNKNOWN_000
            </button>

            <button onclick="navigate('home')">
                RETURN TO NETWORK
            </button>

        </div>
    `;
}

// ==========================================
// RED ROOM 666
// ==========================================

function renderRedRoom() {

    clearInterval(redRoomTimer);

    screen.innerHTML = `
        <div class="red-room">

            <div class="red-header">

                <h1>RED ROOM 666</h1>

                <span class="live-dot">
                    ● SIMULATED LIVE
                </span>

            </div>

            <p class="red-warning">
                FICTIONAL HORROR SIMULATION
            </p>

            <div class="red-layout">

                <div class="red-main">

                    <div class="red-video">

                        <div class="scanlines"></div>

                        <div class="red-camera">
                            CAM_006
                        </div>

                        <div class="red-signal">
                            SIGNAL LOST
                        </div>

                        <div class="red-shadow"></div>

                        <div class="red-record">
                            ● REC — SIMULATION
                        </div>

                    </div>

                    <div class="red-info">

                        <span>
                            VIEWERS:
                            <b id="redViewers">137</b>
                        </span>

                        <span>ROOM: 666</span>

                    </div>

                    <div class="red-message">

                        <h3>UNKNOWN BROADCAST</h3>

                        <p>
                            The signal was recovered
                            from an abandoned virtual server.
                        </p>

                    </div>

                    <button class="red-exit"
                        onclick="navigate('home')">

                        DISCONNECT

                    </button>

                </div>

                <div class="red-chat">

                    <h3>SIMULATED LIVE CHAT</h3>

                    <div id="redMessages"></div>

                    <div class="red-chat-footer">
                        Anonymous fictional users
                    </div>

                </div>

            </div>

            <p class="red-disclaimer" dir="rtl">
                هذه الصفحة تجربة رعب خيالية بالكامل.
                لا يوجد بث مباشر حقيقي أو أشخاص حقيقيون.
            </p>

        </div>
    `;

    const messages = [
        ["Anonymous_666", "Is anyone there?"],
        ["Ghost_09", "The signal is back."],
        ["NULL_404", "What happened to the camera?"],
        ["Unknown", "I can see a shadow."],
        ["SYSTEM", "Connection unstable..."],
        ["Observer_17", "Something has changed."],
        ["Anonymous_01", "Check the archives."],
        ["SYSTEM", "Signal interrupted."],
        ["Ghost_09", "Project Zero is still active."],
        ["SYSTEM", "Reconnecting virtual signal..."]
    ];

    let messageIndex = 0;

    function addMessage() {

        const chat =
            document.getElementById("redMessages");

        const viewers =
            document.getElementById("redViewers");

        if (!chat || !viewers ||
            currentPage !== "redroom") {

            clearInterval(redRoomTimer);
            return;
        }

        const message =
            messages[messageIndex % messages.length];

        const line = document.createElement("div");

        line.className = "red-chat-message";

        const user = document.createElement("strong");

        user.textContent = message[0] + ": ";

        const content = document.createElement("span");

        content.textContent = message[1];

        line.append(user, content);

        chat.appendChild(line);

        if (chat.children.length > 30) {
            chat.firstElementChild.remove();
        }

        chat.scrollTop = chat.scrollHeight;

        viewers.textContent =
            120 + Math.floor(Math.random() * 45);

        messageIndex++;
    }

    addMessage();
    addMessage();
    addMessage();

    redRoomTimer = setInterval(addMessage, 3500);
}

// ==========================================
// BLACK MAIL
// ==========================================

const blackMails = [
    {
        sender: "UNKNOWN",
        subject: "Welcome to the network",
        date: "23:41",
        body: `
            You have entered DEEPZERO.

            This network contains more than
            what appears on the surface.

            Do not ignore the hidden messages.

            — UNKNOWN
        `
    },
    {
        sender: "GHOST_09",
        subject: "The Red Room signal",
        date: "00:17",
        body: `
            The signal from Room 666
            was not random.

            Someone left a message
            inside the network.

            Visit the Red Room.
        `,
        link: "redroom"
    },
    {
        sender: "NULL",
        subject: "Restricted information",
        date: "01:09",
        body: `
            PROJECT ZERO is still active.

            If you want to enter Level 2,
            contact the user in DEAD CHAT.

            Tell them: PROJECT ZERO
        `,
        link: "deadchat"
    },
    {
        sender: "SYSTEM",
        subject: "Network access",
        date: "02:00",
        body: `
            Five layers exist within DEEPZERO.

            Each layer contains new secrets.

            Access requires solving fictional puzzles.
        `,
        link: "levels"
    }
];

function renderBlackMail() {

    screen.innerHTML = `
        <div class="blackmail">

            <div class="mail-header">

                <h1>BLACK MAIL</h1>

                <span>● VIRTUAL MAIL SERVER</span>

            </div>

            <div class="mail-layout">

                <aside class="mail-sidebar">

                    <h3>MAILBOX</h3>

                    <button onclick="renderBlackMail()">
                        INBOX (${blackMails.length - openedMails.size})
                    </button>

                    <button onclick="navigate('home')">
                        EXIT
                    </button>

                    <p>USER: ANONYMOUS</p>

                    <p>STATUS: CONNECTED</p>

                </aside>

                <section class="mail-content">

                    <h2>INCOMING MESSAGES</h2>

                    ${blackMails.map((mail, i) => `

                        <button class="mail-item"
                            onclick="openBlackMail(${i})">

                            <span class="mail-sender">
                                ${mail.sender}
                            </span>

                            <span>${mail.subject}</span>

                            <small>${mail.date}</small>

                            ${openedMails.has(i)
                                ? ""
                                : '<b class="new-mail">NEW</b>'}

                        </button>

                    `).join("")}

                    <div id="mailReader">
                        Select a message to read.
                    </div>

                </section>

            </div>

            <p class="fiction-note">
                FICTIONAL EMAIL SYSTEM — NO REAL EMAILS
            </p>

        </div>
    `;
}

function openBlackMail(index) {

    const mail = blackMails[index];

    if (!mail) return;

    openedMails.add(index);

    renderBlackMail();

    document.getElementById("mailReader").innerHTML = `

        <h2>${mail.subject}</h2>

        <p>FROM: ${mail.sender}</p>

        <p>TIME: ${mail.date}</p>

        <hr>

        <div class="mail-body">
            ${mail.body}
        </div>

        ${mail.link ? `

            <button onclick="navigate('${mail.link}')">
                OPEN INTERNAL LINK
            </button>

        ` : ""}

    `;
}

// ==========================================
// DEAD CHAT
// ==========================================

function renderDeadChat() {

    clearTimeout(deadChatTimer);

    screen.innerHTML = `
        <div class="deadchat">

            <div class="chat-header">

                <h1>DEAD CHAT</h1>

                <span>● UNKNOWN USER ONLINE</span>

            </div>

            <div class="chat-profile">

                <div class="unknown-avatar">?</div>

                <div>

                    <h3>UNKNOWN_000</h3>

                    <p>Identity unavailable</p>

                </div>

            </div>

            <div id="deadMessages">

                <div class="dead-message received">
                    UNKNOWN_000: I was waiting for you.
                </div>

                <div class="dead-message received">
                    UNKNOWN_000: What are you looking for?
                </div>

            </div>

            <div class="chat-input">

                <input id="deadInput"
                    placeholder="Type a message..."
                    maxlength="500"
                    autocomplete="off">

                <button id="deadSend">
                    SEND
                </button>

            </div>

            <p class="fiction-note">
                SCRIPTED CHARACTER — NOT A REAL PERSON
            </p>

        </div>
    `;

    const input = document.getElementById("deadInput");

    document.getElementById("deadSend").onclick =
        sendDeadMessage;

    input.onkeydown = event => {

        if (event.key === "Enter") {
            sendDeadMessage();
        }

    };
}

function addDeadMessage(text, type) {

    const messages =
        document.getElementById("deadMessages");

    if (!messages) return;

    const message = document.createElement("div");

    message.className = "dead-message " + type;

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}

function sendDeadMessage() {

    const input =
        document.getElementById("deadInput");

    const send =
        document.getElementById("deadSend");

    if (!input || !send || send.disabled) return;

    const text = input.value.trim();

    if (!text) return;

    addDeadMessage("YOU: " + text, "sent");

    input.value = "";

    send.disabled = true;

    const query = text.toLowerCase();

    let reply;

    if (query.includes("project zero")) {

        reply =
            "You found it. Level 2 access code: GHOST666";

    } else if (query.includes("red room")) {

        reply =
            "Room 666 contains a forgotten signal.";

    } else if (query.includes("level")) {

        reply =
            "There are five layers. Find Project Zero.";

    } else if (query.includes("who")) {

        reply =
            "My identity was deleted a long time ago.";

    } else if (/\b(hello|hi|hey)\b/.test(query)) {

        reply =
            "Hello, stranger. Welcome to the network.";

    } else if (query.includes("help")) {

        reply =
            "Check your BLACK MAIL inbox.";

    } else if (query.includes("ghost")) {

        reply =
            "GHOST_09 knows what happened.";

    } else if (query.includes("password")) {

        reply =
            "The encrypted messages contain a clue.";

    } else {

        const replies = [
            "You are asking the wrong question.",
            "Some information is restricted.",
            "Look deeper into the archives.",
            "The answer is already inside the network.",
            "I cannot tell you everything."
        ];

        reply = replies[
            Math.floor(Math.random() * replies.length)
        ];
    }

    addDeadMessage(
        "UNKNOWN_000 is typing...",
        "typing"
    );

    const originalChat =
        document.getElementById("deadMessages");

    deadChatTimer = setTimeout(() => {

        if (
            currentPage !== "deadchat" ||
            document.getElementById("deadMessages")
                !== originalChat
        ) return;

        document.querySelector(".typing")?.remove();

        addDeadMessage(
            "UNKNOWN_000: " + reply,
            "received"
        );

        send.disabled = false;

    }, 1800);
}

// ==========================================
// NETWORK LEVELS
// ==========================================

const networkLevels = [
    {
        name: "SURFACE NETWORK",
        color: "#00ff88",
        code: ""
    },
    {
        name: "HIDDEN NETWORK",
        color: "#cfaf50",
        code: "GHOST666"
    },
    {
        name: "RESTRICTED ZONE",
        color: "#ff8844",
        code: "NULL404"
    },
    {
        name: "THE ABYSS",
        color: "#b674ff",
        code: "ABYSS000"
    },
    {
        name: "ZERO POINT",
        color: "#ff3333",
        code: "ZEROPOINT"
    }
];

function renderLevels() {

    screen.innerHTML = `
        <div class="levels-page">

            <h1>NETWORK DEPTH</h1>

            <p>Explore the five layers of DEEPZERO.</p>

            <div class="depth-progress">

                <div style="width:${unlockedLevel * 20}%">
                </div>

            </div>

            <p>
                NETWORK DISCOVERED:
                ${unlockedLevel * 20}%
            </p>

            ${networkLevels.map((level, i) => {

                const number = i + 1;

                const unlocked =
                    number <= unlockedLevel;

                return `

                    <div class="level-card"
                        style="--level-color:${level.color}">

                        <div class="level-icon">

                            ${unlocked ? "◈" : "🔒"}

                        </div>

                        <div class="level-info">

                            <h2>LEVEL 0${number}</h2>

                            <h3>${level.name}</h3>

                            <p>
                                ${unlocked
                                    ? "ACCESS GRANTED"
                                    : "ACCESS RESTRICTED"}
                            </p>

                        </div>

                        <button
                            onclick="enterLevel(${number})"
                            ${number > unlockedLevel + 1
                                ? "disabled" : ""}>

                            ${unlocked ? "ENTER" : "UNLOCK"}

                        </button>

                    </div>

                `;

            }).join("")}

            <div id="levelUnlock"></div>

        </div>
    `;
}

function enterLevel(number) {

    if (!Number.isInteger(number) ||
        number < 1 || number > 5) return;

    if (number === 1) {

        navigate("home");
        return;
    }

    if (number <= unlockedLevel) {

        navigate("level" + number);
        return;
    }

    if (number !== unlockedLevel + 1) return;

    document.getElementById("levelUnlock").innerHTML = `

        <div class="unlock-panel">

            <h2>LEVEL 0${number} — ACCESS REQUIRED</h2>

            <input id="levelCode"
                placeholder="ENTER ACCESS CODE"
                autocomplete="off">

            <button onclick="unlockLevel(${number})">
                VERIFY
            </button>

            <p id="unlockResult"></p>

        </div>

    `;

    const input = document.getElementById("levelCode");

    input.focus();

    input.onkeydown = event => {

        if (event.key === "Enter") {
            unlockLevel(number);
        }

    };
}

function unlockLevel(number) {

    if (number !== unlockedLevel + 1 ||
        number > 5) return;

    const input = document.getElementById("levelCode");

    if (!input) return;

    const code = input.value.trim().toUpperCase();

    if (code === networkLevels[number - 1].code) {

        unlockedLevel = number;

        try {

            localStorage.setItem(
                "deepzeroLevel",
                unlockedLevel
            );

        } catch (error) {}

        navigate("level" + number);

    } else {

        document.getElementById("unlockResult")
            .textContent =
                "ACCESS DENIED — INVALID CODE";

    }
}

function renderDeepLevel(id) {

    const number = Number(id.replace("level", ""));

    if (
        !Number.isInteger(number) ||
        number > unlockedLevel ||
        number < 2 ||
        number > 5
    ) {

        screen.innerHTML = `
            <div class="mystery">

                <h1>ACCESS DENIED</h1>

                <p>This layer is locked.</p>

                <button onclick="navigate('levels')">
                    RETURN TO LEVELS
                </button>

            </div>
        `;

        return;
    }

    const stories = {
        2: {
            title: "HIDDEN NETWORK",
            text: "You have discovered the second layer.",
            clue: "The missing user was NULL. His number was 404."
        },
        3: {
            title: "RESTRICTED ZONE",
            text: "The network remembers every visitor.",
            clue: "The next destination is ABYSS. Its number is 000."
        },
        4: {
            title: "THE ABYSS",
            text: "You are approaching the origin of the signal.",
            clue: "Combine ZERO and POINT to find the final code."
        },
        5: {
            title: "ZERO POINT",
            text: "You have reached the deepest layer of DEEPZERO.",
            clue: "PROJECT ZERO — NETWORK FULLY DISCOVERED."
        }
    };

    const story = stories[number];

    screen.innerHTML = `
        <div class="deep-layer"
            style="--level-color:${networkLevels[number - 1].color}">

            <div class="depth-label">
                NETWORK DEPTH // 0${number}
            </div>

            <div class="deep-symbol">◈</div>

            <h1>${story.title}</h1>

            <p>${story.text}</p>

            <div class="deep-document">

                <h3>RECOVERED TRANSMISSION</h3>

                <p>${story.clue}</p>

            </div>

            <button onclick="navigate('levels')">
                NETWORK LEVELS
            </button>

            <button onclick="navigate('home')">
                RETURN TO SURFACE
            </button>

            <p class="fiction-note">
                FICTIONAL NETWORK SIMULATION
            </p>

        </div>
    `;
}

// ==========================================
// BROWSING HISTORY
// ==========================================

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = String(value);

    return element.innerHTML
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function renderHistory() {

    screen.innerHTML = `
        <div class="container">

            <h1>BROWSING HISTORY</h1>

            <br>

            <button id="clearHistory">
                CLEAR HISTORY
            </button>

            <br><br>

            ${visited.length === 0
                ? "<p>No browsing history.</p>"
                : ""}

            ${visited.slice().reverse().map(item => `

                <div class="history-item"
                    data-page="${escapeHTML(item.id)}">

                    ${escapeHTML(item.time)}

                    — zero://${escapeHTML(item.id)}

                </div>

            `).join("")}

        </div>
    `;

    screen.querySelectorAll(".history-item")
        .forEach(item => {

            item.onclick = () => {
                navigate(item.dataset.page);
            };

        });

    document.getElementById("clearHistory").onclick =
        () => {

            visited = [];
            renderHistory();

        };
}

// ==========================================
// ERROR PAGE
// ==========================================

function renderError() {

    screen.innerHTML = `
        <div class="mystery">

            <h1>404</h1>

            <p>DESTINATION NOT FOUND</p>

            <p>
                This address does not exist in DEEPZERO.
            </p>

            <br>

            <button onclick="navigate('home')">
                RETURN HOME
            </button>

        </div>
    `;
}

// ==========================================
// ADDRESS BAR
// ==========================================

function openAddress() {

    const id = address.value
        .trim()
        .toLowerCase()
        .replace(/^zero:\/\//, "");

    navigate(id || "home");
}

document.getElementById("go").onclick =
    openAddress;

address.onkeydown = event => {

    if (event.key === "Enter") {
        openAddress();
    }

};

// ==========================================
// BROWSER BUTTONS
// ==========================================

document.getElementById("home").onclick = () => {

    navigate("home");

};

document.getElementById("refresh").onclick = () => {

    stopTimers();

    address.value = "zero://" + currentPage;

    render(currentPage);

};

document.getElementById("history").onclick = () => {

    navigate("history");

};

document.getElementById("back").onclick = () => {

    if (historyIndex > 0) {

        historyIndex--;

        navigate(
            browserHistory[historyIndex],
            false
        );

    }

};

document.getElementById("forward").onclick = () => {

    if (historyIndex < browserHistory.length - 1) {

        historyIndex++;

        navigate(
            browserHistory[historyIndex],
            false
        );

    }

};

// ==========================================
// END OF DEEPZERO V3
// ==========================================
