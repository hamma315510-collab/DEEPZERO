
// ==================================================
// DEEPZERO V5.4 — COMPLETE REALISM UPDATE
// HOME + RED ROOM + WIKI + FORUM + MARKET
// ==================================================


// ==================================================
// COMMON UTILITIES
// ==================================================

function dzRealEscape(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function dzRealLoad(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

function dzRealSave(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        return false;
    }
}


// ==================================================
// V5.1 — HOME PAGE
// ==================================================

renderHome = function() {

    screen.innerHTML = `
        <div class="real-home">

            <div class="real-top">
                <span>DEEPZERO // V5.4</span>

                <span class="real-online">
                    ● VIRTUAL NETWORK ONLINE
                </span>
            </div>

            <section class="real-hero">

                <div class="real-symbol">◈</div>

                <h1>DEEPZERO</h1>

                <p class="real-subtitle">
                    BEYOND THE SURFACE
                </p>

                <div class="real-search">

                    <input id="realSearch"
                        placeholder="Search the network..."
                        autocomplete="off">

                    <button id="realSearchBtn">
                        SEARCH
                    </button>

                </div>

                <div class="real-search-options">

                    <button id="realAll">
                        ALL DESTINATIONS
                    </button>

                    <button onclick="navigate('levels')">
                        NETWORK DEPTH
                    </button>

                    <button onclick="navigate('blackmail')">
                        MAILBOX
                    </button>

                </div>

                <p class="real-disclaimer">
                    FICTIONAL NETWORK SIMULATION
                </p>

            </section>

            <section class="real-results">

                <div class="real-results-header">
                    <span>INDEXED DESTINATIONS</span>
                    <span id="realCount"></span>
                </div>

                <div id="realResults"></div>

            </section>

            <footer class="real-footer">

                <span>DEEPZERO NETWORK © 2026</span>

                <span>NO REAL DARK WEB CONNECTION</span>

            </footer>

        </div>
    `;

    const input = document.getElementById("realSearch");

    const search = () => {
        renderRealResults(input.value);
    };

    input.oninput = search;

    input.onkeydown = event => {
        if (event.key === "Enter") search();
    };

    document.getElementById("realSearchBtn").onclick = search;

    document.getElementById("realAll").onclick = () => {
        input.value = "";
        search();
    };

    renderRealResults("");
};

function renderRealResults(query = "") {

    const filtered = sites.filter(site =>

        (
            site.name + " " +
            site.id + " " +
            site.description
        ).toLowerCase().includes(
            query.trim().toLowerCase()
        )
    );

    document.getElementById("realCount")
        .textContent = filtered.length + " RESULTS";

    document.getElementById("realResults")
        .innerHTML = filtered.map((site, index) => `

        <article class="real-result">

            <div class="real-result-number">
                ${String(index + 1).padStart(2, "0")}
            </div>

            <div class="real-result-content">

                <div class="real-url">
                    zero://${dzRealEscape(site.id)}
                </div>

                <button class="real-result-title"
                    onclick="navigate('${site.id}')">

                    ${dzRealEscape(site.name)}

                </button>

                <p>${dzRealEscape(site.description)}</p>

                <small>● INTERNAL DESTINATION</small>

            </div>

        </article>

    `).join("") || `

        <div class="real-empty">
            <h2>NO RESULTS FOUND</h2>
            <p>Try another search query.</p>
        </div>

    `;
}


// ==================================================
// V5.1 — RED ROOM 666
// ==================================================

const realRedMessages = [
    ["GHOST_09", "The signal is back."],
    ["Observer_17", "Is this the same room?"],
    ["NULL_404", "Check the timestamp."],
    ["SYSTEM", "Virtual connection unstable."],
    ["Unknown_000", "The room is empty."],
    ["Anonymous_66", "I heard something."],
    ["GHOST_09", "Find the missing recording."],
    ["SYSTEM", "Recovering simulated signal..."],
    ["Observer_17", "Something moved near the door."],
    ["NULL_404", "Check PROJECT ZERO."],
    ["Unknown_000", "The archives contain the answer."],
    ["SYSTEM", "Virtual signal restored."],
    ["GHOST_09", "The facility was abandoned years ago."],
    ["Observer_17", "Where did this recording come from?"],
    ["SYSTEM", "Fictional transmission synchronized."],
    ["NULL_404", "The answer is deeper in the network."]
];

renderRedRoom = function() {

    clearInterval(redRoomTimer);

    screen.innerHTML = `
        <div class="real-redroom">

            <header class="rr-header">

                <div>
                    <small>RESTRICTED BROADCAST</small>

                    <h1>RED ROOM <span>666</span></h1>
                </div>

                <div class="rr-live">
                    ● SIMULATED LIVE
                </div>

            </header>

            <div class="rr-warning">

                FICTIONAL HORROR EXPERIENCE —
                NO REAL BROADCAST

            </div>

            <div class="rr-layout">

                <section class="rr-main">

                    <div class="rr-video" id="rrVideo">

                        <div class="rr-room">

                            <div class="rr-backwall"></div>
                            <div class="rr-door"></div>
                            <div class="rr-floor"></div>
                            <div class="rr-chair"></div>
                            <div class="rr-light"></div>

                        </div>

                        <div class="rr-grain"></div>
                        <div class="rr-vignette"></div>

                        <div class="rr-camera">
                            CAM_666 // BASEMENT
                        </div>

                        <div class="rr-record">
                            ● SIMULATED REC
                        </div>

                        <div id="rrClock">
                            00:00:00
                        </div>

                        <div class="rr-signal"
                            id="rrSignal">

                            CONNECTING...

                        </div>

                    </div>

                    <div class="rr-controls">

                        <span>
                            ◉ VIEWERS:
                            <b id="rrViewers">137</b>
                        </span>

                        <span id="rrQuality">
                            SIGNAL: 82%
                        </span>

                        <button id="rrPause">
                            PAUSE
                        </button>

                        <button onclick="navigate('home')">
                            DISCONNECT
                        </button>

                    </div>

                    <div class="rr-description">

                        <small>BROADCAST #000666</small>

                        <h2>THE EMPTY ROOM</h2>

                        <p>
                            A mysterious fictional camera
                            recovered from an abandoned
                            underground facility.
                        </p>

                        <p>
                            Source: UNKNOWN<br>
                            Location: FICTIONAL<br>
                            Status: UNSTABLE
                        </p>

                        <button onclick="navigate('archives')">
                            VIEW RELATED ARCHIVES
                        </button>

                    </div>

                </section>

                <aside class="rr-chat">

                    <div class="rr-chat-header">

                        <strong>LIVE CHAT</strong>

                        <small>SIMULATED USERS</small>

                    </div>

                    <div id="rrMessages"></div>

                    <div class="rr-chat-bottom">

                        Anonymous fictional conversation

                    </div>

                </aside>

            </div>

            <p class="rr-disclaimer" dir="rtl">

                هذه الصفحة محاكاة رعب خيالية بالكامل.
                لا يوجد بث مباشر حقيقي أو أشخاص حقيقيون،
                ولا ترتبط الصفحة بالدارك ويب الحقيقي.

            </p>

        </div>
    `;

    let elapsed = 0;
    let paused = false;
    let messageIndex = 0;

    const video = document.getElementById("rrVideo");
    const signal = document.getElementById("rrSignal");
    const pause = document.getElementById("rrPause");

    function addMessage() {

        const chat = document.getElementById("rrMessages");

        if (!chat) return;

        const data = realRedMessages[
            messageIndex % realRedMessages.length
        ];

        const message = document.createElement("div");

        message.className = "rr-chat-message";

        const username = document.createElement("strong");

        username.textContent = data[0];

        if (data[0] === "SYSTEM") {
            username.className = "rr-system";
        }

        const text = document.createElement("p");

        text.textContent = data[1];

        message.append(username, text);

        chat.appendChild(message);

        if (chat.children.length > 40) {
            chat.firstElementChild.remove();
        }

        chat.scrollTop = chat.scrollHeight;

        messageIndex++;
    }

    pause.onclick = () => {

        paused = !paused;

        pause.textContent = paused
            ? "RESUME"
            : "PAUSE";

        video.classList.toggle("rr-paused", paused);

        signal.textContent = paused
            ? "PLAYBACK PAUSED"
            : video.classList.contains("rr-lost")
                ? "SIGNAL LOST"
                : "";
    };

    addMessage();
    addMessage();
    addMessage();

    const timer = setInterval(() => {

        if (
            currentPage !== "redroom" ||
            document.getElementById("rrVideo") !== video
        ) {

            clearInterval(timer);
            return;
        }

        if (paused) return;

        elapsed++;

        const hours = Math.floor(elapsed / 3600);
        const minutes = Math.floor(elapsed / 60) % 60;
        const seconds = elapsed % 60;

        document.getElementById("rrClock")
            .textContent = [hours, minutes, seconds]
            .map(n => String(n).padStart(2, "0"))
            .join(":");

        if (elapsed % 4 === 0) {

            addMessage();

            document.getElementById("rrViewers")
                .textContent =
                    120 + Math.floor(Math.random() * 80);

            document.getElementById("rrQuality")
                .textContent =
                    "SIGNAL: " +
                    (65 + Math.floor(Math.random() * 35))
                    + "%";
        }

        if (elapsed % 23 === 0) {

            signal.textContent = "SIGNAL LOST";

            video.classList.add("rr-lost");

        } else if (elapsed % 23 === 3) {

            signal.textContent = "";

            video.classList.remove("rr-lost");
        }

    }, 1000);

    redRoomTimer = timer;
};


// ==================================================
// V5.2 — HIDDEN WIKI
// ==================================================

const wikiCategories = [

    {
        title: "Communication services",
        description: "Anonymous communication systems.",
        links: [
            {
                id: "forum",
                name: "Anonymous Forum",
                info: "Discussions, theories and unknown users."
            },
            {
                id: "blackmail",
                name: "Black Mail",
                info: "Internal anonymous messaging service."
            },
            {
                id: "deadchat",
                name: "Dead Chat",
                info: "Communicate with a fictional unknown user."
            }
        ]
    },

    {
        title: "Markets and collectibles",
        description: "Fictional objects and mysterious artifacts.",
        links: [
            {
                id: "market",
                name: "The Black Bazaar",
                info: "Rare fictional collectibles. Virtual currency only."
            }
        ]
    },

    {
        title: "Archives and information",
        description: "Recovered documents and network knowledge.",
        links: [
            {
                id: "archives",
                name: "Secret Archives",
                info: "Recovered documents and classified stories."
            },
            {
                id: "encrypted",
                name: "Encrypted Messages",
                info: "Decode mysterious fictional transmissions."
            },
            {
                id: "knowledge",
                name: "Cyber Knowledge",
                info: "Educational information about the internet."
            }
        ]
    },

    {
        title: "Unknown destinations",
        description: "Unidentified fictional network services.",
        links: [
            {
                id: "redroom",
                name: "Red Room 666",
                info: "A simulated horror broadcast.",
                status: "UNSTABLE"
            },
            {
                id: "ghost",
                name: "Ghost Network",
                info: "Signals recovered from a forgotten network.",
                status: "UNKNOWN"
            },
            {
                id: "mystery",
                name: "Mystery Room",
                info: "A password-protected fictional destination."
            }
        ]
    },

    {
        title: "Hidden network services",
        description: "Destinations requiring deeper clearance.",
        links: [
            {
                id: "zerocam",
                name: "Zero Cam",
                info: "Abandoned virtual surveillance system.",
                level: 2
            },
            {
                id: "lostmedia",
                name: "Lost Media",
                info: "An archive of forgotten fictional recordings.",
                level: 2
            },
            {
                id: "terminal",
                name: "Dark Terminal",
                info: "Restricted virtual command interface.",
                level: 3
            }
        ]
    }
];

renderWiki = function() {

    screen.innerHTML = `
        <div class="hw-page">

            <header class="hw-header">

                <div class="hw-brand">

                    <div class="hw-logo">W</div>

                    <div>

                        <h1>The Hidden Wiki</h1>

                        <p>
                            The unofficial DEEPZERO encyclopedia
                        </p>

                    </div>

                </div>

                <div class="hw-search">

                    <input id="hwSearch"
                        placeholder="Search Hidden Wiki..."
                        autocomplete="off">

                    <button id="hwSearchButton">
                        Search
                    </button>

                </div>

            </header>

            <div class="hw-layout">

                <aside class="hw-sidebar">

                    <h3>Navigation</h3>

                    <button onclick="navigate('home')">
                        Main page
                    </button>

                    <button onclick="renderWiki()">
                        Directory
                    </button>

                    <button onclick="openWikiArticle('history')">
                        Network history
                    </button>

                    <button onclick="openWikiArticle('project')">
                        Project Zero
                    </button>

                    <button onclick="navigate('levels')">
                        Network levels
                    </button>

                    <button onclick="navigate('knowledge')">
                        Internet knowledge
                    </button>

                    <h3>Tools</h3>

                    <button onclick="openRandomWikiSite()">
                        Random destination
                    </button>

                    <button onclick="openWikiArticle('changes')">
                        Recent changes
                    </button>

                    <h3>Network status</h3>

                    <p class="hw-online">
                        ● Simulation online
                    </p>

                    <p>Clearance: Level ${unlockedLevel}</p>

                    <p>Directory version: 5.4</p>

                </aside>

                <main class="hw-content" id="hwContent">

                    <div class="hw-tabs">

                        <span>Article</span>

                        <button onclick="openWikiArticle('discussion')">
                            Discussion
                        </button>

                    </div>

                    <h1>Welcome to The Hidden Wiki</h1>

                    <div class="hw-notice">

                        <strong>Important notice</strong>

                        <p>
                            This directory is part of a fictional
                            educational and entertainment simulation.
                            No links connect to the real dark web.
                        </p>

                    </div>

                    <p class="hw-intro">

                        The Hidden Wiki is a directory of
                        destinations inside the DEEPZERO network.
                        Some services require deeper clearance.

                    </p>

                    <div class="hw-toc">

                        <strong>Contents</strong>

                        ${wikiCategories.map((category, i) => `

                            <button onclick="scrollWikiCategory(${i})">

                                ${i + 1}. ${category.title}

                            </button>

                        `).join("")}

                    </div>

                    <div id="hwDirectory"></div>

                    <section class="hw-deleted">

                        <h2>Removed destinations</h2>

                        <p>
                            These fictional services are unavailable.
                        </p>

                        <div>
                            <s>NODE_017</s> — Permanently offline
                        </div>

                        <div>
                            <s>UNKNOWN_SERVER</s> — Connection lost
                        </div>

                        <div>
                            <s>PROJECT_000</s> — Archived
                        </div>

                    </section>

                    <footer class="hw-footer">

                        Directory revision: V5.4

                        <p>All content is fictional.</p>

                    </footer>

                </main>

            </div>

        </div>
    `;

    renderWikiDirectory("");

    const input = document.getElementById("hwSearch");

    input.oninput = searchHiddenWiki;

    input.onkeydown = event => {

        if (event.key === "Enter") {
            searchHiddenWiki();
        }
    };

    document.getElementById("hwSearchButton")
        .onclick = searchHiddenWiki;
};

function renderWikiDirectory(query = "") {

    const directory =
        document.getElementById("hwDirectory");

    if (!directory) return;

    query = query.trim().toLowerCase();

    directory.innerHTML = wikiCategories.map(
        (category, index) => {

            const links = category.links.filter(link =>

                (
                    link.name + " " +
                    link.id + " " +
                    link.info + " " +
                    category.title
                ).toLowerCase().includes(query)
            );

            if (!links.length) return "";

            return `

                <section class="hw-category"
                    id="hwCategory${index}">

                    <h2>${category.title}</h2>

                    <p class="hw-category-description">
                        ${category.description}
                    </p>

                    ${links.map(link => {

                        const locked = link.level &&
                            unlockedLevel < link.level;

                        const status = locked
                            ? "RESTRICTED"
                            : link.status || "ONLINE";

                        return `

                            <div class="hw-link-row">

                                <span class="hw-bullet">•</span>

                                <div class="hw-link-info">

                                    <button class="hw-link"
                                        onclick="navigate('${locked
                                            ? "levels"
                                            : link.id}')">

                                        ${link.name}

                                    </button>

                                    <small class="hw-address">

                                        zero://${link.id}

                                    </small>

                                    <p>${link.info}</p>

                                    ${link.level ? `

                                        <small class="hw-clearance">
                                            Requires Level ${link.level}
                                        </small>

                                    ` : ""}

                                </div>

                                <span class="hw-status
                                    hw-status-${status.toLowerCase()}">

                                    ${status}

                                </span>

                            </div>

                        `;

                    }).join("")}

                </section>

            `;

        }
    ).join("") || `

        <div class="hw-empty">
            <h2>No results found</h2>
            <p>No matching destinations.</p>
        </div>

    `;
}

function searchHiddenWiki() {

    const query =
        document.getElementById("hwSearch").value;

    if (!document.getElementById("hwDirectory")) {

        renderWiki();

        document.getElementById("hwSearch")
            .value = query;
    }

    renderWikiDirectory(query);
}

function scrollWikiCategory(index) {

    const input = document.getElementById("hwSearch");

    if (input) input.value = "";

    renderWikiDirectory("");

    const category = document.getElementById(
        "hwCategory" + index
    );

    if (category) {

        category.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",
            block: "start"
        });
    }
}

function openRandomWikiSite() {

    const available = wikiCategories
        .flatMap(category => category.links)
        .filter(link =>
            !link.level || unlockedLevel >= link.level
        );

    if (!available.length) return;

    navigate(
        available[
            Math.floor(Math.random() * available.length)
        ].id
    );
}

const wikiArticles = {

    history: {

        title: "History of the DEEPZERO Network",

        content: `

            <p>
                The origins of the fictional DEEPZERO
                network remain unknown.
            </p>

            <h2>1998 — First transmission</h2>

            <p>
                An unidentified signal was recovered
                from an abandoned virtual server.
            </p>

            <h2>2006 — Sector 404</h2>

            <p>
                A user identified as NULL disappeared
                from the fictional network records.
            </p>

            <h2>2010 — Project Zero</h2>

            <p>
                Documents describing five hidden layers
                were discovered in a restricted archive.
            </p>

            <h2>2026 — Network restoration</h2>

            <p>
                The directory was restored for fictional explorers.
            </p>

            <button onclick="navigate('archives')">
                Explore the archives
            </button>
        `
    },

    project: {

        title: "Project Zero",

        content: `

            <div class="hw-notice">
                This article contains incomplete fictional information.
            </div>

            <p>
                Project Zero is an unidentified experiment
                referenced in recovered documents.
            </p>

            <h2>Known information</h2>

            <p>Project designation: ZERO</p>
            <p>Location: UNKNOWN</p>
            <p>Network layers: 5</p>
            <p>Current status: UNCONFIRMED</p>

            <h2>Related documents</h2>

            <p>FILE_001 — Restricted archives</p>
            <p>FILE_002 — Encrypted transmission</p>

            <button onclick="navigate('mystery')">
                Request access
            </button>
        `
    },

    changes: {

        title: "Recent changes",

        content: `

            <div class="hw-change">
                <strong>Revision 5.4</strong>
                <p>Black Bazaar marketplace restored.</p>
                <small>Editor: SYSTEM</small>
            </div>

            <div class="hw-change">
                <strong>Revision 5.3</strong>
                <p>Anonymous Forum restored.</p>
                <small>Editor: UNKNOWN</small>
            </div>

            <div class="hw-change">
                <strong>Revision 5.2</strong>
                <p>Hidden Wiki directory restored.</p>
                <small>Editor: SYSTEM</small>
            </div>

            <div class="hw-change">
                <strong>Revision 5.1</strong>
                <p>Room 666 broadcast updated.</p>
                <small>Editor: UNKNOWN</small>
            </div>

            <div class="hw-change">
                <strong>Revision 5.0</strong>
                <p>Explorer profiles activated.</p>
                <small>Editor: SYSTEM</small>
            </div>

            <div class="hw-change">
                <strong>Revision 4.0</strong>
                <p>Hidden network services recovered.</p>
                <small>Editor: GHOST_09</small>
            </div>
        `
    },

    discussion: {

        title: "Hidden Wiki — Discussion",

        content: `

            <div class="hw-change">
                <strong>Anonymous_404</strong>
                <p>Several destinations disappeared from the directory.</p>
            </div>

            <div class="hw-change">
                <strong>GHOST_09</strong>
                <p>Some were moved to deeper network layers.</p>
            </div>

            <div class="hw-change">
                <strong>NULL</strong>
                <p>The answer is inside Project Zero.</p>
            </div>

            <button onclick="navigate('forum')">
                Continue in Anonymous Forum
            </button>
        `
    }
};

function openWikiArticle(id) {

    const article = wikiArticles[id];

    const content =
        document.getElementById("hwContent");

    if (!article || !content) return;

    content.innerHTML = `

        <div class="hw-tabs">

            <span>Article</span>

            <button onclick="renderWiki()">
                Return to directory
            </button>

        </div>

        <h1>${article.title}</h1>

        <div class="hw-article">
            ${article.content}
        </div>

        <footer class="hw-footer">
            Fictional DEEPZERO encyclopedia.
        </footer>

    `;
}


// ==================================================
// V5.3 — ANONYMOUS FORUM
// ==================================================

const afUsers = {

    SYSTEM: {
        role: "Administrator",
        color: "#d6ad62",
        avatar: "S"
    },

    GHOST_09: {
        role: "Senior member",
        color: "#9d8bce",
        avatar: "G"
    },

    Observer_17: {
        role: "Investigator",
        color: "#73a9bc",
        avatar: "O"
    },

    Anonymous_404: {
        role: "Member",
        color: "#a7a7a7",
        avatar: "A"
    },

    UNKNOWN_000: {
        role: "Unknown identity",
        color: "#ce7777",
        avatar: "?"
    },

    NULL: {
        role: "Inactive account",
        color: "#777777",
        avatar: "N"
    }
};

const afCategories = [
    "GENERAL DISCUSSION",
    "MYSTERIES & THEORIES",
    "CLASSIFIED INFORMATION",
    "NETWORK SUPPORT"
];

const afThreads = [

    {
        id: 1,
        category: 0,
        title: "Welcome to the network",
        author: "SYSTEM",
        date: "2026-12-01",
        pinned: true,

        body: `Welcome to the Anonymous Forum.

This community belongs to the fictional DEEPZERO network.

Explore the directory, discover hidden information and share your theories.

All characters and events are fictional.`,

        replies: [
            {
                author: "GHOST_09",
                text: "The network is finally back."
            },
            {
                author: "Observer_17",
                text: "Something has changed since the last update."
            }
        ]
    },

    {
        id: 2,
        category: 0,
        title: "Anyone else receiving strange messages?",
        author: "GHOST_09",
        date: "2026-12-02",

        body: `I received a message from an unknown account.

There was no subject. Only a reference to PROJECT ZERO.

Has anyone checked Black Mail recently?`,

        link: "blackmail",
        linkName: "Open Black Mail",

        replies: [
            {
                author: "Anonymous_404",
                text: "I received the same message."
            },
            {
                author: "UNKNOWN_000",
                text: "You are looking in the wrong place."
            }
        ]
    },

    {
        id: 3,
        category: 1,
        title: "What happened to NULL?",
        author: "Observer_17",
        date: "2026-11-28",

        body: `I found an old network record.

The account NULL disappeared from the directory in 2006.

The last recorded location was Sector 404.

There must be something left in the archives.`,

        link: "archives",
        linkName: "Investigate the archives",

        replies: [
            {
                author: "GHOST_09",
                text: "Check the recovered recordings."
            },
            {
                author: "Anonymous_404",
                text: "NULL and 404. Remember those two details."
            }
        ]
    },

    {
        id: 4,
        category: 1,
        title: "The truth behind Room 666",
        author: "Anonymous_404",
        date: "2026-11-30",

        body: `I have been watching the fictional Room 666 feed.

The room appears abandoned.

The signal occasionally disappears.

I think the broadcast is connected to the old underground facility.`,

        link: "redroom",
        linkName: "Open Room 666",

        replies: [
            {
                author: "Observer_17",
                text: "Watch the signal carefully."
            },
            {
                author: "GHOST_09",
                text: "The camera directory may contain more clues."
            }
        ]
    },

    {
        id: 5,
        category: 2,
        title: "PROJECT ZERO - Recovered evidence",
        author: "UNKNOWN_000",
        date: "2026-12-02",
        pinned: true,

        body: `DOCUMENT STATUS: INCOMPLETE

PROJECT DESIGNATION: ZERO

NETWORK STRUCTURE: FIVE LAYERS

The original document is protected.

Find me in DEAD CHAT.

Use the project designation.`,

        link: "deadchat",
        linkName: "Contact UNKNOWN_000",

        replies: [
            {
                author: "Observer_17",
                text: "What is the purpose of this project?"
            },
            {
                author: "UNKNOWN_000",
                text: "Some answers are buried deeper."
            }
        ]
    },

    {
        id: 6,
        category: 2,
        title: "The five hidden layers",
        author: "NULL",
        date: "2006-09-12",

        body: `The network is not a single destination.

It contains five separate layers.

Every layer reveals another part of the story.

The final destination is called ZERO POINT.`,

        link: "levels",
        linkName: "Explore network levels",

        replies: [
            {
                author: "SYSTEM",
                text: "This fictional account is no longer active."
            }
        ]
    },

    {
        id: 7,
        category: 3,
        title: "How to access the hidden network",
        author: "SYSTEM",
        date: "2026-12-01",

        body: `Network clearance is obtained by solving puzzles.

Start with the available destinations.

Read messages carefully and explore the archives.

Access codes are part of the fictional game.`,

        link: "levels",
        linkName: "Network clearance",
        replies: []
    },

    {
        id: 8,
        category: 3,
        title: "Missing destinations in Hidden Wiki",
        author: "GHOST_09",
        date: "2026-12-02",

        body: `Some destinations are not indexed on the main page.

Check the Hidden Wiki directory.

Restricted services require deeper network clearance.`,

        link: "wiki",
        linkName: "Open Hidden Wiki",

        replies: [
            {
                author: "SYSTEM",
                text: "The directory has been restored."
            }
        ]
    }
];

let afLocalReplies = dzRealLoad("afReplies", {});

if (
    !afLocalReplies ||
    typeof afLocalReplies !== "object" ||
    Array.isArray(afLocalReplies)
) {
    afLocalReplies = {};
}

function afEscape(value) {
    return dzRealEscape(value);
}

function afGetReplies(thread) {

    const local = afLocalReplies[thread.id];

    return [
        ...thread.replies,
        ...(Array.isArray(local)
            ? local.filter(reply =>
                reply &&
                typeof reply.text === "string"
            )
            : [])
    ];
}

renderForum = function() {

    screen.innerHTML = `

        <div class="af-page">

            <header class="af-header">

                <div>

                    <small>DEEPZERO COMMUNITY</small>

                    <h1>ANONYMOUS FORUM</h1>

                    <p>NO NAMES. ONLY SIGNALS.</p>

                </div>

                <span class="af-online">
                    ● VIRTUAL COMMUNITY
                </span>

            </header>

            <nav class="af-nav">

                <button onclick="renderForum()">
                    INDEX
                </button>

                <button onclick="afLatest()">
                    LATEST THREADS
                </button>

                <button onclick="afProfile()">
                    MY PROFILE
                </button>

                <button onclick="navigate('home')">
                    EXIT FORUM
                </button>

            </nav>

            <div class="af-notice">

                All accounts and conversations are fictional.
                Your replies are stored locally in your browser.

            </div>

            <div id="afContent"></div>

            <footer class="af-footer">

                ANONYMOUS FORUM // V5.4

                <br>

                FICTIONAL DEEPZERO COMMUNITY

            </footer>

        </div>

    `;

    afRenderIndex();
};

function afRenderIndex() {

    document.getElementById("afContent").innerHTML = `

        <div class="af-stats">

            <div>
                <strong>${afThreads.length}</strong>
                <span>THREADS</span>
            </div>

            <div>
                <strong>${Object.keys(afUsers).length}</strong>
                <span>CHARACTERS</span>
            </div>

            <div>
                <strong>${afCategories.length}</strong>
                <span>SECTIONS</span>
            </div>

        </div>

        <div class="af-search">

            <input id="afSearch"
                placeholder="Search forum threads..."
                autocomplete="off">

            <button id="afSearchBtn">
                SEARCH
            </button>

        </div>

        <div id="afThreadList"></div>

    `;

    const input = document.getElementById("afSearch");

    input.oninput = () => afRenderThreads(input.value);

    input.onkeydown = event => {
        if (event.key === "Enter") {
            afRenderThreads(input.value);
        }
    };

    document.getElementById("afSearchBtn")
        .onclick = () => afRenderThreads(input.value);

    afRenderThreads("");
}

function afRenderThreads(query = "") {

    const list = document.getElementById("afThreadList");

    if (!list) return;

    query = query.trim().toLowerCase();

    list.innerHTML = afCategories.map((category, i) => {

        const threads = afThreads.filter(thread =>

            thread.category === i &&

            (
                thread.title + " " +
                thread.author + " " +
                thread.body + " " +
                category
            ).toLowerCase().includes(query)
        );

        if (!threads.length) return "";

        return `

            <section class="af-category">

                <div class="af-category-header">

                    <strong>${category}</strong>

                    <small>${threads.length} THREADS</small>

                </div>

                ${threads.map(afThreadRow).join("")}

            </section>

        `;

    }).join("") || `

        <div class="af-empty">
            No matching threads found.
        </div>

    `;
}

function afThreadRow(thread) {

    return `

        <div class="af-thread-row">

            <div class="af-thread-icon">
                ${thread.pinned ? "◆" : "▤"}
            </div>

            <div class="af-thread-info">

                ${thread.pinned ? `

                    <small class="af-pinned">
                        PINNED THREAD
                    </small>

                ` : ""}

                <button onclick="afOpenThread(${thread.id})">

                    ${thread.title}

                </button>

                <p>
                    By ${thread.author} · ${thread.date}
                </p>

            </div>

            <div class="af-reply-count">

                <strong>${afGetReplies(thread).length}</strong>

                <small>REPLIES</small>

            </div>

        </div>

    `;
}

function afOpenThread(id) {

    const thread = afThreads.find(t => t.id === id);

    if (!thread) return;

    const replies = afGetReplies(thread);

    document.getElementById("afContent").innerHTML = `

        <div class="af-breadcrumb">

            <button onclick="afRenderIndex()">
                FORUM INDEX
            </button>

            <span>
                / ${afCategories[thread.category]}
            </span>

        </div>

        <div class="af-thread-heading">

            <h2>${thread.title}</h2>

            <p>
                Started by ${thread.author} · ${thread.date}
            </p>

        </div>

        ${afPost(
            thread.author,
            thread.body,
            thread.date,
            1
        )}

        ${thread.link ? `

            <div class="af-related">

                <span>RELATED DESTINATION</span>

                <button onclick="navigate('${thread.link}')">

                    ${thread.linkName}

                </button>

            </div>

        ` : ""}

        ${replies.map((reply, index) =>

            afPost(
                reply.author,
                reply.text,
                reply.date || thread.date,
                index + 2
            )

        ).join("")}

        <section class="af-reply-box">

            <h3>POST A REPLY</h3>

            <p>Posting as: Anonymous_You</p>

            <textarea id="afReplyInput"
                maxlength="1000"
                placeholder="Write your theory..."></textarea>

            <div class="af-reply-actions">

                <small>LOCAL REPLY ONLY</small>

                <button id="afSubmitReply">
                    SUBMIT REPLY
                </button>

            </div>

            <p id="afReplyStatus"></p>

        </section>

        <button onclick="afRenderIndex()">
            RETURN TO FORUM
        </button>

    `;

    document.getElementById("afSubmitReply")
        .onclick = () => afSubmitReply(id);

    window.scrollTo(0, 0);
}

function afPost(author, message, date, number) {

    const user = Object.prototype.hasOwnProperty.call(
        afUsers, author
    ) ? afUsers[author] : {

        role: "Local explorer",
        color: "#9bce9e",
        avatar: "A"
    };

    return `

        <article class="af-post">

            <div class="af-post-user">

                <div class="af-avatar"
                    style="--af-user-color:${user.color}">

                    ${user.avatar}

                </div>

                <strong style="color:${user.color}">

                    ${afEscape(author)}

                </strong>

                <small>${user.role}</small>

            </div>

            <div class="af-post-content">

                <div class="af-post-meta">

                    <span>${afEscape(date)}</span>

                    <span>#${number}</span>

                </div>

                <div class="af-post-text">${afEscape(message)}</div>

            </div>

        </article>

    `;
}

function afSubmitReply(id) {

    const input = document.getElementById("afReplyInput");

    const status =
        document.getElementById("afReplyStatus");

    const message = input.value.trim();

    if (!message) {

        status.textContent = "Please write a reply.";
        return;
    }

    if (!Array.isArray(afLocalReplies[id])) {
        afLocalReplies[id] = [];
    }

    if (afLocalReplies[id].length >= 50) {

        status.textContent = "Local reply limit reached.";
        return;
    }

    afLocalReplies[id].push({

        author: "Anonymous_You",

        text: message.slice(0, 1000),

        date: new Date().toLocaleDateString()
    });

    const saved = dzRealSave(
        "afReplies",
        afLocalReplies
    );

    afOpenThread(id);

    document.getElementById("afReplyStatus")
        .textContent = saved
            ? "Reply saved locally."
            : "Reply added for this session only.";

    document.querySelector(".af-reply-box")
        .scrollIntoView({block: "center"});
}

function afLatest() {

    const sorted = [...afThreads].sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    document.getElementById("afContent").innerHTML = `

        <h2 class="af-section-title">
            LATEST THREADS
        </h2>

        <section class="af-category">

            ${sorted.map(afThreadRow).join("")}

        </section>

        <button onclick="afRenderIndex()">
            RETURN TO INDEX
        </button>

    `;
}

function afProfile() {

    const total = Object.values(afLocalReplies)
        .reduce((sum, replies) =>

            sum + (
                Array.isArray(replies)
                    ? replies.length
                    : 0
            ), 0
        );

    document.getElementById("afContent").innerHTML = `

        <div class="af-profile">

            <div class="af-avatar af-profile-avatar"
                style="--af-user-color:#9bce9e">

                A

            </div>

            <h2>Anonymous_You</h2>

            <p>ROLE: LOCAL EXPLORER</p>

            <p>NETWORK LEVEL: ${unlockedLevel}</p>

            <p>POSTED REPLIES: ${total}</p>

            <p>ACCOUNT TYPE: FICTIONAL</p>

            <button onclick="navigate('discoveries')">
                VIEW ACHIEVEMENTS
            </button>

            <button onclick="afRenderIndex()">
                RETURN TO FORUM
            </button>

        </div>

    `;
}


// ==================================================
// V5.4 — DARK MARKET PRODUCTS
// ==================================================

const dmProducts = [

    {
        id: 1,
        name: "The Forgotten Journal",
        category: "DOCUMENTS",
        price: 120,
        seller: "GHOST_09",
        rating: 4.9,
        icon: "📕",
        image: "journal",
        rarity: "RARE",

        description:
            "An old fictional journal containing handwritten notes about the DEEPZERO network.",

        secret:
            "The journal mentions an unidentified project called ZERO."
    },

    {
        id: 2,
        name: "Sector 404 Key",
        category: "ARTIFACTS",
        price: 250,
        seller: "NULL",
        rating: 4.7,
        icon: "🗝️",
        image: "key",
        rarity: "CLASSIFIED",

        description:
            "A mysterious brass key recovered from the fictional Sector 404.",

        secret:
            "An inscription reads: NULL — 404."
    },

    {
        id: 3,
        name: "Lost Tape 001",
        category: "COLLECTIBLES",
        price: 180,
        seller: "Observer_17",
        rating: 4.8,
        icon: "📼",
        image: "tape",
        rarity: "RARE",

        description:
            "An unidentified fictional VHS cassette dated November 1998.",

        secret:
            "The label references the LOST MEDIA archive."
    },

    {
        id: 4,
        name: "Unknown Package",
        category: "ARTIFACTS",
        price: 300,
        seller: "UNKNOWN_000",
        rating: 4.6,
        icon: "📦",
        image: "package",
        rarity: "UNKNOWN",

        description:
            "A sealed fictional package of unknown origin.",

        secret:
            "Inside the package is a note: Find ZERO POINT."
    },

    {
        id: 5,
        name: "Encrypted Disk",
        category: "COLLECTIBLES",
        price: 150,
        seller: "GHOST_09",
        rating: 4.8,
        icon: "💾",
        image: "disk",
        rarity: "RARE",

        description:
            "A mysterious fictional disk marked PROJECT ZERO.",

        secret:
            "The disk contains a reference to the DARK TERMINAL."
    },

    {
        id: 6,
        name: "Underground Facility Map",
        category: "DOCUMENTS",
        price: 200,
        seller: "Observer_17",
        rating: 4.9,
        icon: "🗺️",
        image: "map",
        rarity: "CLASSIFIED",

        description:
            "A damaged fictional map of an abandoned underground facility.",

        secret:
            "Five locations are marked. The deepest is ZERO POINT."
    },

    {
        id: 7,
        name: "Anonymous Mask",
        category: "COLLECTIBLES",
        price: 90,
        seller: "Anonymous_404",
        rating: 4.5,
        icon: "🎭",
        image: "mask",
        rarity: "COMMON",

        description:
            "A decorative fictional mask from an unidentified collection.",

        secret:
            "A small marking reads Observer 017."
    },

    {
        id: 8,
        name: "Project Zero Document",
        category: "DOCUMENTS",
        price: 400,
        seller: "UNKNOWN_000",
        rating: 5.0,
        icon: "📁",
        image: "document",
        rarity: "LEGENDARY",

        description:
            "An incomplete fictional document related to the five network layers.",

        secret:
            "Contact UNKNOWN_000 in DEAD CHAT and mention PROJECT ZERO."
    }
];


// ==================================================
// MARKET SAVE SYSTEM
// ==================================================

let dmBalance = 1000;
let dmInventory = [];
let dmCart = [];
let dmCategory = "ALL";

const dmSavedData = dzRealLoad(
    "deepzeroMarket",
    null
);

if (dmSavedData) {

    if (
        Number.isFinite(dmSavedData.balance) &&
        dmSavedData.balance >= 0
    ) {

        dmBalance = dmSavedData.balance;
    }

    if (Array.isArray(dmSavedData.inventory)) {

        dmInventory = [...new Set(

            dmSavedData.inventory.filter(id =>
                dmProducts.some(p => p.id === id)
            )

        )];
    }

    if (Array.isArray(dmSavedData.cart)) {

        dmCart = [...new Set(

            dmSavedData.cart.filter(id =>
                dmProducts.some(p => p.id === id) &&
                !dmInventory.includes(id)
            )

        )];
    }
}

function dmSave() {

    return dzRealSave("deepzeroMarket", {

        balance: dmBalance,
        inventory: dmInventory,
        cart: dmCart

    });
}


// ==================================================
// IMAGE LOADING SYSTEM — FIXED
// PNG / JPG / JPEG / WEBP
// ==================================================

const dmImageExtensions = [
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".PNG",
    ".JPG",
    ".JPEG",
    ".WEBP",
    ".jpg.png",
    ".png.jpg",
    ".png.png",
    ".jpg.jpg"
];

const dmImageCache = new Map();

function dmImage(product) {

    const name = product.image;

    const cached = dmImageCache.get(name);

    const firstPath = cached ||
        "./assets/market/" + name + ".png";

    return `

        <div class="dm-image">

            <span class="dm-image-icon">

                ${product.icon}

            </span>

            <img

                src="${firstPath}"

                alt="${dzRealEscape(product.name)}"

                data-image-name="${name}"

                data-image-index="0"

                loading="lazy"

                onload="dmImageLoaded(this)"

                onerror="dmImageFallback(this)"

                style="
                    position:absolute;
                    inset:0;
                    width:100%;
                    height:100%;
                    object-fit:cover;
                "

            >

        </div>

    `;
}

function dmImageLoaded(img) {

    const name = img.dataset.imageName;

    dmImageCache.set(
        name,
        img.getAttribute("src")
    );

    img.style.display = "block";

    const fallback = img.parentElement
        ?.querySelector(".dm-image-icon");

    if (fallback) {

        fallback.style.visibility = "hidden";
    }
}

function dmImageFallback(img) {

    const name = img.dataset.imageName;

    dmImageCache.delete(name);

    let index = Number(
        img.dataset.imageIndex || 0
    ) + 1;

    if (index >= dmImageExtensions.length) {

        img.onerror = null;

        img.style.display = "none";

        const fallback = img.parentElement
            ?.querySelector(".dm-image-icon");

        if (fallback) {

            fallback.style.visibility = "visible";
        }

        console.warn(
            "DEEPZERO: Missing image for " + name +
            ". Check assets/market/"
        );

        return;
    }

    img.dataset.imageIndex = String(index);

    img.src =
        "./assets/market/" +
        name +
        dmImageExtensions[index];
}


// ==================================================
// MARKET MAIN PAGE
// ==================================================

renderMarket = function() {

    dmCategory = "ALL";

    screen.innerHTML = `

        <div class="dm-page">

            <header class="dm-header">

                <div>

                    <small>DEEPZERO MARKET NETWORK</small>

                    <h1>BLACK BAZAAR</h1>

                    <p>THE FORGOTTEN MARKETPLACE</p>

                </div>

                <div class="dm-balance">

                    <small>VIRTUAL BALANCE</small>

                    <strong id="dmBalance">

                        ${dmBalance.toLocaleString()} ZERO

                    </strong>

                </div>

            </header>

            <nav class="dm-nav">

                <button onclick="renderMarket()">
                    MARKETPLACE
                </button>

                <button onclick="dmShowCart()">

                    CART (<span id="dmCartCount">${dmCart.length}</span>)

                </button>

                <button onclick="dmShowInventory()">
                    MY INVENTORY
                </button>

                <button onclick="dmShowSellers()">
                    SELLERS
                </button>

                <button onclick="navigate('home')">
                    EXIT MARKET
                </button>

            </nav>

            <div class="dm-notice">

                FICTIONAL MARKETPLACE —
                All items, sellers, reviews and currency
                are part of the simulation.
                No real purchases or deliveries.

            </div>

            <div id="dmMessage" role="status"></div>

            <div id="dmContent"></div>

            <footer class="dm-footer">

                BLACK BAZAAR // V5.4

                <br>

                NO REAL FINANCIAL TRANSACTIONS

            </footer>

        </div>

    `;

    dmShowProducts();
};


// ==================================================
// PRODUCT DIRECTORY
// ==================================================

function dmShowProducts() {

    document.getElementById("dmContent").innerHTML = `

        <div class="dm-banner">

            <small>RECOVERED COLLECTION</small>

            <h2>OBJECTS FROM THE UNKNOWN</h2>

            <p>
                Discover forgotten artifacts,
                classified documents and lost memories.
            </p>

        </div>

        <div class="dm-search">

            <input id="dmSearch"
                placeholder="Search the marketplace..."
                autocomplete="off">

            <button id="dmSearchBtn">
                SEARCH
            </button>

        </div>

        <div class="dm-categories">

            ${[
                "ALL",
                "ARTIFACTS",
                "DOCUMENTS",
                "COLLECTIBLES"
            ].map(category => `

                <button

                    data-category="${category}"

                    onclick="dmSelectCategory('${category}')"

                    class="${dmCategory === category
                        ? "dm-selected" : ""}">

                    ${category}

                </button>

            `).join("")}

        </div>

        <div class="dm-result-header">

            <span id="dmResultCount"></span>

            <select id="dmSort">

                <option value="default">
                    Default sorting
                </option>

                <option value="low">
                    Price: Low to high
                </option>

                <option value="high">
                    Price: High to low
                </option>

                <option value="rating">
                    Highest rating
                </option>

            </select>

        </div>

        <div class="dm-grid" id="dmProducts"></div>

    `;

    const input = document.getElementById("dmSearch");

    input.oninput = dmRenderProducts;

    input.onkeydown = event => {

        if (event.key === "Enter") {
            dmRenderProducts();
        }
    };

    document.getElementById("dmSearchBtn")
        .onclick = dmRenderProducts;

    document.getElementById("dmSort")
        .onchange = dmRenderProducts;

    dmRenderProducts();
}

function dmSelectCategory(category) {

    dmCategory = category;

    document.querySelectorAll(
        ".dm-categories button"
    ).forEach(button => {

        button.classList.toggle(
            "dm-selected",
            button.dataset.category === category
        );
    });

    dmRenderProducts();
}

function dmRenderProducts() {

    const query = document.getElementById("dmSearch")
        .value.trim().toLowerCase();

    const sort =
        document.getElementById("dmSort").value;

    let products = dmProducts.filter(product =>

        (
            dmCategory === "ALL" ||
            product.category === dmCategory
        ) &&

        (
            product.name + " " +
            product.description + " " +
            product.seller
        ).toLowerCase().includes(query)
    );

    if (sort === "low") {
        products.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        products.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        products.sort((a, b) => b.rating - a.rating);
    }

    document.getElementById("dmResultCount")
        .textContent = products.length + " ITEMS FOUND";

    document.getElementById("dmProducts")
        .innerHTML = products.map(product => `

        <article class="dm-card">

            ${dmImage(product)}

            <div class="dm-card-content">

                <div class="dm-rarity">

                    ${dmInventory.includes(product.id)
                        ? "OWNED"
                        : product.rarity}

                </div>

                <h3>${product.name}</h3>

                <p>Seller: ${product.seller}</p>

                <div class="dm-rating">

                    ★★★★★ ${product.rating.toFixed(1)}

                </div>

                <strong class="dm-price">

                    ${product.price} ZERO

                </strong>

                <button onclick="dmOpenProduct(${product.id})">

                    VIEW DETAILS

                </button>

            </div>

        </article>

    `).join("") || `

        <p class="dm-empty">
            No matching artifacts found.
        </p>

    `;
}


// ==================================================
// PRODUCT DETAILS
// ==================================================

function dmOpenProduct(id) {

    const product = dmProducts.find(p => p.id === id);

    if (!product) return;

    const owned = dmInventory.includes(id);

    const inCart = dmCart.includes(id);

    document.getElementById("dmContent").innerHTML = `

        <button onclick="dmShowProducts()">

            ← BACK TO MARKETPLACE

        </button>

        <div class="dm-product-detail">

            ${dmImage(product)}

            <div class="dm-detail-info">

                <small>${product.rarity}</small>

                <h2>${product.name}</h2>

                <p>Listed by ${product.seller}</p>

                <div class="dm-rating">

                    ★★★★★ ${product.rating.toFixed(1)}

                </div>

                <p>${product.description}</p>

                <div class="dm-detail-price">

                    ${product.price} ZERO

                </div>

                <button class="dm-primary"

                    onclick="dmAddToCart(${id})"

                    ${owned || inCart ? "disabled" : ""}>

                    ${owned
                        ? "ALREADY OWNED"
                        : inCart
                            ? "IN YOUR CART"
                            : "ADD TO CART"}

                </button>

                ${owned ? `

                    <button onclick="dmInspect(${id})">
                        INSPECT ARTIFACT
                    </button>

                ` : ""}

                <p class="dm-small">

                    Digital fictional collectible.
                    Virtual currency only.

                </p>

            </div>

        </div>

        <section class="dm-reviews">

            <h2>FICTIONAL BUYER REVIEWS</h2>

            <article>

                <strong>Anonymous_17</strong>

                <div class="dm-rating">★★★★★</div>

                <p>
                    An interesting piece of network history.
                </p>

            </article>

            <article>

                <strong>Unknown_42</strong>

                <div class="dm-rating">★★★★☆</div>

                <p>
                    More mysterious than expected.
                    Check the hidden details.
                </p>

            </article>

        </section>

    `;

    window.scrollTo(0, 0);
}


// ==================================================
// MARKET CART
// ==================================================

function dmAddToCart(id) {

    if (!dmProducts.some(p => p.id === id)) return;

    if (dmInventory.includes(id)) {

        dmNotify("You already own this artifact.");

        return;
    }

    if (dmCart.includes(id)) return;

    dmCart.push(id);

    dmSave();

    dmUpdateHeader();

    dmOpenProduct(id);

    dmNotify("Artifact added to your virtual cart.");
}

function dmUpdateHeader() {

    const balance =
        document.getElementById("dmBalance");

    const count =
        document.getElementById("dmCartCount");

    if (balance) {

        balance.textContent =
            dmBalance.toLocaleString() + " ZERO";
    }

    if (count) {

        count.textContent = dmCart.length;
    }
}

function dmShowCart() {

    const products = dmProducts.filter(
        product =>
            dmCart.includes(product.id) &&
            !dmInventory.includes(product.id)
    );

    const total = products.reduce(
        (sum, product) => sum + product.price,
        0
    );

    document.getElementById("dmContent").innerHTML = `

        <h2 class="dm-section-title">
            YOUR VIRTUAL CART
        </h2>

        ${products.map(product => `

            <div class="dm-cart-row">

                <div style="width:90px;flex-shrink:0">

                    ${dmImage(product)}

                </div>

                <div class="dm-cart-info">

                    <h3>${product.name}</h3>

                    <p>${product.price} ZERO</p>

                </div>

                <button onclick="dmRemoveCart(${product.id})">

                    REMOVE

                </button>

            </div>

        `).join("") || `

            <p class="dm-empty">
                Your virtual cart is empty.
            </p>

        `}

        <div class="dm-checkout">

            <p>

                Available balance:

                <strong>${dmBalance} ZERO</strong>

            </p>

            <h2>TOTAL: ${total} ZERO</h2>

            ${total > dmBalance ? `

                <p>Insufficient virtual balance.</p>

            ` : ""}

            <button class="dm-primary"

                onclick="dmCheckout()"

                ${products.length && total <= dmBalance
                    ? "" : "disabled"}>

                CONFIRM VIRTUAL PURCHASE

            </button>

            <button onclick="dmShowProducts()">

                CONTINUE EXPLORING

            </button>

        </div>

    `;
}

function dmRemoveCart(id) {

    dmCart = dmCart.filter(item => item !== id);

    dmSave();

    dmUpdateHeader();

    dmShowCart();
}

function dmCheckout() {

    const products = dmProducts.filter(
        product =>
            dmCart.includes(product.id) &&
            !dmInventory.includes(product.id)
    );

    if (!products.length) return;

    const total = products.reduce(
        (sum, product) => sum + product.price,
        0
    );

    if (total > dmBalance) {

        dmNotify("Insufficient virtual ZERO balance.");

        return;
    }

    dmBalance -= total;

    products.forEach(product => {

        dmInventory.push(product.id);
    });

    dmCart = [];

    const saved = dmSave();

    dmUpdateHeader();

    dmShowInventory();

    dmNotify(saved

        ? "Virtual purchase complete. Check your inventory."

        : "Purchase complete for this session only."
    );
}


// ==================================================
// INVENTORY
// ==================================================

function dmShowInventory() {

    const products = dmProducts.filter(
        product => dmInventory.includes(product.id)
    );

    document.getElementById("dmContent").innerHTML = `

        <h2 class="dm-section-title">

            YOUR ARTIFACT COLLECTION

        </h2>

        <p class="dm-small">

            Collected artifacts:

            ${products.length}/${dmProducts.length}

        </p>

        <div class="dm-grid">

            ${products.map(product => `

                <article class="dm-card">

                    ${dmImage(product)}

                    <div class="dm-card-content">

                        <small class="dm-rarity">

                            OWNED

                        </small>

                        <h3>${product.name}</h3>

                        <button onclick="dmInspect(${product.id})">

                            INSPECT ARTIFACT

                        </button>

                    </div>

                </article>

            `).join("") || `

                <p class="dm-empty">

                    No collected artifacts yet.

                </p>

            `}

        </div>

        <div class="dm-checkout">

            <button onclick="dmShowProducts()">

                RETURN TO MARKET

            </button>

            <button onclick="dmResetMarket()">

                RESET VIRTUAL COLLECTION

            </button>

        </div>

    `;
}

function dmInspect(id) {

    if (!dmInventory.includes(id)) return;

    const product = dmProducts.find(p => p.id === id);

    if (!product) return;

    document.getElementById("dmContent").innerHTML = `

        <button onclick="dmShowInventory()">

            ← RETURN TO INVENTORY

        </button>

        <div class="dm-inspection">

            ${dmImage(product)}

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <div class="dm-secret">

                <small>RECOVERED INFORMATION</small>

                <p>${product.secret}</p>

            </div>

            <button onclick="navigate('archives')">

                EXPLORE RELATED ARCHIVES

            </button>

        </div>

    `;
}

function dmResetMarket() {

    const confirmed = window.confirm(

        "Reset your fictional purchases and restore 1000 ZERO?"
    );

    if (!confirmed) return;

    dmBalance = 1000;

    dmInventory = [];

    dmCart = [];

    const saved = dmSave();

    dmUpdateHeader();

    dmShowInventory();

    dmNotify(saved

        ? "Virtual market collection reset."

        : "Collection reset for this session only."
    );
}


// ==================================================
// SELLER DIRECTORY
// ==================================================

function dmShowSellers() {

    const sellers = [...new Set(
        dmProducts.map(product => product.seller)
    )];

    document.getElementById("dmContent").innerHTML = `

        <h2 class="dm-section-title">

            FICTIONAL SELLER DIRECTORY

        </h2>

        <div class="dm-grid">

            ${sellers.map(seller => `

                <article class="dm-seller">

                    <div class="dm-seller-avatar">?</div>

                    <h3>${seller}</h3>

                    <p>FICTIONAL VENDOR</p>

                    <small>

                        ${dmProducts.filter(
                            p => p.seller === seller
                        ).length} LISTED ITEMS

                    </small>

                    <button onclick="dmFilterSeller('${seller}')">

                        VIEW LISTINGS

                    </button>

                </article>

            `).join("")}

        </div>

    `;
}

function dmFilterSeller(seller) {

    dmCategory = "ALL";

    dmShowProducts();

    document.getElementById("dmSearch")
        .value = seller;

    dmRenderProducts();
}

function dmNotify(message) {

    const element =
        document.getElementById("dmMessage");

    if (element) {

        element.textContent = message;
    }
}


// ==================================================
// DEEPZERO REALISM UPDATE LOADED
// ==================================================

console.log(
    "%c DEEPZERO V5.4 — REALISM LOADED SUCCESSFULLY ",
    "color:#00ff88;background:#080808;padding:10px;"
);

// ==================================================
// END OF REALISM.JS
// ==================================================

// ==========================================
// SECRET ARCHIVES V5.5
// ==========================================

const saDocuments = [
    {
        id: "FILE_001",
        title: "PROJECT ZERO",
        category: "CLASSIFIED",
        date: "2010-01-01",
        level: 1,
        protected: true,
        author: "UNKNOWN_000",
        summary: "Original documents concerning Project Zero.",
        content: `
            PROJECT DESIGNATION: ZERO

            EXPERIMENT ID: 000

            FACILITY: [REDACTED]

            The fictional experiment was divided
            into five separate network layers.

            Each layer contains information
            relating to the original project.

            The final destination is ZERO POINT.

            Further information requires
            communication with UNKNOWN_000.
        `,
        link: "deadchat",
        linkName: "CONTACT UNKNOWN_000"
    },
    {
        id: "FILE_002",
        title: "The First Transmission",
        category: "TRANSMISSIONS",
        date: "1998-11-06",
        level: 1,
        author: "SYSTEM",
        summary: "The earliest recovered network transmission.",
        content: `
            TRANSMISSION REPORT 001

            SOURCE: UNKNOWN

            A fictional signal was recovered
            from an abandoned virtual server.

            The transmission contained
            the following hexadecimal message:

            44 45 45 50 5A 45 52 4F

            The original recording was archived.

            Investigators believe the message
            contains the name of the network.
        `,
        link: "encrypted",
        linkName: "DECODE TRANSMISSION"
    },
    {
        id: "FILE_003",
        title: "Ghost Network Incident",
        category: "INCIDENTS",
        date: "2003-04-17",
        level: 1,
        corrupted: true,
        author: "GHOST_09",
        summary: "A partially corrupted investigation report.",
        content: `
            INCIDENT REPORT 009

            NETWORK STATUS: UNKNOWN

            Several fictional nodes disappeared
            from the original directory.

            The remaining signal originated
            from an unidentified server.

            Recovered account: GHOST_09

            [DATA CORRUPTED]

            The investigation remains incomplete.
        `,
        link: "ghost",
        linkName: "INVESTIGATE GHOST NETWORK"
    },
    {
        id: "FILE_004",
        title: "Room 666 Investigation",
        category: "INCIDENTS",
        date: "2026-11-30",
        level: 1,
        author: "Observer_17",
        summary: "An investigation into a mysterious simulated broadcast.",
        content: `
            INVESTIGATION REPORT 666

            CAMERA: CAM_666

            LOCATION: FICTIONAL BASEMENT

            The room appears abandoned.

            The simulated feed periodically
            loses its signal.

            No real individuals or live cameras
            are involved in this recording.

            The room may be connected to
            the fictional underground facility.
        `,
        link: "redroom",
        linkName: "OPEN SIMULATED BROADCAST"
    },
    {
        id: "FILE_005",
        title: "Sector 404",
        category: "INCIDENTS",
        date: "2006-09-12",
        level: 2,
        author: "NULL",
        summary: "Recovered records of an inactive network identity.",
        content: `
            SECTOR REPORT 404

            USER IDENTIFICATION: NULL

            IDENTIFICATION NUMBER: 404

            ACCOUNT STATUS: INACTIVE

            The final recovered recording
            was found inside the LOST MEDIA archive.

            A combination of the username
            and identification number may
            reveal the next network layer.
        `,
        link: "lostmedia",
        linkName: "OPEN LOST MEDIA"
    },
    {
        id: "FILE_006",
        title: "Underground Facility",
        category: "CLASSIFIED",
        date: "2010-02-14",
        level: 3,
        author: "UNKNOWN_000",
        summary: "Restricted information about the fictional facility.",
        content: `
            FACILITY REPORT 003

            DESIGNATION: [REDACTED]

            Five network sectors were identified.

            The surveillance directory
            contains additional information.

            CAMERA ACCESS: RESTRICTED

            Recovered destination: ABYSS

            Reference number: 000

            Further analysis is available
            in the DARK TERMINAL.
        `,
        link: "terminal",
        linkName: "OPEN DARK TERMINAL"
    },
    {
        id: "FILE_007",
        title: "The Abyss Report",
        category: "CLASSIFIED",
        date: "2010-06-06",
        level: 4,
        author: "GHOST_09",
        summary: "Documents recovered from the fourth network layer.",
        content: `
            ABYSS INVESTIGATION REPORT

            CLEARANCE: LEVEL 04

            Only one destination remains.

            Its designation consists of
            two separate words:

            ZERO

            POINT

            Combine them to continue
            the fictional investigation.
        `,
        link: "levels",
        linkName: "CONTINUE TO NETWORK LEVELS"
    },
    {
        id: "FILE_008",
        title: "Final Experiment",
        category: "CLASSIFIED",
        date: "2010-12-31",
        level: 5,
        author: "UNKNOWN_000",
        summary: "The final recovered document of Project Zero.",
        content: `
            PROJECT ZERO — FINAL REPORT

            CLEARANCE: LEVEL 05

            All five fictional network layers
            have been discovered.

            You have reached the deepest
            available destination.

            EXPERIMENT STATUS: UNKNOWN

            FINAL MESSAGE:

            Every answer reveals another question.

            END OF RECOVERED DOCUMENT.
        `,
        link: "level5",
        linkName: "RETURN TO ZERO POINT"
    }
];

// ==========================================
// ARCHIVE SAVE SYSTEM
// ==========================================

let saReadFiles = dzRealLoad(
    "deepzeroArchiveRead", []
);

let saBookmarks = dzRealLoad(
    "deepzeroArchiveBookmarks", []
);

if (!Array.isArray(saReadFiles)) {
    saReadFiles = [];
}

if (!Array.isArray(saBookmarks)) {
    saBookmarks = [];
}

let saCategory = "ALL";

function saSave() {

    dzRealSave(
        "deepzeroArchiveRead",
        saReadFiles
    );

    dzRealSave(
        "deepzeroArchiveBookmarks",
        saBookmarks
    );
}

function saLocked(file) {

    return (
        unlockedLevel < file.level ||
        (file.protected && !projectUnlocked)
    );
}

// ==========================================
// MAIN ARCHIVE PAGE
// ==========================================

renderArchives = function() {

    saCategory = "ALL";

    screen.innerHTML = `

        <div class="sa-page">

            <header class="sa-header">

                <div class="sa-brand">

                    <div class="sa-logo">▤</div>

                    <div>

                        <small>
                            DEEPZERO INTELLIGENCE DATABASE
                        </small>

                        <h1>SECRET ARCHIVES</h1>

                        <p>
                            RESTRICTED DOCUMENT DATABASE
                        </p>

                    </div>

                </div>

                <div class="sa-clearance">

                    <small>SECURITY CLEARANCE</small>

                    <strong>
                        LEVEL 0${unlockedLevel}
                    </strong>

                </div>

            </header>

            <nav class="sa-nav">

                <button onclick="renderArchives()">
                    ALL DOCUMENTS
                </button>

                <button onclick="saShowBookmarks()">
                    BOOKMARKS
                </button>

                <button onclick="saShowRead()">
                    READ HISTORY
                </button>

                <button onclick="navigate('levels')">
                    CLEARANCE
                </button>

                <button onclick="navigate('home')">
                    EXIT ARCHIVES
                </button>

            </nav>

            <div class="sa-warning">

                ⚠ FICTIONAL CLASSIFIED DATABASE

                <p>
                    All documents, investigations and
                    incidents are fictional.
                </p>

            </div>

            <div id="saContent"></div>

            <footer class="sa-footer">

                SECRET ARCHIVES // V5.5

                <br>

                DEEPZERO FICTIONAL DATABASE

            </footer>

        </div>

    `;

    saShowDirectory();
};

// ==========================================
// DOCUMENT DIRECTORY
// ==========================================

function saShowDirectory() {

    const locked = saDocuments.filter(
        saLocked
    ).length;

    const corrupted = saDocuments.filter(
        file => file.corrupted
    ).length;

    document.getElementById("saContent").innerHTML = `

        <div class="sa-stats">

            <div>

                <strong>${saDocuments.length}</strong>

                <span>DOCUMENTS</span>

            </div>

            <div>

                <strong>${locked}</strong>

                <span>RESTRICTED</span>

            </div>

            <div>

                <strong>${corrupted}</strong>

                <span>CORRUPTED</span>

            </div>

            <div>

                <strong>${saReadFiles.length}</strong>

                <span>READ FILES</span>

            </div>

        </div>

        <div class="sa-search">

            <input id="saSearch"
                placeholder="Search classified documents..."
                autocomplete="off">

            <button id="saSearchBtn">
                SEARCH
            </button>

        </div>

        <div class="sa-filters">

            ${[
                "ALL",
                "CLASSIFIED",
                "INCIDENTS",
                "TRANSMISSIONS",
                "AVAILABLE"
            ].map(category => `

                <button
                    onclick="saSelectCategory('${category}')"
                    data-sa-category="${category}"
                    class="${saCategory === category
                        ? "sa-selected" : ""}">

                    ${category}

                </button>

            `).join("")}

        </div>

        <div id="saFileCount"></div>

        <div id="saFiles"></div>

    `;

    const input = document.getElementById("saSearch");

    input.oninput = saRenderFiles;

    input.onkeydown = event => {

        if (event.key === "Enter") {
            saRenderFiles();
        }
    };

    document.getElementById("saSearchBtn")
        .onclick = saRenderFiles;

    saRenderFiles();
}

function saSelectCategory(category) {

    saCategory = category;

    document.querySelectorAll(
        "[data-sa-category]"
    ).forEach(button => {

        button.classList.toggle(
            "sa-selected",
            button.dataset.saCategory === category
        );
    });

    saRenderFiles();
}

function saRenderFiles() {

    const query = document.getElementById("saSearch")
        .value.trim().toLowerCase();

    const files = saDocuments.filter(file => {

        const categoryMatches =
            saCategory === "ALL" ||
            saCategory === file.category ||
            (
                saCategory === "AVAILABLE" &&
                !saLocked(file)
            );

        const searchMatches = (

            file.id + " " +
            file.title + " " +
            file.summary + " " +
            file.category + " " +
            file.author

        ).toLowerCase().includes(query);

        return categoryMatches && searchMatches;
    });

    document.getElementById("saFileCount")
        .textContent = files.length + " DOCUMENTS FOUND";

    document.getElementById("saFiles")
        .innerHTML = files.map(saFileRow).join("") || `

            <p class="sa-empty">
                No matching documents found.
            </p>

        `;
}

// ==========================================
// DOCUMENT ROW
// ==========================================

function saFileRow(file) {

    const locked = saLocked(file);

    const bookmarked =
        saBookmarks.includes(file.id);

    const read =
        saReadFiles.includes(file.id);

    const status = locked

        ? file.protected
            ? "CLASSIFIED"
            : "LEVEL " + file.level

        : file.corrupted
            ? "CORRUPTED"
            : "AVAILABLE";

    return `

        <article class="sa-file">

            <div class="sa-file-icon">

                ${locked ? "▣" : "▤"}

            </div>

            <div class="sa-file-info">

                <small>

                    ${file.id} · ${file.date}

                </small>

                <h3>${file.title}</h3>

                <p>${file.summary}</p>

                <div class="sa-file-tags">

                    <span class="${locked
                        ? "sa-locked"
                        : "sa-available"}">

                        ${status}

                    </span>

                    ${read ? "<span>READ</span>" : ""}

                    ${bookmarked
                        ? "<span>★ BOOKMARKED</span>"
                        : ""}

                </div>

            </div>

            <button onclick="saOpenFile('${file.id}')">

                ${locked ? "REQUEST ACCESS" : "OPEN FILE"}

            </button>

        </article>

    `;
}

// ==========================================
// OPEN DOCUMENT
// ==========================================

function saOpenFile(id) {

    const file = saDocuments.find(
        document => document.id === id
    );

    if (!file) return;

    const content =
        document.getElementById("saContent");

    if (saLocked(file)) {

        content.innerHTML = `

            <div class="sa-denied">

                <div class="sa-denied-icon">▣</div>

                <h1>ACCESS DENIED</h1>

                <h2>${file.title}</h2>

                <p>

                    ${file.protected

                        ? "This document requires Project Zero authorization."

                        : "Required security clearance: Level " +
                          file.level}

                </p>

                <p>
                    Current clearance: Level ${unlockedLevel}
                </p>

                <button onclick="navigate('${file.protected
                    ? "mystery"
                    : "levels"}')">

                    REQUEST AUTHORIZATION

                </button>

                <button onclick="saShowDirectory()">

                    RETURN TO ARCHIVES

                </button>

            </div>

        `;

        return;
    }

    if (!saReadFiles.includes(id)) {

        saReadFiles.push(id);

        saSave();
    }

    content.innerHTML = `

        <div class="sa-document-toolbar">

            <button onclick="saShowDirectory()">

                ← BACK TO ARCHIVES

            </button>

            <button onclick="saToggleBookmark('${id}')"
                id="saBookmarkButton">

                ${saBookmarks.includes(id)
                    ? "★ REMOVE BOOKMARK"
                    : "☆ BOOKMARK"}

            </button>

        </div>

        <article class="sa-paper">

            <div class="sa-stamp">

                ${file.category === "CLASSIFIED"
                    ? "CLASSIFIED"
                    : "RECOVERED"}

            </div>

            <div class="sa-paper-header">

                <small>

                    DEEPZERO FICTIONAL ARCHIVE

                </small>

                <h1>${file.title}</h1>

            </div>

            <div class="sa-metadata">

                <div>
                    FILE ID: ${file.id}
                </div>

                <div>
                    DATE: ${file.date}
                </div>

                <div>
                    AUTHOR: ${file.author}
                </div>

                <div>
                    CATEGORY: ${file.category}
                </div>

                <div>
                    CLEARANCE: LEVEL ${file.level}
                </div>

                <div>

                    STATUS:

                    ${file.corrupted
                        ? "PARTIALLY CORRUPTED"
                        : "RECOVERED"}

                </div>

            </div>

            ${file.corrupted ? `

                <div class="sa-corrupted">

                    ⚠ PARTIAL DATA RECOVERY

                    Some information is unavailable.

                </div>

            ` : ""}

            <div class="sa-document-text">

                ${saFormatText(file.content)}

            </div>

            <div class="sa-paper-footer">

                END OF DOCUMENT

                <br>

                FICTIONAL DEEPZERO RECORD

            </div>

        </article>

        <div class="sa-related">

            <small>RELATED DESTINATION</small>

            <button onclick="navigate('${file.link}')">

                ${file.linkName} →

            </button>

        </div>

    `;

    window.scrollTo(0, 0);
}

// ==========================================
// REDACTED TEXT
// ==========================================

function saFormatText(text) {

    return dzRealEscape(text.trim())

        .replace(

            /\[REDACTED\]/g,

            '<span class="sa-redacted">REDACTED</span>'

        )

        .replace(

            /\[DATA CORRUPTED\]/g,

            '<span class="sa-damaged">[DATA CORRUPTED]</span>'

        );
}

// ==========================================
// BOOKMARKS
// ==========================================

function saToggleBookmark(id) {

    if (saBookmarks.includes(id)) {

        saBookmarks = saBookmarks.filter(
            item => item !== id
        );

    } else {

        saBookmarks.push(id);
    }

    saSave();

    const button = document.getElementById(
        "saBookmarkButton"
    );

    if (button) {

        button.textContent = saBookmarks.includes(id)

            ? "★ REMOVE BOOKMARK"

            : "☆ BOOKMARK";
    }
}

function saShowBookmarks() {

    const files = saDocuments.filter(
        file => saBookmarks.includes(file.id)
    );

    document.getElementById("saContent")
        .innerHTML = `

        <h2 class="sa-section-title">

            BOOKMARKED DOCUMENTS

        </h2>

        ${files.map(saFileRow).join("") || `

            <p class="sa-empty">

                No bookmarked documents yet.

            </p>

        `}

        <button onclick="saShowDirectory()">

            RETURN TO ARCHIVES

        </button>

    `;
}

// ==========================================
// READ HISTORY
// ==========================================

function saShowRead() {

    const files = saReadFiles

        .map(id => saDocuments.find(
            file => file.id === id
        ))

        .filter(Boolean)

        .reverse();

    document.getElementById("saContent")
        .innerHTML = `

        <h2 class="sa-section-title">

            DOCUMENT READ HISTORY

        </h2>

        ${files.map(saFileRow).join("") || `

            <p class="sa-empty">

                No documents have been read.

            </p>

        `}

        <button onclick="saShowDirectory()">

            RETURN TO ARCHIVES

        </button>

    `;
}

console.log("DEEPZERO V5.5 — SECRET ARCHIVES LOADED");

// ==========================================
// END SECRET ARCHIVES V5.5
// ==========================================

// ==========================================
// MYSTERY ROOM V5.6
// ==========================================

const mrEvidence = [
    {
        id: 1,
        icon: "📄",
        name: "DOCUMENT 001",
        type: "CLASSIFIED DOCUMENT",
        content: `EXPERIMENT 000

The original access password
is connected to the identity
of this fictional network.

The answer has been visible
since the beginning.`,
        hint: "Remember the network name.",
        link: "archives",
        linkName: "OPEN SECRET ARCHIVES"
    },
    {
        id: 2,
        icon: "✉️",
        name: "UNKNOWN LETTER",
        type: "RECOVERED MESSAGE",
        content: `To the unknown explorer,

If you are reading this,
the network has been restored.

The password contains
eight characters.

No spaces.

Do not forget where you started.

— UNKNOWN_000`,
        hint: "Eight characters without spaces.",
        link: "blackmail",
        linkName: "CHECK BLACK MAIL"
    },
    {
        id: 3,
        icon: "🗝️",
        name: "RECOVERED KEY",
        type: "PHYSICAL EVIDENCE",
        content: `EVIDENCE ITEM 003

A fictional antique key
was recovered from Sector 404.

An inscription reads:

ZERO

The key appears connected
to the original experiment.`,
        hint: "The final four characters are ZERO.",
        link: "market",
        linkName: "VISIT BLACK BAZAAR"
    },
    {
        id: 4,
        icon: "▤",
        name: "ENCRYPTED MESSAGE",
        type: "UNKNOWN TRANSMISSION",
        content: `TRANSMISSION 000

ENCODING: HEXADECIMAL

44 45 45 50 5A 45 52 4F

SOURCE: UNKNOWN

STATUS: RECOVERED`,
        hint: "Decode the hexadecimal message.",
        link: "encrypted",
        linkName: "DECODE MESSAGE"
    },
    {
        id: 5,
        icon: "📼",
        name: "LOST RECORDING",
        type: "TRANSCRIPT",
        content: `RECOVERED AUDIO TRANSCRIPT

[00:01] The signal is unstable.

[00:05] We have lost contact.

[00:09] The experiment remains active.

[00:12] Remember the network name.

[END OF FICTIONAL RECORDING]`,
        hint: "The password is related to DEEPZERO.",
        link: "ghost",
        linkName: "INVESTIGATE GHOST NETWORK"
    },
    {
        id: 6,
        icon: "📷",
        name: "ROOM 666 REPORT",
        type: "INVESTIGATION RECORD",
        content: `CAMERA REPORT 666

LOCATION: UNKNOWN FACILITY

The fictional room is empty.

The recovered camera signal
references PROJECT ZERO.

The original experiment
is protected by an access code.`,
        hint: "The vault contains Project Zero.",
        link: "redroom",
        linkName: "OPEN ROOM 666"
    }
];

// ==========================================
// SAVE INVESTIGATION PROGRESS
// ==========================================

let mrDiscovered = dzRealLoad(
    "deepzeroMysteryEvidence", []
);

if (!Array.isArray(mrDiscovered)) {
    mrDiscovered = [];
}

mrDiscovered = [...new Set(
    mrDiscovered.filter(id =>
        mrEvidence.some(item => item.id === id)
    )
)];

let mrAttempts = 0;

function mrSave() {

    dzRealSave(
        "deepzeroMysteryEvidence",
        mrDiscovered
    );
}

// ==========================================
// MYSTERY ROOM PAGE
// ==========================================

renderMystery = function() {

    screen.innerHTML = `

        <div class="mr-page">

            <header class="mr-header">

                <div>

                    <small>
                        UNKNOWN FACILITY // ROOM 000
                    </small>

                    <h1>MYSTERY ROOM</h1>

                    <p>
                        EVERY SECRET LEAVES A TRACE.
                    </p>

                </div>

                <span class="mr-status">

                    ● ${projectUnlocked
                        ? "VAULT UNLOCKED"
                        : "RESTRICTED AREA"}

                </span>

            </header>

            <div class="mr-notice">

                FICTIONAL INVESTIGATION EXPERIENCE

                <p>
                    Examine the recovered evidence
                    and discover the vault access code.
                </p>

            </div>

            <section class="mr-scene" id="mrScene">

    <button class="mr-scene-arrow mr-scene-left"
        onclick="mrPrevScene()">‹</button>

    <button class="mr-scene-arrow mr-scene-right"
        onclick="mrNextScene()">›</button>

    <div class="mr-scene-shade"></div>

    <div class="mr-scene-label">

        LOCATION: UNKNOWN

        <br>

        ROOM IDENTIFICATION: 000

    </div>

    <div class="mr-scene-symbol">

        ◈

    </div>

    <div class="mr-scene-caption">

        PROJECT ZERO INVESTIGATION

    </div>

</section>

                <div class="mr-scene-shade"></div>

                <div class="mr-scene-label">

                    LOCATION: UNKNOWN

                    <br>

                    ROOM IDENTIFICATION: 000

                </div>

                <div class="mr-scene-symbol">

                    ◈

                </div>

                <div class="mr-scene-caption">

                    PROJECT ZERO INVESTIGATION

                </div>

            </section>

            <div class="mr-progress">

                <div class="mr-progress-header">

                    <span>INVESTIGATION PROGRESS</span>

                    <strong id="mrProgressText">

                        ${mrDiscovered.length}/${mrEvidence.length}

                    </strong>

                </div>

                <div class="mr-progress-track">

                    <div id="mrProgressBar"
                        style="width:${
                            mrDiscovered.length /
                            mrEvidence.length * 100
                        }%">

                    </div>

                </div>

            </div>

            <div class="mr-layout">

                <section>

                    <h2 class="mr-section-title">

                        INVESTIGATION BOARD

                    </h2>

                    <div class="mr-evidence-grid"
                        id="mrEvidenceGrid">

                    </div>

                </section>

                <aside class="mr-reader"
                    id="mrEvidenceReader">

                    <div class="mr-reader-icon">▤</div>

                    <h2>SELECT EVIDENCE</h2>

                    <p>
                        Examine an item from the
                        investigation board.
                    </p>

                </aside>

            </div>

            <section class="mr-vault"
                id="mrVault">

            </section>

            <div class="mr-navigation">

                <button onclick="navigate('archives')">

                    SECRET ARCHIVES

                </button>

                <button onclick="navigate('home')">

                    EXIT ROOM

                </button>

            </div>

            <footer class="mr-footer">

                MYSTERY ROOM // V5.6

                <br>

                ALL EVIDENCE AND EVENTS ARE FICTIONAL

            </footer>

        </div>

    `;

    mrRenderEvidence();

    mrRenderVault();
    mrStartSceneSlider();
};

// ==========================================
// EVIDENCE BOARD
// ==========================================

function mrRenderEvidence() {

    const grid = document.getElementById(
        "mrEvidenceGrid"
    );

    if (!grid) return;

    grid.innerHTML = mrEvidence.map(item => `

        <button class="mr-evidence-card
            ${mrDiscovered.includes(item.id)
                ? "mr-evidence-found" : ""}"

            onclick="mrOpenEvidence(${item.id})">

            <span class="mr-evidence-icon">

                ${item.icon}

            </span>

            <strong>${item.name}</strong>

            <small>${item.type}</small>

            <span class="mr-evidence-state">

                ${mrDiscovered.includes(item.id)
                    ? "✓ EXAMINED"
                    : "NOT EXAMINED"}

            </span>

        </button>

    `).join("");
}

// ==========================================
// OPEN EVIDENCE
// ==========================================

function mrOpenEvidence(id) {

    const item = mrEvidence.find(
        evidence => evidence.id === id
    );

    const reader = document.getElementById(
        "mrEvidenceReader"
    );

    if (!item || !reader) return;

    if (!mrDiscovered.includes(id)) {

        mrDiscovered.push(id);

        mrSave();

        mrRenderEvidence();

        mrUpdateProgress();
    }

    reader.innerHTML = `

        <div class="mr-reader-icon">

            ${item.icon}

        </div>

        <small class="mr-reader-type">

            ${item.type}

        </small>

        <h2>${item.name}</h2>

        <div class="mr-evidence-document">

            ${dzRealEscape(item.content)}

        </div>

        <button onclick="mrShowHint(${id})">

            REVEAL HINT

        </button>

        <div id="mrHintText"></div>

        <button onclick="navigate('${item.link}')">

            ${item.linkName}

        </button>

    `;
}

function mrUpdateProgress() {

    const text = document.getElementById(
        "mrProgressText"
    );

    const bar = document.getElementById(
        "mrProgressBar"
    );

    if (text) {

        text.textContent =
            mrDiscovered.length + "/" +
            mrEvidence.length;
    }

    if (bar) {

        bar.style.width =
            mrDiscovered.length /
            mrEvidence.length * 100 + "%";
    }
}

function mrShowHint(id) {

    const item = mrEvidence.find(
        evidence => evidence.id === id
    );

    const hint = document.getElementById(
        "mrHintText"
    );

    if (!item || !hint) return;

    hint.textContent = "HINT: " + item.hint;
}

// ==========================================
// PROJECT ZERO VAULT
// ==========================================

function mrRenderVault() {

    const vault = document.getElementById("mrVault");

    if (!vault) return;

    if (projectUnlocked) {

        vault.innerHTML = `

            <div class="mr-vault-door mr-vault-open">

                <div class="mr-vault-wheel">✓</div>

            </div>

            <h2>PROJECT ZERO VAULT</h2>

            <div class="mr-access-granted">

                ACCESS GRANTED

            </div>

            <p>
                The confidential document is available.
            </p>

            <button onclick="navigate('project-zero')">

                OPEN PROJECT ZERO

            </button>

            <button onclick="navigate('archives')">

                VIEW CLASSIFIED ARCHIVES

            </button>

        `;

        return;
    }

    vault.innerHTML = `

        <div class="mr-vault-door">

            <div class="mr-vault-wheel">✥</div>

        </div>

        <h2>PROJECT ZERO VAULT</h2>

        <p class="mr-vault-restricted">

            SECURITY STATUS: LOCKED

        </p>

        <p>
            Enter the access code recovered
            from the investigation evidence.
        </p>

        <div class="mr-code-entry">

            <input id="mrCode"
                type="text"
                maxlength="30"
                autocomplete="off"
                spellcheck="false"
                placeholder="ENTER ACCESS CODE">

            <button id="mrUnlock">

                UNLOCK VAULT

            </button>

        </div>

        <div id="mrCodeStatus" role="status"></div>

        <small class="mr-attempts">

            FAILED ATTEMPTS:
            <span id="mrAttemptCount">

                ${mrAttempts}

            </span>

        </small>

    `;

    const input = document.getElementById("mrCode");

    document.getElementById("mrUnlock")
        .onclick = mrUnlockVault;

    input.onkeydown = event => {

        if (event.key === "Enter") {

            mrUnlockVault();
        }
    };
}

// ==========================================
// UNLOCK VAULT
// ==========================================

function mrUnlockVault() {

    const input = document.getElementById("mrCode");

    const status = document.getElementById(
        "mrCodeStatus"
    );

    if (!input || !status) return;

    const code = input.value.trim().toUpperCase();

    if (!code) {

        status.textContent = "ENTER AN ACCESS CODE.";

        return;
    }

    if (code !== "DEEPZERO") {

        mrAttempts++;

        document.getElementById(
            "mrAttemptCount"
        ).textContent = mrAttempts;

        status.className = "mr-access-denied";

        status.textContent =
            "ACCESS DENIED — INCORRECT CODE";

        input.classList.add("mr-invalid");

        input.select();

        if (mrAttempts >= 3) {

            status.textContent +=
                " — CHECK THE RECOVERED EVIDENCE.";
        }

        return;
    }

    projectUnlocked = true;

    try {

        localStorage.setItem(
            "deepzeroProject",
            "true"
        );

    } catch (error) {}

    mrRenderVault();

    if (typeof checkDzAchievements === "function") {

        checkDzAchievements();
    }

    if (typeof showDzNotification === "function") {

        showDzNotification(
            "PROJECT ZERO VAULT UNLOCKED"
        );
    }
}

// ==========================================
// END MYSTERY ROOM V5.6
// ==========================================

console.log("DEEPZERO V5.6 — MYSTERY ROOM LOADED");
// ==========================================
// MYSTERY ROOM IMAGE SLIDER
// ==========================================

const mrSceneImages = [
    "./assets/mystery/investigation1.jpg",
    "./assets/mystery/investigation2.jpg",
    "./assets/mystery/investigation3.jpg",
    "./assets/mystery/investigation4.jpg"
];

let mrSceneIndex = 0;
let mrSceneTimer = null;

function mrStartSceneSlider() {

    const scene = document.getElementById("mrScene");

    if (!scene) return;

    function showSceneImage(index) {
        mrSceneIndex = index;

        scene.style.backgroundImage = `
            url("${mrSceneImages[mrSceneIndex]}"),
            radial-gradient(
                ellipse at 50% 35%,
                #39434a,
                #171c20 45%,
                #080a0c 100%
            )
        `;
    }

    showSceneImage(0);

    clearInterval(mrSceneTimer);

    mrSceneTimer = setInterval(() => {

        if (currentPage !== "mystery") {
            clearInterval(mrSceneTimer);
            return;
        }

        mrSceneIndex =
            (mrSceneIndex + 1) % mrSceneImages.length;

        showSceneImage(mrSceneIndex);

    }, 5000);
}

function mrPrevScene() {

    const scene = document.getElementById("mrScene");
    if (!scene) return;

    mrSceneIndex =
        (mrSceneIndex - 1 + mrSceneImages.length) %
        mrSceneImages.length;

    scene.style.backgroundImage = `
        url("${mrSceneImages[mrSceneIndex]}"),
        radial-gradient(
            ellipse at 50% 35%,
            #39434a,
            #171c20 45%,
            #080a0c 100%
        )
    `;
}

function mrNextScene() {

    const scene = document.getElementById("mrScene");
    if (!scene) return;

    mrSceneIndex =
        (mrSceneIndex + 1) % mrSceneImages.length;

    scene.style.backgroundImage = `
        url("${mrSceneImages[mrSceneIndex]}"),
        radial-gradient(
            ellipse at 50% 35%,
            #39434a,
            #171c20 45%,
            #080a0c 100%
        )
    `;
}

// ==========================================
// ENCRYPTED MESSAGES V5.7
// ==========================================

(function () {

    const messages = [
        {
            id: 1,
            title: "FIRST TRANSMISSION",
            type: "HEX",
            sender: "UNKNOWN_000",
            date: "1998-11-06",
            code: "44 45 45 50 5A 45 52 4F",
            hint: "Each pair represents one character.",
            description: "The original network identity.",
            link: "mystery"
        },
        {
            id: 2,
            title: "MISSING IDENTITY",
            type: "BINARY",
            sender: "GHOST_09",
            date: "2006-09-12",
            code: "01001110 01010101 01001100 01001100",
            hint: "Each group contains eight bits.",
            description: "The identity of the missing user.",
            link: "archives"
        },
        {
            id: 3,
            title: "GHOST SIGNAL",
            type: "MORSE",
            sender: "UNKNOWN",
            date: "2003-04-17",
            code: "--. .... --- ... -",
            hint: "Dots and dashes represent letters.",
            description: "A recovered fictional radio signal.",
            link: "ghost"
        },
        {
            id: 4,
            title: "SECTOR 404",
            type: "BASE64",
            sender: "NULL",
            date: "2006-09-12",
            code: "TlVMTDQwNA==",
            hint: "A message encoded using Base64.",
            description: "A clue to the deeper network.",
            link: "levels"
        },
        {
            id: 5,
            title: "THE ABYSS",
            type: "HEX",
            sender: "SYSTEM",
            date: "2010-02-14",
            code: "41 42 59 53 53 30 30 30",
            hint: "Convert hexadecimal into text.",
            description: "A restricted fictional transmission.",
            level: 3,
            link: "levels"
        },
        {
            id: 6,
            title: "FINAL DESTINATION",
            type: "BASE64",
            sender: "UNKNOWN_000",
            date: "2010-12-31",
            code: "WkVST1BPSU5U",
            hint: "The final destination contains two words.",
            description: "The last recovered transmission.",
            level: 4,
            link: "levels"
        }
    ];

    const morse = {
        ".-": "A",
        "-...": "B",
        "-.-.": "C",
        "-..": "D",
        ".": "E",
        "..-.": "F",
        "--.": "G",
        "....": "H",
        "..": "I",
        ".---": "J",
        "-.-": "K",
        ".-..": "L",
        "--": "M",
        "-.": "N",
        "---": "O",
        ".--.": "P",
        "--.-": "Q",
        ".-.": "R",
        "...": "S",
        "-": "T",
        "..-": "U",
        "...-": "V",
        ".--": "W",
        "-..-": "X",
        "-.--": "Y",
        "--..": "Z",
        "-----": "0",
        ".----": "1",
        "..---": "2",
        "...--": "3",
        "....-": "4",
        ".....": "5",
        "-....": "6",
        "--...": "7",
        "---..": "8",
        "----.": "9",
        "/": " "
    };

    let solved = [];
    let selected = null;

    try {

        const saved = JSON.parse(
            localStorage.getItem("dzDecodedMessages") || "[]"
        );

        if (Array.isArray(saved)) {

            solved = [...new Set(
                saved.filter(id =>
                    messages.some(m => m.id === id)
                )
            )];

        }

    } catch (error) {}

    function escape(value) {

        const div = document.createElement("div");

        div.textContent = String(value);

        return div.innerHTML;

    }

    function decode(type, input) {

        input = input.trim();

        if (!input) {

            throw new Error("Enter an encoded message.");

        }

        if (input.length > 5000) {

            throw new Error("Message is too long.");

        }

        switch (type) {

            case "HEX": {

                const clean = input.replace(/\s+/g, "");

                if (
                    !/^[0-9a-f]+$/i.test(clean) ||
                    clean.length % 2 !== 0
                ) {

                    throw new Error(
                        "Invalid hexadecimal message."
                    );

                }

                return clean.match(/.{2}/g)
                    .map(byte =>
                        String.fromCharCode(
                            parseInt(byte, 16)
                        )
                    ).join("");

            }

            case "BINARY": {

                const clean = input.replace(/\s+/g, "");

                if (
                    !/^[01]+$/.test(clean) ||
                    clean.length % 8 !== 0
                ) {

                    throw new Error(
                        "Invalid binary message."
                    );

                }

                return clean.match(/.{8}/g)
                    .map(byte =>
                        String.fromCharCode(
                            parseInt(byte, 2)
                        )
                    ).join("");

            }

            case "MORSE": {

                return input.split(/\s+/)
                    .map(symbol => {

                        if (
                            !Object.prototype.hasOwnProperty.call(
                                morse, symbol
                            )
                        ) {

                            throw new Error(
                                "Invalid Morse symbol."
                            );

                        }

                        return morse[symbol];

                    }).join("");

            }

            case "BASE64":

                return atob(
                    input.replace(/\s+/g, "")
                );

            default:

                throw new Error(
                    "Unknown encoding format."
                );

        }

    }

    function saveProgress() {

        try {

            localStorage.setItem(
                "dzDecodedMessages",
                JSON.stringify(solved)
            );

        } catch (error) {}

    }

    function renderDirectory() {

        const content =
            document.getElementById("emContent");

        if (!content) return;

        content.innerHTML = `

            <div class="em-stats">

                <div>

                    <strong>${messages.length}</strong>

                    <span>TRANSMISSIONS</span>

                </div>

                <div>

                    <strong>${solved.length}</strong>

                    <span>DECODED</span>

                </div>

                <div>

                    <strong>04</strong>

                    <span>ENCODING TYPES</span>

                </div>

            </div>

            <div class="em-progress">

                <div style="width:${
                    solved.length / messages.length * 100
                }%"></div>

            </div>

            <h2 class="em-section-title">

                INTERCEPTED TRANSMISSIONS

            </h2>

            <div class="em-grid">

                ${messages.map(message => {

                    const locked =
                        unlockedLevel < (message.level || 1);

                    return `

                        <button class="em-message-card
                            ${solved.includes(message.id)
                                ? "em-solved" : ""}"

                            data-em-id="${message.id}">

                            <small>

                                TRANSMISSION_00${message.id}

                            </small>

                            <span class="em-message-icon">

                                ${locked ? "▣" : "▤"}

                            </span>

                            <h3>${message.title}</h3>

                            <p>${message.description}</p>

                            <span class="em-type">

                                ${message.type}

                            </span>

                            <span class="em-message-status">

                                ${locked

                                    ? "REQUIRES LEVEL " +
                                        message.level

                                    : solved.includes(message.id)

                                        ? "✓ DECODED"

                                        : "ENCRYPTED"}

                            </span>

                        </button>

                    `;

                }).join("")}

            </div>

        `;

        content.querySelectorAll("[data-em-id]")
            .forEach(button => {

                button.onclick = () =>
                    openMessage(
                        Number(button.dataset.emId)
                    );

            });

    }

    function openMessage(id) {

        const message =
            messages.find(item => item.id === id);

        const content =
            document.getElementById("emContent");

        if (!message || !content) return;

        if (unlockedLevel < (message.level || 1)) {

            content.innerHTML = `

                <div class="em-denied">

                    <h1>ACCESS DENIED</h1>

                    <p>

                        Required clearance:
                        Level ${message.level}

                    </p>

                    <button id="emLevels">

                        NETWORK CLEARANCE

                    </button>

                    <button id="emReturn">

                        RETURN TO MESSAGES

                    </button>

                </div>

            `;

            document.getElementById("emLevels")
                .onclick = () => navigate("levels");

            document.getElementById("emReturn")
                .onclick = renderDirectory;

            return;

        }

        selected = message;

        content.innerHTML = `

            <button id="emReturn">

                ← RETURN TO MESSAGES

            </button>

            <div class="em-reader">

                <div class="em-reader-header">

                    <small>

                        TRANSMISSION_00${message.id}

                    </small>

                    <h2>${message.title}</h2>

                    <p>SOURCE: ${message.sender}</p>

                    <p>DATE: ${message.date}</p>

                    <p>ENCODING: ${message.type}</p>

                </div>

                <div class="em-code">

                    <small>RECOVERED SIGNAL</small>

                    <pre>${message.code}</pre>

                </div>

                <div class="em-actions">

                    <button id="emHint">

                        REVEAL HINT

                    </button>

                    <button id="emAutoDecode">

                        AUTO DECODE

                    </button>

                </div>

                <div id="emHintResult"></div>

                <div class="em-manual">

                    <label>

                        ENTER DECODED MESSAGE

                    </label>

                    <input id="emAnswer"

                        placeholder="Decoded answer..."

                        autocomplete="off"

                        spellcheck="false">

                    <button id="emVerify">

                        VERIFY MESSAGE

                    </button>

                </div>

                <div id="emResult" role="status"></div>

            </div>

        `;

        document.getElementById("emReturn")
            .onclick = renderDirectory;

        document.getElementById("emHint")
            .onclick = () => {

                document.getElementById("emHintResult")
                    .textContent = message.hint;

            };

        document.getElementById("emAutoDecode")
            .onclick = () => {

                const result = decode(
                    message.type,
                    message.code
                );

                document.getElementById("emAnswer")
                    .value = result;

                verifyMessage();

            };

        document.getElementById("emVerify")
            .onclick = verifyMessage;

        document.getElementById("emAnswer")
            .onkeydown = event => {

                if (event.key === "Enter") {

                    verifyMessage();

                }

            };

    }

    function verifyMessage() {

        if (!selected) return;

        const input =
            document.getElementById("emAnswer");

        const output =
            document.getElementById("emResult");

        const answer = decode(
            selected.type,
            selected.code
        );

        if (
            input.value.trim().toUpperCase() !==
            answer.toUpperCase()
        ) {

            output.className = "em-error";

            output.textContent =
                "DECODING FAILED — CHECK YOUR ANSWER";

            return;

        }

        const firstTime =
            !solved.includes(selected.id);

        if (firstTime) {

            solved.push(selected.id);

            saveProgress();

        }

        output.className = "em-success";

        output.innerHTML = `

            <small>✓ DECODING SUCCESSFUL</small>

            <h2>${escape(answer)}</h2>

            <p>Transmission recovered successfully.</p>

            <button id="emRelated">

                EXPLORE RELATED DESTINATION

            </button>

        `;

        document.getElementById("emRelated")
            .onclick = () => navigate(selected.link);

        if (
            firstTime &&
            typeof showDzNotification === "function"
        ) {

            showDzNotification(
                "TRANSMISSION DECODED: " + selected.title
            );

        }

    }

    // ======================================
    // FREE DECODER TOOL
    // ======================================

    function renderDecoder() {

        const content =
            document.getElementById("emContent");

        if (!content) return;

        content.innerHTML = `

            <h2 class="em-section-title">

                UNIVERSAL SIGNAL DECODER

            </h2>

            <div class="em-decoder">

                <p>

                    Decode your own educational text samples.

                </p>

                <label>ENCODING FORMAT</label>

                <select id="emDecoderType">

                    <option value="HEX">

                        HEXADECIMAL

                    </option>

                    <option value="BINARY">

                        BINARY

                    </option>

                    <option value="MORSE">

                        MORSE CODE

                    </option>

                    <option value="BASE64">

                        BASE64

                    </option>

                </select>

                <label>ENCODED INPUT</label>

                <textarea id="emDecoderInput"

                    maxlength="5000"

                    placeholder="Enter encoded text..."></textarea>

                <div class="em-actions">

                    <button id="emDecodeBtn">

                        DECODE MESSAGE

                    </button>

                    <button id="emClearBtn">

                        CLEAR

                    </button>

                </div>

                <div class="em-code">

                    <small>DECODED OUTPUT</small>

                    <pre id="emDecoderOutput">Awaiting input...</pre>

                </div>

                <p class="em-educational">

                    These are encoding formats,
                    not secure encryption methods.
                    All processing happens locally.

                </p>

            </div>

        `;

        document.getElementById("emDecodeBtn")
            .onclick = () => {

                const output =
                    document.getElementById("emDecoderOutput");

                try {

                    output.textContent = decode(

                        document.getElementById(
                            "emDecoderType"
                        ).value,

                        document.getElementById(
                            "emDecoderInput"
                        ).value

                    );

                } catch (error) {

                    output.textContent =
                        "DECODING ERROR: " + error.message;

                }

            };

        document.getElementById("emClearBtn")
            .onclick = () => {

                document.getElementById("emDecoderInput")
                    .value = "";

                document.getElementById("emDecoderOutput")
                    .textContent = "Awaiting input...";

            };

    }

    // ======================================
    // MAIN PAGE
    // ======================================
window.dz77API = {
    messages,
    renderDirectory,
    renderDecoder,
    openMessage,
    isSolved: id => solved.includes(id)
};
    renderEncrypted = function () {

        screen.innerHTML = `

            <div class="em-page">

                <header class="em-header">

                    <div>

                        <small>

                            DEEPZERO SIGNAL INTELLIGENCE

                        </small>

                        <h1>ENCRYPTED MESSAGES</h1>

                        <p>EVERY SIGNAL HAS A MEANING.</p>

                    </div>

                    <span class="em-online">

                        ● DECODER ONLINE

                    </span>

                </header>

                <nav class="em-nav">

                    <button id="emDirectory">

                        TRANSMISSIONS

                    </button>

                    <button id="emFreeDecoder">

                        FREE DECODER

                    </button>

                    <button id="emArchives">

                        SECRET ARCHIVES

                    </button>

                    <button id="emExit">

                        DISCONNECT

                    </button>

                </nav>

                <div class="em-notice">

                    FICTIONAL SIGNAL DECODING SYSTEM

                    <p>

                        All transmissions belong to the
                        DEEPZERO fictional universe.

                    </p>

                </div>

                <div id="emContent"></div>

                <footer class="em-footer">

                    ENCRYPTED MESSAGES // V5.7

                    <br>

                    EDUCATIONAL FICTIONAL SIMULATION

                </footer>

            </div>

        `;

        document.getElementById("emDirectory")
            .onclick = renderDirectory;

        document.getElementById("emFreeDecoder")
            .onclick = renderDecoder;

        document.getElementById("emArchives")
            .onclick = () => navigate("archives");

        document.getElementById("emExit")
            .onclick = () => navigate("home");

        renderDirectory();

    };

    console.log(
        "DEEPZERO V5.7 - ENCRYPTED MESSAGES LOADED"
    );

})();

// ==========================================
// END ENCRYPTED MESSAGES V5.7
// ==========================================

// ==========================================
// GHOST NETWORK V5.8
// ==========================================

;(function () {

    const nodes = [
        {
            id: "GHOST_CORE",
            name: "Ghost Core",
            status: "ONLINE",
            level: 1,
            signal: 94,
            icon: "◈",
            date: "1998-11-06",
            description:
                "The central fictional server of the abandoned network.",
            file: "CORE_LOG.txt",
            data: `GHOST NETWORK — CORE LOG

SYSTEM STATUS: ACTIVE

The original network contained
five separate layers.

The first transmission was
recorded in November 1998.

The network identity is DEEPZERO.

END OF RECOVERED LOG.`,
            link: "wiki"
        },
        {
            id: "NODE_017",
            name: "Observer Node",
            status: "ONLINE",
            level: 1,
            signal: 87,
            icon: "◎",
            date: "2026-11-28",
            description:
                "A fictional investigation node maintained by Observer_17.",
            file: "OBSERVER_REPORT.txt",
            data: `OBSERVER REPORT 017

Several documents have been
recovered from Sector 404.

The missing account was NULL.

Check the classified archives
for additional information.`,
            link: "archives"
        },
        {
            id: "NODE_009",
            name: "Ghost Relay",
            status: "ONLINE",
            level: 1,
            signal: 76,
            icon: "⌁",
            date: "2003-04-17",
            description:
                "An unidentified relay transmitting fictional messages.",
            file: "GHOST_MESSAGE.txt",
            data: `RECOVERED TRANSMISSION

FROM: GHOST_09

The signal is unstable.

Someone called UNKNOWN_000
is waiting inside DEAD CHAT.

Mention PROJECT ZERO.

Do not forget the message.`,
            link: "deadchat"
        },
        {
            id: "NODE_404",
            name: "Missing Server",
            status: "OFFLINE",
            level: 1,
            signal: 0,
            icon: "×",
            date: "2006-09-12",
            description:
                "An inactive fictional server with recoverable cached data.",
            file: "SECTOR_404.log",
            data: `SECTOR 404 — CACHED RECORD

ACCOUNT: NULL

IDENTIFICATION: 404

STATUS: INACTIVE

The server is unavailable.

A copy of the original recording
remains inside LOST MEDIA.`,
            link: "lostmedia"
        },
        {
            id: "NODE_666",
            name: "Unknown Broadcast",
            status: "UNSTABLE",
            level: 1,
            signal: 42,
            icon: "◉",
            date: "2026-11-30",
            description:
                "A fictional relay connected to the simulated Room 666 feed.",
            file: "CAM_666.log",
            data: `BROADCAST REPORT 666

CAMERA: CAM_666

LOCATION: UNKNOWN

SIGNAL: UNSTABLE

The fictional room appears empty.

Additional information may
be available in ZERO CAM.

END OF SIMULATED REPORT.`,
            link: "redroom"
        },
        {
            id: "NODE_000",
            name: "Project Zero Server",
            status: "RESTRICTED",
            level: 3,
            signal: 68,
            icon: "▣",
            date: "2010-01-01",
            description:
                "A restricted fictional server connected to Project Zero.",
            file: "PROJECT_ZERO.enc",
            data: `PROJECT ZERO — SERVER RECORD

CLEARANCE: LEVEL 03

The next destination is ABYSS.

REFERENCE NUMBER: 000

The recovered hexadecimal message:

41 42 59 53 53 30 30 30

Use the signal decoder
to recover the complete code.`,
            link: "encrypted"
        }
    ];

    let recovered = [];
    let activeNode = null;
    let recoveryTimer = null;
    let activityTimer = null;

    try {

        const saved = JSON.parse(
            localStorage.getItem(
                "dzGhostRecovered"
            ) || "[]"
        );

        if (Array.isArray(saved)) {

            recovered = [...new Set(
                saved.filter(id =>
                    nodes.some(node => node.id === id)
                )
            )];

        }

    } catch (error) {}

    function saveProgress() {

        try {

            localStorage.setItem(
                "dzGhostRecovered",
                JSON.stringify(recovered)
            );

        } catch (error) {}

    }

    function stopGhostTimers() {

        clearInterval(recoveryTimer);
        clearInterval(activityTimer);

        recoveryTimer = null;
        activityTimer = null;

    }

    function writeLog(message, type = "info") {

        const log = document.getElementById("gnLog");

        if (!log) return;

        const line = document.createElement("div");

        line.className = "gn-log-" + type;

        const time = new Date().toLocaleTimeString();

        line.textContent =
            "[" + time + "] " + message;

        log.appendChild(line);

        while (log.children.length > 35) {

            log.firstElementChild.remove();

        }

        log.scrollTop = log.scrollHeight;

    }

    // ======================================
    // NETWORK MAP
    // ======================================

    function renderMap() {

        return `

            <div class="gn-map">

                <svg viewBox="0 0 800 380"
                    preserveAspectRatio="none">

                    <g stroke="#415873"
                        stroke-width="2"
                        stroke-dasharray="7 8"
                        fill="none">

                        <path d="M400 180 L144 68"/>
                        <path d="M400 180 L656 68"/>
                        <path d="M400 180 L96 266"/>
                        <path d="M400 180 L704 266"/>
                        <path d="M400 180 L400 330"/>

                    </g>

                </svg>

                ${nodes.map((node, index) => {

                    const positions = [
                        [50, 47],
                        [18, 18],
                        [82, 18],
                        [12, 70],
                        [88, 70],
                        [50, 87]
                    ];

                    const locked =
                        unlockedLevel < node.level;

                    const state = locked

                        ? "restricted"

                        : node.status.toLowerCase();

                    return `

                        <button

                            class="gn-map-node
                                gn-node-${state}"

                            data-gn-node="${node.id}"

                            style="
                                left:${positions[index][0]}%;
                                top:${positions[index][1]}%;
                            ">

                            <span>${node.icon}</span>

                            <small>${node.id}</small>

                        </button>

                    `;

                }).join("")}

            </div>

        `;

    }

    // ======================================
    // MAIN GHOST NETWORK PAGE
    // ======================================

    renderGhost = function () {

        stopGhostTimers();

        screen.innerHTML = `

            <div class="gn-page">

                <header class="gn-header">

                    <div>

                        <small>
                            DEEPZERO // ABANDONED INFRASTRUCTURE
                        </small>

                        <h1>GHOST NETWORK</h1>

                        <p>
                            CONNECTIONS THAT SHOULD NOT EXIST.
                        </p>

                    </div>

                    <span class="gn-unstable">

                        ● UNSTABLE SIGNAL

                    </span>

                </header>

                <nav class="gn-nav">

                    <button id="gnOverview">

                        NETWORK OVERVIEW

                    </button>

                    <button id="gnRecovered">

                        RECOVERED FILES

                    </button>

                    <button id="gnArchives">

                        SECRET ARCHIVES

                    </button>

                    <button id="gnExit">

                        DISCONNECT

                    </button>

                </nav>

                <div class="gn-notice">

                    FICTIONAL NETWORK SIMULATION

                    <p>

                        All servers, connections and
                        transmissions are simulated locally.
                        No real network scanning occurs.

                    </p>

                </div>

                <div id="gnContent"></div>

                <section class="gn-log-section">

                    <div class="gn-log-header">

                        <strong>

                            NETWORK ACTIVITY LOG

                        </strong>

                        <button id="gnClearLog">

                            CLEAR LOG

                        </button>

                    </div>

                    <div id="gnLog"></div>

                </section>

                <footer class="gn-footer">

                    GHOST NETWORK // V5.8

                    <br>

                    NO REAL EXTERNAL NETWORK CONNECTION

                </footer>

            </div>

        `;

        document.getElementById("gnOverview")
            .onclick = renderOverview;

        document.getElementById("gnRecovered")
            .onclick = renderRecovered;

        document.getElementById("gnArchives")
            .onclick = () => navigate("archives");

        document.getElementById("gnExit")
            .onclick = () => navigate("home");

        document.getElementById("gnClearLog")
            .onclick = () => {

                document.getElementById("gnLog")
                    .innerHTML = "";

            };

        renderOverview();

        writeLog(
            "Virtual connection established.",
            "success"
        );

        writeLog(
            "Ghost Core responding.",
            "success"
        );

        writeLog(
            "NODE_404 unavailable.",
            "error"
        );

        writeLog(
            "Unknown fictional signal detected.",
            "warning"
        );

        const page = document.querySelector(".gn-page");

        const activity = [
            ["Ghost Core heartbeat received.", "success"],
            ["Virtual relay synchronized.", "success"],
            ["NODE_666 signal unstable.", "warning"],
            ["Cached fictional data available.", "info"],
            ["NODE_404 connection unavailable.", "error"],
            ["Simulated network check complete.", "info"]
        ];

        activityTimer = setInterval(() => {

            if (
                currentPage !== "ghost" ||
                !page.isConnected
            ) {

                stopGhostTimers();

                return;

            }

            const event = activity[
                Math.floor(Math.random() * activity.length)
            ];

            writeLog(event[0], event[1]);

        }, 6000);

    };

    // ======================================
    // NETWORK OVERVIEW
    // ======================================
window.dz78Ghost = {
    render: renderGhost,
    nodes,
    openNode
};
    function renderOverview() {

        clearInterval(recoveryTimer);

        activeNode = null;

        const content =
            document.getElementById("gnContent");

        if (!content) return;

        content.innerHTML = `

            <div class="gn-stats">

                <div>
                    <strong>06</strong>
                    <span>NETWORK NODES</span>
                </div>

                <div>
                    <strong>03</strong>
                    <span>ONLINE</span>
                </div>

                <div>
                    <strong>01</strong>
                    <span>OFFLINE</span>
                </div>

                <div>
                    <strong>${recovered.length}/6</strong>
                    <span>RECOVERED FILES</span>
                </div>

            </div>

            <h2 class="gn-section-title">

                VIRTUAL NETWORK TOPOLOGY

            </h2>

            ${renderMap()}

            <div class="gn-legend">

                <span class="gn-green">● ONLINE</span>

                <span class="gn-orange">● UNSTABLE</span>

                <span class="gn-red">● OFFLINE</span>

                <span>● RESTRICTED</span>

            </div>

            <h2 class="gn-section-title">

                DISCOVERED SERVERS

            </h2>

            <div class="gn-server-grid">

                ${nodes.map(node => {

                    const locked =
                        unlockedLevel < node.level;

                    return `

                        <button class="gn-server"

                            data-gn-node="${node.id}">

                            <span class="gn-server-icon">

                                ${node.icon}

                            </span>

                            <small>${node.id}</small>

                            <h3>${node.name}</h3>

                            <p>${node.description}</p>

                            <span class="gn-server-status">

                                ${locked

                                    ? "REQUIRES LEVEL " +
                                        node.level

                                    : node.status}

                            </span>

                            <span>

                                ${recovered.includes(node.id)

                                    ? "✓ DATA RECOVERED"

                                    : "INSPECT NODE"}

                            </span>

                        </button>

                    `;

                }).join("")}

            </div>

        `;

        content.querySelectorAll("[data-gn-node]")
            .forEach(button => {

                button.onclick = () => {

                    openNode(button.dataset.gnNode);

                };

            });

    }

    // ======================================
    // NODE DETAILS
    // ======================================

    function openNode(id) {

        clearInterval(recoveryTimer);

        const node = nodes.find(
            item => item.id === id
        );

        const content =
            document.getElementById("gnContent");

        if (!node || !content) return;

        activeNode = node;

        if (unlockedLevel < node.level) {

            content.innerHTML = `

                <div class="gn-denied">

                    <h1>ACCESS DENIED</h1>

                    <h2>${node.name}</h2>

                    <p>

                        Required clearance:
                        Level ${node.level}

                    </p>

                    <button id="gnClearance">

                        NETWORK CLEARANCE

                    </button>

                    <button id="gnBack">

                        RETURN TO NETWORK

                    </button>

                </div>

            `;

            document.getElementById("gnClearance")
                .onclick = () => navigate("levels");

            document.getElementById("gnBack")
                .onclick = renderOverview;

            writeLog(
                "Access denied: " + node.id,
                "error"
            );

            return;

        }

        content.innerHTML = `

            <button id="gnBack">

                ← RETURN TO NETWORK

            </button>

            <div class="gn-node-detail">

                <div class="gn-detail-icon">

                    ${node.icon}

                </div>

                <small>${node.id}</small>

                <h2>${node.name}</h2>

                <p>${node.description}</p>

                <div class="gn-metadata">

                    <p>STATUS: ${node.status}</p>

                    <p>LAST RECORD: ${node.date}</p>

                    <p>VIRTUAL SIGNAL: ${node.signal}%</p>

                    <p>CACHED FILE: ${node.file}</p>

                </div>

                <div class="gn-signal">

                    <div style="width:${node.signal}%">

                    </div>

                </div>

                <div class="gn-actions">

                    <button id="gnConnect">

                        TEST VIRTUAL CONNECTION

                    </button>

                    <button id="gnRecover">

                        ${recovered.includes(node.id)

                            ? "OPEN RECOVERED FILE"

                            : "RECOVER CACHED DATA"}

                    </button>

                </div>

                <div id="gnRecoveryResult"></div>

            </div>

        `;

        document.getElementById("gnBack")
            .onclick = renderOverview;

        document.getElementById("gnConnect")
            .onclick = () => {

                if (node.status === "OFFLINE") {

                    writeLog(
                        node.id +
                        " offline. Cached data available.",
                        "error"
                    );

                } else {

                    writeLog(
                        node.id +
                        " simulated connection verified.",
                        "success"
                    );

                }

            };

        document.getElementById("gnRecover")
            .onclick = () => recoverNode(node);

        writeLog(
            "Inspecting fictional node: " + node.id
        );

    }

    // ======================================
    // DATA RECOVERY
    // ======================================

    function recoverNode(node) {

        if (unlockedLevel < node.level) return;

        if (recovered.includes(node.id)) {

            showRecoveredFile(node);

            return;

        }

        clearInterval(recoveryTimer);

        const result = document.getElementById(
            "gnRecoveryResult"
        );

        const button = document.getElementById(
            "gnRecover"
        );

        if (!result || !button) return;

        button.disabled = true;

        result.innerHTML = `

            <div class="gn-recovery">

                <p>RECOVERING FICTIONAL CACHED DATA...</p>

                <div class="gn-recovery-track">

                    <div id="gnRecoveryBar"></div>

                </div>

                <strong id="gnRecoveryPercent">

                    0%

                </strong>

            </div>

        `;

        let progress = 0;

        writeLog(
            "Recovering cached record: " + node.file
        );

        recoveryTimer = setInterval(() => {

            if (
                currentPage !== "ghost" ||
                !result.isConnected ||
                activeNode !== node
            ) {

                clearInterval(recoveryTimer);

                return;

            }

            progress = Math.min(
                100,
                progress + 5 + Math.floor(Math.random() * 12)
            );

            document.getElementById("gnRecoveryBar")
                .style.width = progress + "%";

            document.getElementById("gnRecoveryPercent")
                .textContent = progress + "%";

            if (progress >= 100) {

                clearInterval(recoveryTimer);

                if (!recovered.includes(node.id)) {

                    recovered.push(node.id);

                    saveProgress();

                }

                button.disabled = false;

                button.textContent = "OPEN RECOVERED FILE";

                writeLog(
                    "Recovery complete: " + node.file,
                    "success"
                );

                showRecoveredFile(node);

                if (
                    typeof showDzNotification === "function"
                ) {

                    showDzNotification(
                        "GHOST NETWORK: FILE RECOVERED"
                    );

                }

            }

        }, 220);

    }

    // ======================================
    // RECOVERED DOCUMENT
    // ======================================

    function showRecoveredFile(node) {

        const result = document.getElementById(
            "gnRecoveryResult"
        );

        if (!result) return;

        result.innerHTML = `

            <div class="gn-file">

                <small>✓ RECOVERED DOCUMENT</small>

                <h3>${node.file}</h3>

                <pre id="gnFileText"></pre>

                <button id="gnRelated">

                    EXPLORE RELATED DESTINATION

                </button>

            </div>

        `;

        document.getElementById("gnFileText")
            .textContent = node.data;

        document.getElementById("gnRelated")
            .onclick = () => navigate(node.link);

    }

    // ======================================
    // RECOVERED FILE DIRECTORY
    // ======================================

    function renderRecovered() {

        clearInterval(recoveryTimer);

        activeNode = null;

        const content =
            document.getElementById("gnContent");

        if (!content) return;

        const files = nodes.filter(
            node => recovered.includes(node.id)
        );

        content.innerHTML = `

            <h2 class="gn-section-title">

                RECOVERED FILE DIRECTORY

            </h2>

            <p class="gn-file-counter">

                ${files.length}/${nodes.length}
                DOCUMENTS RECOVERED

            </p>

            <div class="gn-server-grid">

                ${files.map(node => `

                    <button class="gn-server"

                        data-gn-file="${node.id}">

                        <span class="gn-server-icon">

                            ▤

                        </span>

                        <h3>${node.file}</h3>

                        <p>SOURCE: ${node.id}</p>

                        <span class="gn-green">

                            ✓ RECOVERED

                        </span>

                    </button>

                `).join("") || `

                    <p class="gn-empty">

                        No recovered files yet.

                        Inspect a virtual server
                        to recover its cached data.

                    </p>

                `}

            </div>

            <button id="gnReturnOverview">

                RETURN TO NETWORK

            </button>

        `;

        content.querySelectorAll("[data-gn-file]")
            .forEach(button => {

                button.onclick = () => {

                    const node = nodes.find(
                        item =>
                            item.id === button.dataset.gnFile
                    );

                    if (!node) return;

                    openNode(node.id);

                    if (unlockedLevel >= node.level) {

                        showRecoveredFile(node);

                    }

                };

            });

        document.getElementById("gnReturnOverview")
            .onclick = renderOverview;

    }

    console.log(
        "DEEPZERO V5.8 - GHOST NETWORK LOADED"
    );

})();

// ==========================================
// END GHOST NETWORK V5.8
// ==========================================

// ==================================================
// DEEPZERO V6.0 — FINAL REALISM UPDATE
// BLACK MAIL + DEAD CHAT + ZERO CAM
// ==================================================

;(function () {

    // ==============================================
    // SHARED UTILITIES
    // ==============================================

    const get = id => document.getElementById(id);

    function load(key, fallback) {
        try {
            return JSON.parse(
                localStorage.getItem(key)
            ) ?? fallback;
        } catch (error) {
            return fallback;
        }
    }

    function save(key, value) {
        try {
            localStorage.setItem(
                key, JSON.stringify(value)
            );
        } catch (error) {}
    }

    function escape(value) {
        const div = document.createElement("div");
        div.textContent = String(value ?? "");
        return div.innerHTML;
    }

    function notify(message) {
        if (typeof showDzNotification === "function") {
            showDzNotification(message);
        }
    }

    // ==============================================
    // V5.9 — BLACK MAIL
    // ==============================================

    const mails = [
        {
            id: 1,
            sender: "UNKNOWN",
            subject: "Welcome to the network",
            date: "2026-12-01",
            body: `You have entered DEEPZERO.

Do not trust every signal you receive.

Start with the Hidden Wiki.

The directory contains the first clues.

— UNKNOWN`,
            link: "wiki",
            attachment: "NETWORK_DIRECTORY.txt"
        },
        {
            id: 2,
            sender: "GHOST_09",
            subject: "Room 666 signal recovered",
            date: "2026-12-02",
            body: `A fictional broadcast has been recovered.

CAMERA: CAM_666
SIGNAL: UNSTABLE
LOCATION: UNKNOWN

The room is empty.

Something connects it to the archives.

Investigate the simulated transmission.`,
            link: "redroom",
            attachment: "CAM_666_REPORT.txt"
        },
        {
            id: 3,
            sender: "NULL",
            subject: "Restricted information",
            date: "2006-09-12",
            body: `Find UNKNOWN_000 in DEAD CHAT.

Send the following words:

PROJECT ZERO

He knows how to access the second layer.

Remember my identity.

NULL — 404`,
            link: "deadchat",
            attachment: "CONTACT_INSTRUCTIONS.txt"
        },
        {
            id: 4,
            sender: "SYSTEM",
            subject: "Network clearance",
            date: "2026-12-02",
            body: `DEEPZERO SECURITY NOTICE

The network consists of five fictional layers.

Each layer requires an access code.

Explore the available services and solve the puzzles.

Your current clearance is displayed in the network directory.`,
            link: "levels",
            attachment: "CLEARANCE_GUIDE.txt"
        },
        {
            id: 5,
            sender: "Observer_17",
            subject: "The missing account",
            date: "2006-09-13",
            level: 2,
            body: `I recovered an old recording.

The missing account was NULL.

Identification number: 404.

Combine the two pieces of information.

The next network layer is waiting.`,
            link: "lostmedia",
            attachment: "SECTOR_404.log"
        },
        {
            id: 6,
            sender: "UNKNOWN_000",
            subject: "Beyond the restricted zone",
            date: "2010-02-14",
            level: 3,
            body: `The fourth layer is called ABYSS.

Its reference number is 000.

The original message can be recovered using the signal decoder.

You are approaching the end.`,
            link: "encrypted",
            attachment: "ABYSS_TRANSMISSION.enc"
        },
        {
            id: 7,
            sender: "GHOST_09",
            subject: "The final destination",
            date: "2010-06-06",
            level: 4,
            body: `Only one destination remains.

ZERO

POINT

Combine the two words.

Everything leads back to the original experiment.`,
            link: "levels",
            attachment: "FINAL_DESTINATION.txt"
        },
        {
            id: 8,
            sender: "SYSTEM",
            subject: "Project Zero — Final message",
            date: "2010-12-31",
            level: 5,
            body: `NETWORK DISCOVERY COMPLETE

All five fictional layers have been unlocked.

The original experiment remains unexplained.

Thank you for exploring DEEPZERO.

END OF TRANSMISSION.`,
            link: "level5",
            attachment: "FINAL_REPORT.txt"
        }
    ];

    let readMail = load("dzV6ReadMail", []);
    let starredMail = load("dzV6StarredMail", []);
    let sentMail = load("dzV6SentMail", []);

    if (!Array.isArray(readMail)) readMail = [];
    if (!Array.isArray(starredMail)) starredMail = [];
    if (!Array.isArray(sentMail)) sentMail = [];

    let mailFolder = "INBOX";

    function availableMails() {
        return mails.filter(mail =>
            unlockedLevel >= (mail.level || 1)
        );
    }

    function mailUnread() {
        return availableMails().filter(mail =>
            !readMail.includes(mail.id)
        ).length;
    }

    renderBlackMail = function () {

        mailFolder = "INBOX";

        screen.innerHTML = `
            <div class="bm6-page">

                <header class="bm6-header">

                    <div>
                        <small>DEEPZERO MESSAGING SERVICE</small>
                        <h1>BLACK MAIL</h1>
                        <p>MESSAGES FROM THE UNKNOWN.</p>
                    </div>

                    <span>● VIRTUAL MAIL ONLINE</span>

                </header>

                <div class="dz6-notice">
                    Fictional mail service. Messages remain
                    inside this local simulation.
                </div>

                <div class="bm6-layout">

                    <aside class="bm6-sidebar">

                        <button id="bm6Compose">
                            + COMPOSE
                        </button>

                        <button id="bm6Inbox">
                            INBOX
                            (<span id="bm6Unread">
                                ${mailUnread()}
                            </span>)
                        </button>

                        <button id="bm6Starred">
                            STARRED
                        </button>

                        <button id="bm6Sent">
                            SENT MAIL
                        </button>

                        <button id="bm6Exit">
                            DISCONNECT
                        </button>

                        <div class="bm6-account">
                            <small>ACCOUNT</small>
                            <p>Anonymous_You</p>
                            <small>LEVEL ${unlockedLevel}</small>
                        </div>

                    </aside>

                    <main id="bm6Content"></main>

                </div>

                <footer class="dz6-footer">
                    BLACK MAIL // V5.9
                    — FICTIONAL COMMUNICATIONS
                </footer>

            </div>
        `;

        get("bm6Compose").onclick = composeMail;

        get("bm6Inbox").onclick = () => {
            mailFolder = "INBOX";
            showMailbox();
        };

        get("bm6Starred").onclick = () => {
            mailFolder = "STARRED";
            showMailbox();
        };

        get("bm6Sent").onclick = showSentMail;

        get("bm6Exit").onclick =
            () => navigate("home");

        showMailbox();
    };

    function showMailbox() {

        const content = get("bm6Content");

        if (!content) return;

        content.innerHTML = `
            <h2>${mailFolder}</h2>

            <input id="bm6Search"
                placeholder="Search messages..."
                autocomplete="off">

            <div id="bm6Messages"></div>

            <p class="dz6-muted">
                Additional messages become available
                as you unlock network levels.
            </p>
        `;

        get("bm6Search").oninput = renderMailList;

        renderMailList();
    }

    function renderMailList() {

        const query =
            get("bm6Search").value.toLowerCase();

        const list = availableMails().filter(mail =>

            (
                mailFolder !== "STARRED" ||
                starredMail.includes(mail.id)
            ) &&

            (
                mail.sender + " " + mail.subject
            ).toLowerCase().includes(query)

        ).reverse();

        get("bm6Messages").innerHTML = list.map(mail => `
            <button class="bm6-mail
                ${readMail.includes(mail.id)
                    ? "" : "bm6-unread"}"

                data-bm6-id="${mail.id}">

                <span class="bm6-mail-icon">
                    ${starredMail.includes(mail.id)
                        ? "★" : "✉"}
                </span>

                <div>

                    <strong>${mail.sender}</strong>

                    <h3>${mail.subject}</h3>

                    <small>${mail.date}</small>

                </div>

                <span>
                    ${readMail.includes(mail.id)
                        ? "READ" : "NEW"}
                </span>

            </button>
        `).join("") || `
            <p class="dz6-muted">No messages found.</p>
        `;

        document.querySelectorAll("[data-bm6-id]")
            .forEach(button => {

                button.onclick = () =>
                    openMail(Number(button.dataset.bm6Id));

            });
    }

    function openMail(id) {

        const mail = availableMails().find(
            item => item.id === id
        );

        if (!mail) return;

        if (!readMail.includes(id)) {

            readMail.push(id);

            save("dzV6ReadMail", readMail);
        }

        get("bm6Unread").textContent = mailUnread();

        get("bm6Content").innerHTML = `
            <div class="dz6-actions">

                <button id="bm6Back">← RETURN</button>

                <button id="bm6Star">
                    ${starredMail.includes(id)
                        ? "★ STARRED" : "☆ STAR MESSAGE"}
                </button>

            </div>

            <article class="bm6-reader">

                <small>INTERNAL TRANSMISSION</small>

                <h2>${mail.subject}</h2>

                <div class="bm6-meta">

                    FROM: ${mail.sender}<br>
                    TO: Anonymous_You<br>
                    DATE: ${mail.date}

                </div>

                <pre>${escape(mail.body)}</pre>

                <div class="bm6-attachment">

                    <small>ATTACHMENT — FICTIONAL FILE</small>

                    <p>▤ ${mail.attachment}</p>

                    <button id="bm6Attachment">
                        INSPECT ATTACHMENT
                    </button>

                </div>

                <div id="bm6AttachmentResult"></div>

                <div class="dz6-actions">

                    <button id="bm6Related">
                        OPEN RELATED DESTINATION
                    </button>

                    <button id="bm6Reply">
                        REPLY
                    </button>

                </div>

            </article>
        `;

        get("bm6Back").onclick = showMailbox;

        get("bm6Star").onclick = () => {

            if (starredMail.includes(id)) {
                starredMail = starredMail.filter(
                    item => item !== id
                );
            } else {
                starredMail.push(id);
            }

            save("dzV6StarredMail", starredMail);

            openMail(id);
        };

        get("bm6Attachment").onclick = () => {

            get("bm6AttachmentResult").innerHTML = `
                <div class="dz6-document">

                    <strong>${mail.attachment}</strong>

                    <pre>${escape(mail.body)}</pre>

                    <small>SIMULATED ATTACHMENT</small>

                </div>
            `;
        };

        get("bm6Related").onclick =
            () => navigate(mail.link);

        get("bm6Reply").onclick =
            () => composeMail(
                mail.sender,
                "RE: " + mail.subject
            );
    }

    function composeMail(recipient = "", subject = "") {

        get("bm6Content").innerHTML = `
            <h2>COMPOSE MESSAGE</h2>

            <div class="bm6-compose">

                <label>RECIPIENT</label>

                <select id="bm6Recipient">

                    ${[
                        "UNKNOWN",
                        "UNKNOWN_000",
                        "GHOST_09",
                        "Observer_17",
                        "NULL",
                        "SYSTEM"
                    ].map(user => `
                        <option value="${user}"
                            ${user === recipient
                                ? "selected" : ""}>
                            ${user}
                        </option>
                    `).join("")}

                </select>

                <label>SUBJECT</label>

                <input id="bm6Subject"
                    maxlength="100"
                    placeholder="Subject">

                <label>MESSAGE</label>

                <textarea id="bm6Body"
                    maxlength="2000"
                    placeholder="Write your message..."></textarea>

                <button id="bm6Send">
                    SEND SIMULATED MESSAGE
                </button>

                <p id="bm6SendStatus"></p>

                <p class="dz6-muted">
                    No real emails are sent.
                </p>

            </div>
        `;

        get("bm6Subject").value = subject;

        get("bm6Send").onclick = () => {

            const body = get("bm6Body").value.trim();

            if (!body) {

                get("bm6SendStatus").textContent =
                    "Enter a message.";

                return;
            }

            if (sentMail.length >= 100) {

                get("bm6SendStatus").textContent =
                    "Local mailbox limit reached.";

                return;
            }

            sentMail.push({

                recipient: get("bm6Recipient").value,

                subject: get("bm6Subject")
                    .value.trim() || "(No subject)",

                body: body,

                date: new Date().toLocaleString()

            });

            save("dzV6SentMail", sentMail);

            notify("BLACK MAIL: MESSAGE SAVED LOCALLY");

            showSentMail();
        };
    }

    function showSentMail() {

        get("bm6Content").innerHTML = `
            <h2>SENT MAIL</h2>

            ${[...sentMail].reverse().map(mail => `
                <article class="bm6-reader">

                    <small>
                        TO: ${escape(mail.recipient)}
                    </small>

                    <h3>${escape(mail.subject)}</h3>

                    <pre>${escape(mail.body)}</pre>

                    <small>${escape(mail.date)}</small>

                </article>
            `).join("") || `
                <p class="dz6-muted">
                    No sent messages.
                </p>
            `}
        `;
    }


    // ==============================================
    // V5.10 — DEAD CHAT
    // ==============================================

    const contacts = [
        {
            id: "UNKNOWN_000",
            avatar: "?",
            status: "ONLINE",
            color: "#bd6868",
            greeting: "You finally found me."
        },
        {
            id: "GHOST_09",
            avatar: "G",
            status: "ONLINE",
            color: "#8b9dc9",
            greeting: "The signal is unstable. What do you know?"
        },
        {
            id: "Observer_17",
            avatar: "O",
            status: "ONLINE",
            color: "#78acaa",
            greeting: "I am investigating Sector 404."
        },
        {
            id: "NULL",
            avatar: "N",
            status: "ARCHIVED BOT",
            color: "#888888",
            greeting: "[RECOVERED AUTOMATED MESSAGE]"
        },
        {
            id: "SYSTEM",
            avatar: "S",
            status: "AUTOMATED",
            color: "#c2aa72",
            greeting: "Virtual network assistance initialized."
        }
    ];

    let chatHistory = load("dzV6ChatHistory", {});

    if (
        !chatHistory ||
        typeof chatHistory !== "object" ||
        Array.isArray(chatHistory)
    ) {
        chatHistory = {};
    }

    let activeContact = contacts[0];

    let chatTimer = null;
    let chatBusy = false;

    function getConversation(contact) {

        if (!Array.isArray(chatHistory[contact.id])) {

            chatHistory[contact.id] = [
                {
                    type: "received",
                    text: contact.greeting,
                    time: ""
                }
            ];
        }

        return chatHistory[contact.id];
    }

    function stopChatReply() {

        clearTimeout(chatTimer);

        chatTimer = null;
        chatBusy = false;
    }

    renderDeadChat = function () {

        stopChatReply();

        screen.innerHTML = `
            <div class="dc6-page">

                <header class="dc6-header">

                    <div>

                        <small>ANONYMOUS MESSAGING NETWORK</small>

                        <h1>DEAD CHAT</h1>

                        <p>YOU ARE NOT ALONE.</p>

                    </div>

                    <span>● LOCAL SIMULATION</span>

                </header>

                <div class="dz6-notice">
                    All contacts are fictional scripted
                    characters, not real people.
                </div>

                <div class="dc6-layout">

                    <aside class="dc6-contacts">

                        <h3>CONTACTS</h3>

                        <div id="dc6ContactList"></div>

                        <button id="dc6Exit">
                            DISCONNECT
                        </button>

                    </aside>

                    <section class="dc6-conversation">

                        <div id="dc6ContactHeader"></div>

                        <div id="dc6Messages"></div>

                        <div id="dc6Typing"></div>

                        <div class="dc6-input">

                            <input id="dc6Input"
                                maxlength="500"
                                placeholder="Type a message..."
                                autocomplete="off">

                            <button id="dc6Send">
                                SEND
                            </button>

                        </div>

                        <div class="dc6-suggestions">

                            <button data-dc6-text="PROJECT ZERO">
                                PROJECT ZERO
                            </button>

                            <button data-dc6-text="Sector 404">
                                SECTOR 404
                            </button>

                            <button data-dc6-text="Who are you?">
                                WHO ARE YOU?
                            </button>

                            <button data-dc6-text="Help">
                                HELP
                            </button>

                        </div>

                    </section>

                </div>

                <footer class="dz6-footer">
                    DEAD CHAT // V5.10
                    — SCRIPTED FICTIONAL CHARACTERS
                </footer>

            </div>
        `;

        get("dc6Exit").onclick =
            () => navigate("home");

        get("dc6Send").onclick = sendChat;

        get("dc6Input").onkeydown = event => {
            if (event.key === "Enter") sendChat();
        };

        document.querySelectorAll("[data-dc6-text]")
            .forEach(button => {

                button.onclick = () => {

                    if (chatBusy) return;

                    get("dc6Input").value =
                        button.dataset.dc6Text;

                    sendChat();
                };

            });

        renderContacts();

        openContact(activeContact.id);
    };

    function renderContacts() {

        get("dc6ContactList").innerHTML =
            contacts.map(contact => `

                <button class="dc6-contact
                    ${contact.id === activeContact.id
                        ? "dc6-active" : ""}"

                    data-dc6-contact="${contact.id}">

                    <span class="dc6-avatar"
                        style="color:${contact.color}">

                        ${contact.avatar}

                    </span>

                    <div>

                        <strong>${contact.id}</strong>

                        <small>${contact.status}</small>

                    </div>

                </button>

            `).join("");

        document.querySelectorAll("[data-dc6-contact]")
            .forEach(button => {

                button.onclick = () =>
                    openContact(button.dataset.dc6Contact);

            });
    }

    function openContact(id) {

        stopChatReply();

        const contact = contacts.find(
            item => item.id === id
        );

        if (!contact) return;

        activeContact = contact;

        get("dc6ContactHeader").innerHTML = `
            <div class="dc6-current-contact">

                <span class="dc6-avatar"
                    style="color:${contact.color}">

                    ${contact.avatar}

                </span>

                <div>

                    <strong>${contact.id}</strong>

                    <small>${contact.status} — FICTIONAL</small>

                </div>

            </div>
        `;

        get("dc6Typing").textContent = "";
        get("dc6Send").disabled = false;
        get("dc6Input").value = "";

        renderContacts();

        renderConversation();
    }

    function renderConversation() {

        const messages = get("dc6Messages");

        if (!messages) return;

        messages.innerHTML = "";

        getConversation(activeContact).forEach(message => {

            const row = document.createElement("div");

            row.className = "dc6-message " +
                (message.type === "sent"
                    ? "dc6-sent" : "dc6-received");

            const text = document.createElement("p");

            text.textContent = message.text;

            const time = document.createElement("small");

            time.textContent = message.time || "";

            row.append(text, time);

            messages.appendChild(row);
        });

        messages.scrollTop = messages.scrollHeight;
    }

    function addChatMessage(contact, text, type) {

        const conversation = getConversation(contact);

        conversation.push({

            type: type,

            text: text,

            time: new Date().toLocaleTimeString()

        });

        if (conversation.length > 150) {

            conversation.splice(
                0, conversation.length - 150
            );
        }

        save("dzV6ChatHistory", chatHistory);
    }

    function replyFor(contact, message) {

        const text = message.toLowerCase();

        if (contact.id === "UNKNOWN_000") {

            if (text.includes("project zero")) {

                return "You found it. Level 2 access code: GHOST666";
            }

            if (text.includes("password") ||
                text.includes("code")) {

                return "The original project holds the answer. Tell me its name.";
            }

            if (text.includes("who are you")) {

                return "An identity left behind by the original fictional experiment.";
            }

            if (text.includes("red room") ||
                text.includes("666")) {

                return "Room 666 is a fragment of the abandoned facility.";
            }
        }

        if (contact.id === "GHOST_09") {

            if (text.includes("project zero")) {

                return "UNKNOWN_000 knows the first access code. Contact him.";
            }

            if (text.includes("ghost")) {

                return "Recover the cached documents inside GHOST NETWORK.";
            }

            if (text.includes("camera")) {

                return "ZERO CAM becomes available at Level 2.";
            }
        }

        if (contact.id === "Observer_17") {

            if (text.includes("404") ||
                text.includes("null")) {

                return "The missing identity was NULL. The identification number was 404.";
            }

            if (text.includes("project")) {

                return "The evidence is scattered across the classified archives.";
            }
        }

        if (contact.id === "NULL") {

            if (unlockedLevel >= 2 &&
                (text.includes("404") ||
                 text.includes("code"))) {

                return "[RECOVERED RECORD] NULL404";
            }

            return "[ARCHIVED RESPONSE] Identity inactive. See Sector 404 records.";
        }

        if (contact.id === "SYSTEM") {

            if (text.includes("level") ||
                text.includes("help")) {

                return "Current clearance: Level " +
                    unlockedLevel +
                    ". Solve the fictional puzzles to advance.";
            }

            return "Virtual assistance available. Consult Hidden Wiki or Secret Archives.";
        }

        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey")
        ) {

            return "The connection is established. Ask me about the network.";
        }

        if (text.includes("help")) {

            return "Check Black Mail, Secret Archives and the recovered transmissions.";
        }

        const responses = [
            "There is more information in the archives.",
            "That signal was lost many years ago.",
            "Not everything has been recovered.",
            "Follow the clues in Hidden Wiki.",
            "Some answers require deeper clearance.",
            "The experiment is still unexplained."
        ];

        return responses[
            Math.floor(Math.random() * responses.length)
        ];
    }

    function sendChat() {

        if (chatBusy || !get("dc6Input")) return;

        const input = get("dc6Input");

        const text = input.value.trim();

        if (!text) return;

        const contact = activeContact;

        addChatMessage(contact, text, "sent");

        input.value = "";

        renderConversation();

        chatBusy = true;

        get("dc6Send").disabled = true;

        get("dc6Typing").textContent =
            contact.id + " is typing...";

        const page = document.querySelector(".dc6-page");

        chatTimer = setTimeout(() => {

            if (
                currentPage !== "deadchat" ||
                !page.isConnected ||
                contact.id !== activeContact.id
            ) {

                chatBusy = false;

                return;
            }

            const response = replyFor(contact, text);

            addChatMessage(
                contact,
                response,
                "received"
            );

            get("dc6Typing").textContent = "";

            get("dc6Send").disabled = false;

            chatBusy = false;

            renderConversation();

        }, 900 + Math.random() * 1000);
    }


    // ==============================================
    // V6.0 — ZERO CAM
    // ==============================================

    const cameras = [
        {
            id: "CAM_001",
            name: "Main Entrance",
            status: "ONLINE",
            image: "camera1",
            description: "Abandoned facility entrance.",
            icon: "▥"
        },
        {
            id: "CAM_002",
            name: "Underground Laboratory",
            status: "ONLINE",
            image: "camera2",
            description: "Recovered laboratory surveillance.",
            icon: "⚗"
        },
        {
            id: "CAM_003",
            name: "Storage Room",
            status: "ONLINE",
            image: "camera3",
            description: "Unknown storage facility.",
            icon: "▤"
        },
        {
            id: "CAM_404",
            name: "Sector 404",
            status: "OFFLINE",
            image: "camera4",
            description: "Live simulation unavailable. Cached image only.",
            icon: "×"
        },
        {
            id: "CAM_005",
            name: "Abandoned Hall",
            status: "ONLINE",
            image: "camera5",
            description: "An empty fictional underground hallway.",
            icon: "▥"
        },
        {
            id: "CAM_000",
            name: "Project Zero",
            status: "RESTRICTED",
            image: "camera6",
            level: 3,
            description: "Restricted Project Zero surveillance.",
            icon: "◈"
        }
    ];

    let cameraIndex = 0;
    let cameraTimer = null;
    let cameraPaused = false;
    let nightVision = false;
    let cameraZoom = false;

    let cameraVisited = load("dzV6Cameras", []);

    if (!Array.isArray(cameraVisited)) {
        cameraVisited = [];
    }

    function stopCameraTimer() {
        clearInterval(cameraTimer);
        cameraTimer = null;
    }

    function zeroCamV6() {

        stopCameraTimer();

        if (unlockedLevel < 2) {

            screen.innerHTML = `
                <div class="zc6-page">

                    <h1>ACCESS DENIED</h1>

                    <p>ZERO CAM requires Level 2.</p>

                    <button onclick="navigate('levels')">
                        NETWORK CLEARANCE
                    </button>

                </div>
            `;

            return;
        }

        cameraPaused = false;

        screen.innerHTML = `
            <div class="zc6-page">

                <header class="zc6-header">

                    <div>

                        <small>DEEPZERO SURVEILLANCE SYSTEM</small>

                        <h1>ZERO CAM</h1>

                        <p>VIRTUAL SURVEILLANCE NETWORK</p>

                    </div>

                    <span>● SIMULATION ACTIVE</span>

                </header>

                <div class="dz6-notice">
                    Fictional camera scenes.
                    No real camera access or live surveillance.
                </div>

                <div class="zc6-stats">

                    <div>
                        <strong>06</strong>
                        <small>CAMERAS</small>
                    </div>

                    <div>
                        <strong>${unlockedLevel >= 3 ? "05" : "04"}</strong>
                        <small>ONLINE</small>
                    </div>

                    <div>
                        <strong id="zc6Visited">
                            ${cameraVisited.length}/6
                        </strong>
                        <small>DISCOVERED</small>
                    </div>

                </div>

                <div class="zc6-layout">

                    <section>

                        <div id="zc6Feed"></div>

                        <div class="zc6-controls">

                            <button id="zc6Pause">
                                PAUSE
                            </button>

                            <button id="zc6Night">
                                NIGHT VISION
                            </button>

                            <button id="zc6Zoom">
                                ZOOM
                            </button>

                            <button id="zc6Previous">
                                ◀ PREVIOUS
                            </button>

                            <button id="zc6Next">
                                NEXT ▶
                            </button>

                        </div>

                        <div id="zc6Details"></div>

                    </section>

                    <aside class="zc6-directory">

                        <h3>CAMERA DIRECTORY</h3>

                        <div id="zc6List"></div>

                    </aside>

                </div>

                <div class="dz6-actions">

                    <button id="zc6Archives">
                        SECRET ARCHIVES
                    </button>

                    <button id="zc6Exit">
                        DISCONNECT
                    </button>

                </div>

                <footer class="dz6-footer">
                    ZERO CAM // V6.0
                    — FICTIONAL SURVEILLANCE
                </footer>

            </div>
        `;

        get("zc6Pause").onclick = () => {

            cameraPaused = !cameraPaused;

            get("zc6Pause").textContent =
                cameraPaused ? "RESUME" : "PAUSE";

            updateCameraEffects();
        };

        get("zc6Night").onclick = () => {

            nightVision = !nightVision;

            get("zc6Night").classList.toggle(
                "zc6-enabled", nightVision
            );

            updateCameraEffects();
        };

        get("zc6Zoom").onclick = () => {

            cameraZoom = !cameraZoom;

            get("zc6Zoom").classList.toggle(
                "zc6-enabled", cameraZoom
            );

            updateCameraEffects();
        };

        get("zc6Previous").onclick = () =>
            selectCamera(
                (cameraIndex - 1 + cameras.length)
                % cameras.length
            );

        get("zc6Next").onclick = () =>
            selectCamera(
                (cameraIndex + 1) % cameras.length
            );

        get("zc6Archives").onclick =
            () => navigate("archives");

        get("zc6Exit").onclick =
            () => navigate("level2");

        selectCamera(cameraIndex);

        const page = document.querySelector(".zc6-page");

        cameraTimer = setInterval(() => {

            if (
                currentPage !== "zerocam" ||
                !page.isConnected
            ) {

                stopCameraTimer();

                return;
            }

            if (cameraPaused) return;

            const clock = get("zc6Clock");

            if (clock) {

                clock.textContent =
                    new Date().toLocaleTimeString();
            }

            const signal = get("zc6Signal");

            if (signal &&
                cameras[cameraIndex].status !== "OFFLINE") {

                signal.textContent =
                    "SIGNAL: " +
                    (78 + Math.floor(Math.random() * 22)) +
                    "%";
            }

        }, 1000);
    }

    function selectCamera(index) {

        if (!cameras[index] || !get("zc6Feed")) return;

        cameraIndex = index;

        const camera = cameras[index];

        const locked =
            unlockedLevel < (camera.level || 1);

        const offline = camera.status === "OFFLINE";

        if (!locked && !cameraVisited.includes(camera.id)) {

            cameraVisited.push(camera.id);

            save("dzV6Cameras", cameraVisited);
        }

        get("zc6Visited").textContent =
            cameraVisited.length + "/6";

        get("zc6Feed").innerHTML = `
            <div class="zc6-screen" id="zc6Screen">

                ${locked ? `

                    <div class="zc6-screen-message">

                        <strong>ACCESS RESTRICTED</strong>

                        <small>LEVEL ${camera.level} REQUIRED</small>

                    </div>

                ` : `

                    <div class="zc6-fallback-scene">

                        <div class="zc6-room-door"></div>

                        <div class="zc6-room-floor"></div>

                        <div class="zc6-room-light"></div>

                    </div>

                    <img id="zc6Image"
                        alt="${camera.name}">

                    <div class="zc6-scanlines"></div>

                    <div class="zc6-vignette"></div>

                    <div class="zc6-camera-label">

                        ${camera.id} // ${camera.name}

                    </div>

                    <div class="zc6-record">

                        ${offline
                            ? "● CACHED FRAME"
                            : "● SIMULATED REC"}

                    </div>

                    <div id="zc6Clock">

                        ${new Date().toLocaleTimeString()}

                    </div>

                    <div id="zc6Signal">

                        ${offline
                            ? "SIGNAL LOST"
                            : "SIGNAL: 94%"}

                    </div>

                    <div id="zc6PausedLabel" hidden>

                        PLAYBACK PAUSED

                    </div>

                `}

            </div>
        `;

        if (!locked) {

            loadCameraImage(
                get("zc6Image"),
                camera.image
            );
        }

        get("zc6Details").innerHTML = `
            <div class="zc6-details">

                <small>${camera.id}</small>

                <h2>${camera.name}</h2>

                <p>${camera.description}</p>

                <p>

                    STATUS: ${locked
                        ? "RESTRICTED"
                        : offline
                            ? "OFFLINE"
                            : "ONLINE"}

                </p>

                ${locked ? `

                    <button id="zc6Clearance">
                        REQUEST CLEARANCE
                    </button>

                ` : ""}

                ${camera.id === "CAM_000" && !locked ? `

                    <div class="dz6-document">

                        <small>RECOVERED CAMERA NOTE</small>

                        <p>DESTINATION: ABYSS</p>

                        <p>REFERENCE: 000</p>

                        <p>ACCESS CODE: ABYSS000</p>

                    </div>

                ` : ""}

            </div>
        `;

        if (get("zc6Clearance")) {

            get("zc6Clearance").onclick =
                () => navigate("levels");
        }

        renderCameraDirectory();

        updateCameraEffects();
    }

    function renderCameraDirectory() {

        get("zc6List").innerHTML =
            cameras.map((camera, index) => {

                const locked =
                    unlockedLevel < (camera.level || 1);

                return `
                    <button class="zc6-camera
                        ${index === cameraIndex
                            ? "zc6-active" : ""}"

                        data-zc6-index="${index}">

                        <span>${camera.icon}</span>

                        <div>

                            <small>${camera.id}</small>

                            <strong>${camera.name}</strong>

                            <small class="${locked ||
                                camera.status === "OFFLINE"
                                    ? "zc6-red" : "zc6-green"}">

                                ${locked
                                    ? "RESTRICTED"
                                    : camera.status === "OFFLINE"
                                        ? "OFFLINE" : "ONLINE"}

                            </small>

                        </div>

                    </button>
                `;

            }).join("");

        document.querySelectorAll("[data-zc6-index]")
            .forEach(button => {

                button.onclick = () =>
                    selectCamera(
                        Number(button.dataset.zc6Index)
                    );

            });
    }

    // AUTOMATIC IMAGE FORMAT DETECTION

    function loadCameraImage(img, name) {

        if (!img) return;

        const extensions = [
            "jpg",
            "png",
            "jpeg",
            "webp",
            "JPG",
            "PNG"
        ];

        let index = 0;

        img.style.display = "none";

        img.onload = () => {

            img.style.display = "block";
        };

        img.onerror = () => {

            index++;

            if (index >= extensions.length) {

                img.onerror = null;

                img.style.display = "none";

                return;
            }

            img.src =
                "./assets/cameras/" +
                name + "." + extensions[index];
        };

        img.src =
            "./assets/cameras/" +
            name + "." + extensions[0];
    }

    function updateCameraEffects() {

        const feed = get("zc6Screen");

        if (!feed) return;

        feed.classList.toggle(
            "zc6-night", nightVision
        );

        feed.classList.toggle(
            "zc6-zoom", cameraZoom
        );

        feed.classList.toggle(
            "zc6-paused", cameraPaused
        );

        const paused = get("zc6PausedLabel");

        if (paused) {
            paused.hidden = !cameraPaused;
        }
    }

    // ==============================================
    // CONNECT ZERO CAM TO V4 EXPANSION
    // ==============================================

    if (typeof renderZeroCam === "function") {

        renderZeroCam = zeroCamV6;
    }

    if (
        typeof expansionSites !== "undefined" &&
        Array.isArray(expansionSites)
    ) {

        const cameraSite = expansionSites.find(
            site => site.id === "zerocam"
        );

        if (cameraSite) {

            cameraSite.open = zeroCamV6;
        }
    }

    // ==============================================
    // TIMER CLEANUP
    // ==============================================

    if (typeof stopTimers === "function") {

        const previousStopTimers = stopTimers;

        stopTimers = function () {

            previousStopTimers();

            stopChatReply();

            stopCameraTimer();
        };
    }

    console.log(
        "DEEPZERO V6.0 — FINAL REALISM UPDATE LOADED"
    );

})();

// ==================================================
// END DEEPZERO V6.0
// ==================================================

// ==========================================
// V6.1 - ACCESS GUIDE & CAMERA DIRECTORY
// ==========================================

;(function () {

    const guides = [
        {
            level: 2,
            name: "HIDDEN NETWORK",
            hint: "Read your Black Mail messages. Find the mysterious contact and follow his instructions.",
            destination: "blackmail",
            button: "INVESTIGATE BLACK MAIL"
        },
        {
            level: 3,
            name: "RESTRICTED ZONE",
            hint: "Find the missing identity and its identification number inside the recovered Sector 404 records.",
            destination: "ghost",
            button: "INVESTIGATE GHOST NETWORK"
        },
        {
            level: 4,
            name: "THE ABYSS",
            hint: "Find the transmission called THE ABYSS and decode its hidden message.",
            destination: "encrypted",
            button: "OPEN SIGNAL DECODER"
        },
        {
            level: 5,
            name: "ZERO POINT",
            hint: "Check your mailbox for the message called FINAL DESTINATION.",
            destination: "blackmail",
            button: "CHECK FINAL MESSAGE"
        }
    ];

    // ACCESS CODE INVESTIGATION GUIDE

    if (typeof renderLevels === "function") {

        const originalLevels = renderLevels;

        renderLevels = function () {

            originalLevels();

            const container =
                document.getElementById("screen");

            if (!container) return;

            const guide = document.createElement("section");

            guide.className = "dz61-guide";

            guide.innerHTML = `
                <header>

                    <small>DEEPZERO INVESTIGATION SYSTEM</small>

                    <h2>FIND ACCESS CODES</h2>

                    <p>
                        Every level has a hidden access code.
                        Follow the clues to unlock deeper layers.
                    </p>

                </header>

                <div class="dz61-guide-grid">

                    ${guides.map(item => `

                        <article class="dz61-guide-card">

                            <small>LEVEL 0${item.level}</small>

                            <h3>${item.name}</h3>

                            <span class="dz61-status">

                                ${unlockedLevel >= item.level
                                    ? "✓ UNLOCKED"
                                    : "◆ INVESTIGATION REQUIRED"}

                            </span>

                            <button
                                class="dz61-hint"
                                data-guide="${item.level}">

                                FIND ACCESS CODE

                            </button>

                            <div
                                id="dz61Hint${item.level}"
                                class="dz61-hint-content"
                                hidden>

                                <small>RECOVERED CLUE</small>

                                <p>${item.hint}</p>

                                <button
                                    data-destination="${item.destination}">

                                    ${item.button}

                                </button>

                            </div>

                        </article>

                    `).join("")}

                </div>

                <p class="dz61-disclaimer">
                    هذا الموقع محاكاة خيالية تعليمية وترفيهية فقط.
                </p>
            `;

            container.prepend(guide);

            guide.querySelectorAll("[data-guide]")
                .forEach(button => {

                    button.onclick = () => {

                        const hint = document.getElementById(
                            "dz61Hint" + button.dataset.guide
                        );

                        hint.hidden = !hint.hidden;

                        button.textContent = hint.hidden

                            ? "FIND ACCESS CODE"

                            : "HIDE CLUE";
                    };
                });

            guide.querySelectorAll("[data-destination]")
                .forEach(button => {

                    button.onclick = () => {

                        navigate(button.dataset.destination);

                    };
                });
        };
    }

   

    console.log("DEEPZERO V6.1 ACCESS GUIDE LOADED");

})();

// END V6.1
;(function () {
    if (typeof sites !== "undefined" &&
        Array.isArray(sites)) {

        if (!sites.some(site => site.id === "zerocam")) {
            sites.push({
                id: "zerocam",
                name: "ZERO CAM",
                description: "Explore the fictional surveillance network.",
                desc: "Explore six surveillance cameras.",
                icon: "📹"
            });
        }

    }
})();

// ==============================================
// DEEPZERO V6.2 - NEW HOMEPAGE
// ==============================================

;(function () {

    const dzHomeSites = [
        ["wiki", "HIDDEN WIKI", "▤",
            "Directory of hidden network services."],

        ["forum", "ANONYMOUS FORUM", "▧",
            "Anonymous discussions and recovered threads."],

        ["market", "BLACK BAZAAR", "🛒",
            "Fictional underground marketplace."],

        ["archives", "SECRET ARCHIVES", "▣",
            "Classified documents and forgotten records."],

        ["mystery", "MYSTERY ROOM", "◈",
            "Investigate mysteries and hidden evidence."],

        ["encrypted", "ENCRYPTED MESSAGES", "⌘",
            "Decode intercepted transmissions."],

        ["ghost", "GHOST NETWORK", "◎",
            "Abandoned servers and recovered signals."],

        ["redroom", "RED ROOM 666", "◉",
            "Fictional underground broadcast."],

        ["blackmail", "BLACK MAIL", "✉",
            "Messages from unknown identities."],

        ["deadchat", "DEAD CHAT", "☏",
            "Communicate with fictional contacts."],

        ["zerocam", "ZERO CAM", "▥",
            "Explore simulated surveillance cameras."],

        ["levels", "NETWORK LEVELS", "◇",
            "Explore the five layers of DEEPZERO."],

        ["knowledge", "KNOWLEDGE BASE", "ⓘ",
            "Learn about networks and online safety."]
    ];

    const previousHomepage = renderHome;

    renderHome = function () {

        try {

            screen.innerHTML = `

                <div class="dz62-home">

                    <header class="dz62-topbar">

                        <span>
                            [ >_ ] DEEPZERO NETWORK / V6.2
                        </span>

                        <span class="dz62-online">
                            ● SIMULATED CONNECTION ▂▄▆█
                        </span>

                    </header>

                    <!-- HERO -->

                    <section class="dz62-hero">

                        <div class="dz62-hood">

                            <div class="dz62-hood-face"></div>

                        </div>

                        <div class="dz62-corridor"></div>

                        <div class="dz62-hero-content">

                            <div class="dz62-symbol">Ø</div>

                            <h1 class="dz62-logo"
                                data-text="DEEPZERO">

                                DEEPZERO

                            </h1>

                            <p class="dz62-slogan">

                                THE INTERNET BENEATH THE INTERNET

                            </p>

                            <form id="dz62SearchForm"
                                class="dz62-search">

                                <span>⌕</span>

                                <input
                                    id="dz62Search"
                                    placeholder="Search the hidden network..."
                                    autocomplete="off"
                                    aria-label="Search services">

                                <button type="submit">

                                    SEARCH

                                </button>

                            </form>

                        </div>

                    </section>

                    <!-- DISCLAIMER -->

                    <div class="dz62-warning" dir="rtl">

                        <strong>⚠ تنبيه:</strong>

                        هذا الموقع هو محاكاة خيالية لأغراض
                        ترفيهية وتعليمية فقط، وليس موقعاً
                        حقيقياً على الدارك ويب أو أي شبكة مخفية.

                    </div>

                    <!-- MAIN CONTENT -->

                    <div class="dz62-layout">

                        <!-- WEBSITE DIRECTORY -->

                        <section class="dz62-panel">

                            <div class="dz62-panel-header">

                                <h2>▦ INDEXED SERVICES</h2>

                                <span id="dz62Count">

                                    ${dzHomeSites.length} SERVICES

                                </span>

                            </div>

                            <div id="dz62Results"
                                class="dz62-results">

                            </div>

                        </section>

                        <!-- RIGHT SIDEBAR -->

                        <aside class="dz62-sidebar">

                            <section class="dz62-panel">

                                <div class="dz62-panel-header">

                                    <h2>⌁ NETWORK STATUS</h2>

                                </div>

                                <div class="dz62-status-list">

                                    <div>

                                        <span>◇ Current Clearance</span>

                                        <strong>

                                            LEVEL ${unlockedLevel}

                                        </strong>

                                    </div>

                                    <div>

                                        <span>◎ Network Layers</span>

                                        <strong>

                                            ${unlockedLevel} / 5

                                        </strong>

                                    </div>

                                    <div>

                                        <span>▦ Indexed Services</span>

                                        <strong>

                                            ${dzHomeSites.length}

                                        </strong>

                                    </div>

                                    <div>

                                        <span>⌁ Connection</span>

                                        <strong>LOCAL</strong>

                                    </div>

                                    <div>

                                        <span>◉ Surveillance</span>

                                        <strong>SIMULATED</strong>

                                    </div>

                                </div>

                                <button
                                    class="dz62-side-button"
                                    data-dz62-go="levels">

                                    EXPLORE NETWORK LEVELS →

                                </button>

                            </section>

                            <!-- ANNOUNCEMENTS -->

                            <section class="dz62-panel">

                                <div class="dz62-panel-header">

                                    <h2>⌁ NETWORK ANNOUNCEMENT</h2>

                                </div>

                                <div class="dz62-announcements">

                                    <button data-dz62-go="blackmail">

                                        <small>[SYS] TRANSMISSION</small>

                                        <p>
                                            New instructions are waiting
                                            inside Black Mail.
                                        </p>

                                    </button>

                                    <button data-dz62-go="ghost">

                                        <small>[SYS] GHOST NETWORK</small>

                                        <p>
                                            Recovered records from
                                            Sector 404 are available.
                                        </p>

                                    </button>

                                    <button data-dz62-go="zerocam">

                                        <small>[SYS] CAMERA DIRECTORY</small>

                                        <p>
                                            Six fictional camera feeds
                                            have been indexed.
                                        </p>

                                    </button>

                                    <button data-dz62-go="levels">

                                        <small>[SYS] CLEARANCE</small>

                                        <p>
                                            Follow the hidden clues
                                            to access deeper layers.
                                        </p>

                                    </button>

                                </div>

                            </section>

                        </aside>

                    </div>

                    <!-- FOOTER -->

                    <footer class="dz62-footer">

                        <strong>Ø DEEPZERO</strong>

                        <span>
                            [ FICTIONAL LOCAL SIMULATION ]
                        </span>

                        <nav>

                            <button data-dz62-go="knowledge">
                                ABOUT
                            </button>

                            <button data-dz62-go="wiki">
                                DIRECTORY
                            </button>

                            <button data-dz62-go="levels">
                                CLEARANCE
                            </button>

                        </nav>

                    </footer>

                </div>

            `;

            const root =
                screen.querySelector(".dz62-home");

            const search =
                root.querySelector("#dz62Search");

            const results =
                root.querySelector("#dz62Results");

            const count =
                root.querySelector("#dz62Count");

            function displaySites(query = "") {

                const filtered = dzHomeSites.filter(site =>

                    site.join(" ")
                        .toLowerCase()
                        .includes(query.toLowerCase().trim())

                );

                count.textContent =
                    filtered.length + " SERVICES";

                results.innerHTML = filtered.map(site => `

                    <button
                        class="dz62-service"
                        data-dz62-go="${site[0]}">

                        <span class="dz62-service-icon">

                            ${site[2]}

                        </span>

                        <div class="dz62-service-info">

                            <h3>${site[1]} <b>›</b></h3>

                            <small>

                                zero://${site[0]}

                            </small>

                            <p>${site[3]}</p>

                        </div>

                    </button>

                `).join("") || `

                    <div class="dz62-no-results">

                        NO MATCHING SERVICES FOUND

                    </div>

                `;
            }

            search.addEventListener("input", () => {

                displaySites(search.value);

            });

            root.querySelector("#dz62SearchForm")
                .addEventListener("submit", event => {

                    event.preventDefault();

                    displaySites(search.value);

                });

            root.addEventListener("click", event => {

                const button = event.target.closest(
                    "[data-dz62-go]"
                );

                if (button) {

                    navigate(button.dataset.dz62Go);

                }
            });

            displaySites();

        } catch (error) {

            console.error("V6.2 HOMEPAGE:", error);

            previousHomepage();
        }
    };

    console.log("DEEPZERO V6.2 HOMEPAGE LOADED");

})();

// END DEEPZERO V6.2 HOMEPAGE

// ==================================================
// DEEPZERO V7.1 - THE HIDDEN WIKI
// PROFESSIONAL DIRECTORY OVERHAUL
// ==================================================

;(function () {

    const previousWiki = renderWiki;

    const directory = [

        // COMMUNICATION

        {
            id: "forum",
            name: "Anonymous Forum",
            category: "Communication",
            description: "Anonymous discussions, investigations and recovered threads from the DEEPZERO community.",
            level: 1
        },
        {
            id: "deadchat",
            name: "Dead Chat",
            category: "Communication",
            description: "Private messaging interface. Several unidentified fictional contacts remain active.",
            level: 1
        },
        {
            id: "blackmail",
            name: "Black Mail",
            category: "Communication",
            description: "Internal mailbox containing anonymous messages, classified attachments and investigation instructions.",
            level: 1
        },

        // MARKETPLACE

        {
            id: "market",
            name: "Black Bazaar",
            category: "Marketplace",
            description: "Fictional marketplace for recovered objects, mysterious artifacts and forgotten documents.",
            level: 1
        },

        // ARCHIVES

        {
            id: "archives",
            name: "Secret Archives",
            category: "Archives & Documents",
            description: "Collection of classified records, missing reports and documents related to Project Zero.",
            level: 1
        },
        {
            id: "mystery",
            name: "Mystery Room",
            category: "Archives & Documents",
            description: "An abandoned investigation containing recovered evidence and a restricted vault.",
            level: 1
        },

        // NETWORK TOOLS

        {
            id: "encrypted",
            name: "Encrypted Messages",
            category: "Network Tools",
            description: "Recovered transmissions encoded in hexadecimal, binary, Morse and Base64.",
            level: 1
        },
        {
            id: "ghost",
            name: "Ghost Network",
            category: "Network Tools",
            description: "Abandoned virtual infrastructure. Cached documents and unidentified signals remain accessible.",
            level: 1
        },
        {
            id: "terminal",
            name: "Terminal",
            category: "Network Tools",
            description: "Restricted command interface for exploring the fictional network.",
            level: 3
        },

        // MEDIA

        {
            id: "redroom",
            name: "Red Room 666",
            category: "Media & Broadcasts",
            description: "Fictional atmospheric horror broadcast from an abandoned facility.",
            level: 1
        },
        {
            id: "zerocam",
            name: "Zero Cam",
            category: "Media & Broadcasts",
            description: "Six simulated surveillance channels from different locations inside the abandoned facility.",
            level: 2
        },
        {
            id: "lostmedia",
            name: "Lost Media",
            category: "Media & Broadcasts",
            description: "Archive of forgotten recordings, interrupted transmissions and recovered fictional media.",
            level: 2
        },

        // INFORMATION

        {
            id: "knowledge",
            name: "Knowledge Base",
            category: "Information",
            description: "Educational information about networks, privacy and online safety.",
            level: 1
        },
        {
            id: "levels",
            name: "Network Levels",
            category: "Information",
            description: "Official clearance directory. Discover the five layers and investigate their access codes.",
            level: 1
        },

        // DEEPER NETWORKS

        {
            id: "level2",
            name: "Hidden Network",
            category: "Restricted Networks",
            description: "Second layer. Recovered recordings and abandoned surveillance infrastructure.",
            level: 2
        },
        {
            id: "level3",
            name: "Restricted Zone",
            category: "Restricted Networks",
            description: "Third layer. Restricted documents and virtual command interface.",
            level: 3
        },
        {
            id: "level4",
            name: "The Abyss",
            category: "Restricted Networks",
            description: "Fourth layer. Information concerning the original experiment remains incomplete.",
            level: 4
        },
        {
            id: "level5",
            name: "Zero Point",
            category: "Restricted Networks",
            description: "Final destination. Restricted records related to the origin of DEEPZERO.",
            level: 5
        }
    ];

    const categories = [
        "Communication",
        "Marketplace",
        "Archives & Documents",
        "Network Tools",
        "Media & Broadcasts",
        "Information",
        "Restricted Networks"
    ];

    const articles = {

        welcome: {
            title: "Welcome to The Hidden Wiki",
            text: `The Hidden Wiki is the official directory of the fictional DEEPZERO network.

This directory contains indexed services, recovered information and restricted destinations.

All addresses beginning with zero:// are internal simulation addresses.

New investigators should begin with Black Mail, Secret Archives and Mystery Room.

Some services require additional network clearance.

This directory does not connect to Tor or any real hidden network.`
        },

        history: {
            title: "History of DEEPZERO",
            text: `1998 — The first fictional transmission was recorded.

2003 — An unidentified signal appeared inside the Ghost Network.

2006 — Sector 404 became unavailable. An identity known as NULL disappeared from the records.

2010 — Several classified documents concerning Project Zero were recovered.

The network was divided into five separate layers.

The purpose of the original fictional experiment remains unknown.`
        },

        project: {
            title: "Project Zero",
            text: `CLASSIFICATION: INCOMPLETE

Project Zero appears repeatedly throughout recovered documents.

Several fictional identities are connected to the experiment.

UNKNOWN_000
GHOST_09
NULL
Observer_17

Investigators should examine the evidence inside Mystery Room and contact the available identities through Dead Chat.

Additional information is restricted.`
        },

        rules: {
            title: "Network information and safety",
            text: `DEEPZERO is an educational and entertainment simulation.

All identities, servers, broadcasts, marketplaces, messages and classified records are fictional.

The website does not provide access to real hidden services.

Do not enter personal information, passwords or private documents.

All access codes are fictional puzzle solutions.

All transactions use virtual currency.

No real purchases or payments occur.`
        }
    };

    let currentCategory = "All";
    let currentQuery = "";
    let currentFilter = "all";

    function clearance() {
        return typeof unlockedLevel === "number"
            ? unlockedLevel : 1;
    }

    function escape(value) {
        const div = document.createElement("div");
        div.textContent = String(value ?? "");
        return div.innerHTML;
    }

    // ==============================================
    // MAIN PAGE
    // ==============================================

    renderWiki = function () {

        try {

            currentCategory = "All";
            currentQuery = "";
            currentFilter = "all";

            screen.innerHTML = `
                <div class="hw71-page">

                    <header class="hw71-top">

                        <span>
                            DEEPZERO DIRECTORY // MIRROR_001
                        </span>

                        <span class="hw71-online">
                            ● LOCAL SIMULATION
                        </span>

                    </header>

                    <div class="hw71-layout">

                        <aside class="hw71-sidebar">

                            <div class="hw71-brand">

                                <svg viewBox="0 0 100 100">

                                    <circle cx="50" cy="50"
                                        r="43"
                                        fill="#141a14"
                                        stroke="#788b70"
                                        stroke-width="1.5"/>

                                    <ellipse cx="50" cy="50"
                                        rx="23" ry="43"
                                        fill="none"
                                        stroke="#61715c"/>

                                    <path d="
                                        M14 28 H86
                                        M7 50 H93
                                        M14 72 H86
                                        M50 7 V93"
                                        stroke="#61715c"
                                        fill="none"/>

                                    <text x="50" y="65"
                                        fill="#d0deca"
                                        font-size="48"
                                        font-family="Georgia"
                                        text-anchor="middle">W</text>

                                </svg>

                                <h2>The Hidden Wiki</h2>

                                <small>DEEPZERO EDITION</small>

                            </div>

                            <nav class="hw71-navigation">

                                <h3>Navigation</h3>

                                <button data-wiki-view="main">
                                    Main page
                                </button>

                                <button data-wiki-view="directory">
                                    Service directory
                                </button>

                                <button data-wiki-view="changes">
                                    Recent changes
                                </button>

                                <button data-wiki-view="random">
                                    Random service
                                </button>

                                <button data-wiki-article="history">
                                    Network history
                                </button>

                                <button data-wiki-article="project">
                                    Project Zero
                                </button>

                                <button data-wiki-article="rules">
                                    About this simulation
                                </button>

                            </nav>

                            <nav class="hw71-navigation">

                                <h3>Categories</h3>

                                ${categories.map(category => `
                                    <button
                                        data-wiki-category="${category}">
                                        ${category}
                                    </button>
                                `).join("")}

                            </nav>

                            <nav class="hw71-navigation">

                                <h3>Network tools</h3>

                                <button data-wiki-go="levels">
                                    Access clearance
                                </button>

                                <button data-wiki-go="blackmail">
                                    Check mailbox
                                </button>

                                <button data-wiki-go="home">
                                    Return to DEEPZERO
                                </button>

                            </nav>

                            <div class="hw71-clearance">

                                CURRENT CLEARANCE

                                <strong>
                                    LEVEL 0${clearance()}
                                </strong>

                            </div>

                        </aside>

                        <main class="hw71-main">

                            <div class="hw71-toolbar">

                                <div>
                                    <button data-wiki-view="main">
                                        Main page
                                    </button>

                                    <button data-wiki-view="directory">
                                        Directory
                                    </button>

                                    <button data-wiki-view="changes">
                                        Recent changes
                                    </button>
                                </div>

                                <form id="hw71SearchForm">

                                    <input id="hw71Search"
                                        placeholder="Search Hidden Wiki..."
                                        aria-label="Search Hidden Wiki"
                                        autocomplete="off">

                                    <button type="submit">
                                        Search
                                    </button>

                                </form>

                            </div>

                            <div class="hw71-content"
                                id="hw71Content">
                            </div>

                            <footer class="hw71-footer">

                                <p>
                                    The Hidden Wiki — DEEPZERO
                                    fictional edition.
                                </p>

                                <p dir="rtl">
                                    هذا الموقع محاكاة خيالية
                                    لأغراض ترفيهية وتعليمية فقط،
                                    ولا يتصل بالدارك ويب الحقيقي.
                                </p>

                                <button data-wiki-article="rules">
                                    About
                                </button>

                                <span> | </span>

                                <button data-wiki-go="knowledge">
                                    Safety information
                                </button>

                                <span> | </span>

                                <button data-wiki-go="home">
                                    Exit directory
                                </button>

                            </footer>

                        </main>

                    </div>

                </div>
            `;

            const root = screen.querySelector(".hw71-page");

            root.addEventListener("click", event => {

                const button = event.target.closest("button");

                if (!button) return;

                if (button.dataset.wikiGo) {

                    openService(button.dataset.wikiGo);

                    return;
                }

                if (button.dataset.wikiCategory) {

                    currentCategory =
                        button.dataset.wikiCategory;

                    currentQuery = "";

                    root.querySelector("#hw71Search")
                        .value = "";

                    showDirectory();

                    return;
                }

                if (button.dataset.wikiArticle) {

                    showArticle(button.dataset.wikiArticle);

                    return;
                }

                switch (button.dataset.wikiView) {

                    case "main":
                        showMain();
                        break;

                    case "directory":

                        currentCategory = "All";
                        currentQuery = "";
                        currentFilter = "all";

                        root.querySelector("#hw71Search")
                            .value = "";

                        showDirectory();
                        break;

                    case "changes":
                        showChanges();
                        break;

                    case "random":

                        const available = directory.filter(
                            item => item.level <= clearance()
                        );

                        const random = available[
                            Math.floor(
                                Math.random() * available.length
                            )
                        ];

                        if (random) openService(random.id);

                        break;
                }
            });

            root.querySelector("#hw71SearchForm")
                .addEventListener("submit", event => {

                    event.preventDefault();

                    currentQuery =
                        root.querySelector("#hw71Search").value;

                    currentCategory = "All";
                    currentFilter = "all";

                    showDirectory();
                });

            showMain();

        } catch (error) {

            console.error(
                "HIDDEN WIKI V7.1:", error
            );

            previousWiki();
        }
    };

    function content() {
        return document.getElementById("hw71Content");
    }

    // ==============================================
    // WIKI MAIN PAGE
    // ==============================================

    function showMain() {

        if (!content()) return;

        const available = directory.filter(
            item => item.level <= clearance()
        ).length;

        content().innerHTML = `

            <div class="hw71-heading">

                <small>
                    MAIN PAGE / DIRECTORY INDEX
                </small>

                <h1>The Hidden Wiki</h1>

                <p>
                    From the DEEPZERO fictional network.
                </p>

            </div>

            <div class="hw71-welcome">

                <h2>Welcome to The Hidden Wiki</h2>

                <p>
                    A directory of anonymous fictional services,
                    archived information and restricted networks.
                </p>

                <p class="hw71-muted">

                    ${directory.length} indexed services
                    · ${available} available
                    · Clearance level ${clearance()}

                </p>

            </div>

            <div class="hw71-warning">

                <strong>Important notice:</strong>

                All links in this directory lead to fictional
                pages inside DEEPZERO. No real hidden services
                are indexed.

            </div>

            <div class="hw71-info-grid">

                <section class="hw71-panel">

                    <h2>Start here</h2>

                    <div class="hw71-panel-body">

                        <p>
                            New to the network? The following
                            services contain your first clues.
                        </p>

                        <ul>

                            <li>
                                <button data-wiki-go="blackmail">
                                    Black Mail
                                </button>
                                — Read your messages.
                            </li>

                            <li>
                                <button data-wiki-go="archives">
                                    Secret Archives
                                </button>
                                — Investigate recovered documents.
                            </li>

                            <li>
                                <button data-wiki-go="mystery">
                                    Mystery Room
                                </button>
                                — Examine the evidence.
                            </li>

                            <li>
                                <button data-wiki-go="levels">
                                    Network Levels
                                </button>
                                — Discover deeper layers.
                            </li>

                        </ul>

                    </div>

                </section>

                <section class="hw71-panel">

                    <h2>Featured article</h2>

                    <div class="hw71-panel-body">

                        <div class="hw71-classified">
                            <small>RECOVERED FILE</small>
                            <strong>PROJECT ZERO</strong>
                            <span>CLASSIFICATION: INCOMPLETE</span>
                        </div>

                        <p>
                            A forgotten experiment appears
                            throughout the recovered archives.
                        </p>

                        <button data-wiki-article="project">
                            Continue reading →
                        </button>

                    </div>

                </section>

            </div>

            <h2 class="hw71-section-title">
                Contents
            </h2>

            <div class="hw71-toc">

                ${categories.map((category, index) => `

                    <button
                        data-wiki-category="${category}">

                        ${index + 1}. ${category}

                        <small>
                            (${directory.filter(
                                item => item.category === category
                            ).length})
                        </small>

                    </button>

                `).join("")}

            </div>

            <h2 class="hw71-section-title">
                Indexed services
            </h2>

            ${categories.map(category =>

                categorySection(
                    category,
                    directory.filter(
                        item => item.category === category
                    )
                )

            ).join("")}
        `;
    }

    // ==============================================
    // DIRECTORY SECTION
    // ==============================================

    function categorySection(category, entries) {

        return `

            <section class="hw71-category">

                <h3>${escape(category)}</h3>

                <ul class="hw71-links">

                    ${entries.map(item => {

                        const locked =
                            clearance() < item.level;

                        return `

                            <li>

                                <div class="hw71-link-line">

                                    <button
                                        data-wiki-go="${item.id}"
                                        class="hw71-service-link">

                                        ${item.name}

                                    </button>

                                    <span class="${
                                        locked
                                            ? "hw71-locked"
                                            : "hw71-available"
                                    }">

                                        ${locked

                                            ? "▣ LEVEL " + item.level

                                            : "● AVAILABLE"}

                                    </span>

                                </div>

                                <small class="hw71-address">
                                    zero://${item.id}
                                </small>

                                <p>${item.description}</p>

                            </li>

                        `;

                    }).join("")}

                </ul>

            </section>
        `;
    }

    // ==============================================
    // SEARCH AND FILTERS
    // ==============================================

    function showDirectory() {

        if (!content()) return;

        content().innerHTML = `

            <div class="hw71-heading">

                <small>DIRECTORY / SEARCH INDEX</small>

                <h1>Service directory</h1>

                <p>
                    Browse indexed fictional network services.
                </p>

            </div>

            <div class="hw71-filters">

                <label>

                    Search

                    <input id="hw71DirectorySearch"
                        placeholder="Find a service...">

                </label>

                <label>

                    Category

                    <select id="hw71CategoryFilter">

                        <option value="All">
                            All categories
                        </option>

                        ${categories.map(category => `

                            <option value="${category}">
                                ${category}
                            </option>

                        `).join("")}

                    </select>

                </label>

                <label>

                    Access status

                    <select id="hw71AccessFilter">

                        <option value="all">
                            All services
                        </option>

                        <option value="available">
                            Available
                        </option>

                        <option value="locked">
                            Restricted
                        </option>

                    </select>

                </label>

            </div>

            <p id="hw71ResultCount"></p>

            <div id="hw71Results"></div>
        `;

        const search = document.getElementById(
            "hw71DirectorySearch"
        );

        const category = document.getElementById(
            "hw71CategoryFilter"
        );

        const access = document.getElementById(
            "hw71AccessFilter"
        );

        search.value = currentQuery;
        category.value = currentCategory;
        access.value = currentFilter;

        search.oninput = () => {
            currentQuery = search.value;
            updateResults();
        };

        category.onchange = () => {
            currentCategory = category.value;
            updateResults();
        };

        access.onchange = () => {
            currentFilter = access.value;
            updateResults();
        };

        updateResults();
    }

    function updateResults() {

        const query =
            currentQuery.toLowerCase().trim();

        const results = directory.filter(item => {

            const searchMatch = (
                item.name + " " +
                item.id + " " +
                item.description
            ).toLowerCase().includes(query);

            const categoryMatch =
                currentCategory === "All" ||
                item.category === currentCategory;

            const accessMatch =
                currentFilter === "all" ||
                (
                    currentFilter === "available" &&
                    item.level <= clearance()
                ) ||
                (
                    currentFilter === "locked" &&
                    item.level > clearance()
                );

            return searchMatch &&
                categoryMatch &&
                accessMatch;
        });

        document.getElementById(
            "hw71ResultCount"
        ).textContent =
            results.length + " matching services";

        document.getElementById(
            "hw71Results"
        ).innerHTML = categories.map(category => {

            const entries = results.filter(
                item => item.category === category
            );

            return entries.length
                ? categorySection(category, entries)
                : "";

        }).join("") || `

            <div class="hw71-empty">

                No matching services found.

            </div>
        `;
    }

    // ==============================================
    // ACCESS CLEARANCE
    // ==============================================

    function openService(id) {

        const item = directory.find(
            service => service.id === id
        );

        if (item && clearance() < item.level) {

            content().innerHTML = `

                <div class="hw71-heading">

                    <h1>Access restricted</h1>

                </div>

                <div class="hw71-denied">

                    <div>▣</div>

                    <h2>${item.name}</h2>

                    <p>
                        This service requires
                        Level ${item.level} clearance.
                    </p>

                    <p>
                        Your current clearance:
                        Level ${clearance()}.
                    </p>

                    <p>
                        Investigate the available clues
                        to unlock additional access.
                    </p>

                    <button data-wiki-go="levels">
                        Find access code →
                    </button>

                    <button data-wiki-view="directory">
                        Return to directory
                    </button>

                </div>

            `;

            return;
        }

        navigate(id);
    }

    // ==============================================
    // WIKI ARTICLES
    // ==============================================

    function showArticle(id) {

        const article = articles[id];

        if (!article || !content()) return;

        content().innerHTML = `

            <div class="hw71-heading">

                <small>
                    HIDDEN WIKI / ARTICLE
                </small>

                <h1>${escape(article.title)}</h1>

                <p>
                    From the fictional network encyclopedia.
                </p>

            </div>

            <div class="hw71-article">

                ${article.text.split("\n\n").map(
                    paragraph => `
                        <p>${escape(paragraph)}</p>
                    `
                ).join("")}

            </div>

            <section class="hw71-panel">

                <h2>See also</h2>

                <div class="hw71-panel-body">

                    <ul>

                        <li>
                            <button data-wiki-go="archives">
                                Secret Archives
                            </button>
                        </li>

                        <li>
                            <button data-wiki-go="ghost">
                                Ghost Network
                            </button>
                        </li>

                        <li>
                            <button data-wiki-go="deadchat">
                                Dead Chat
                            </button>
                        </li>

                    </ul>

                </div>

            </section>

            <button class="hw71-action"
                data-wiki-view="main">

                ← Return to main page

            </button>
        `;
    }

    // ==============================================
    // RECENT CHANGES
    // ==============================================

    function showChanges() {

        const changes = [

            [
                "Directory revision 7.1",
                "Reorganized categories and service addresses.",
                "directory"
            ],
            [
                "Camera directory indexed",
                "Six fictional channels added to the network.",
                "zerocam"
            ],
            [
                "Sector 404 record recovered",
                "Additional cached records are available.",
                "ghost"
            ],
            [
                "Classified documents indexed",
                "Project Zero records updated.",
                "archives"
            ],
            [
                "New internal transmissions",
                "Additional messages available in Black Mail.",
                "blackmail"
            ]
        ];

        content().innerHTML = `

            <div class="hw71-heading">

                <small>DIRECTORY / REVISION HISTORY</small>

                <h1>Recent changes</h1>

                <p>Fictional directory revision log.</p>

            </div>

            <div class="hw71-change-list">

                ${changes.map((change, index) => `

                    <article>

                        <small>
                            REVISION_00${changes.length - index}
                            · SYSTEM_EDITOR
                        </small>

                        <h3>

                            <button ${change[2] === "directory"

                                ? 'data-wiki-view="directory"'

                                : `data-wiki-go="${change[2]}"`}>

                                ${change[0]}

                            </button>

                        </h3>

                        <p>${change[1]}</p>

                    </article>

                `).join("")}

            </div>
        `;
    }

    console.log(
        "DEEPZERO V7.1 - HIDDEN WIKI LOADED"
    );

})();

// END HIDDEN WIKI V7.1

/* ==========================================
   DEEPZERO V7.2.2 - BLACK SECTOR FORUM
========================================== */

;(function () {

    const oldForum = renderForum;
    const key = "dzBlackSector722";

    const users = [
        "SYSTEM",
        "UNKNOWN_000",
        "GHOST_09",
        "Observer_17",
        "NULL",
        "ArchiveKeeper",
        "SilentNode",
        "Anonymous_You"
    ];

    const boards = [
        "GENERAL TRANSMISSIONS",
        "UNSOLVED INCIDENTS",
        "CLASSIFIED RECORDS",
        "LOST SIGNALS",
        "RESTRICTED NETWORK"
    ];

    const threads = [
        {
            id: "001",
            board: 0,
            title: "READ BEFORE ENTERING",
            author: "SYSTEM",
            date: "2026-12-01 00:00",
            status: "PINNED",
            body: "Welcome to Black Sector.\n\nThis fictional archive contains recovered discussions and classified records.\n\nBegin your investigation inside Black Mail.",
            link: "blackmail",
            replies: [
                ["Observer_17", "Check your mailbox first."],
                ["SilentNode", "The directory has changed."]
            ]
        },
        {
            id: "002",
            board: 1,
            title: "What happened to Sector 404?",
            author: "GHOST_09",
            date: "2006-09-12 04:04",
            status: "UNRESOLVED",
            body: "The original record disappeared.\n\nOnly two fragments remain in the recovered documents.",
            link: "ghost",
            replies: [
                ["Observer_17", "The missing identity was NULL."],
                ["ArchiveKeeper", "The identification number was 404."],
                ["SilentNode", "Combine the two fragments."]
            ]
        },
        {
            id: "003",
            board: 2,
            title: "PROJECT ZERO // FILE RECOVERED",
            author: "UNKNOWN_000",
            date: "2010-01-01 03:17",
            status: "CLASSIFIED",
            body: "The original fictional experiment was never explained.\n\nFind me inside DEAD CHAT.\n\nTell me the name of the project.",
            link: "deadchat",
            replies: [
                ["GHOST_09", "The contact is still available."],
                ["Observer_17", "Check the classified archives."]
            ]
        },
        {
            id: "004",
            board: 3,
            title: "The first intercepted signal",
            author: "ArchiveKeeper",
            date: "1998-11-06 02:13",
            status: "RECOVERED",
            body: "44 45 45 50 5A 45 52 4F\n\nEight characters.\nThe original network identity.",
            link: "encrypted",
            replies: [
                ["GHOST_09", "Use the hexadecimal decoder."]
            ]
        },
        {
            id: "005",
            board: 1,
            title: "Something is wrong with CAM_404",
            author: "SilentNode",
            date: "2026-11-28 02:46",
            status: "SIGNAL LOST",
            body: "One of the simulated surveillance channels stopped responding.\n\nCached images remain inside the camera directory.",
            link: "zerocam",
            replies: [
                ["SYSTEM", "Level 2 clearance is required."]
            ]
        },
        {
            id: "006",
            board: 2,
            title: "Objects from the abandoned facility",
            author: "Observer_17",
            date: "2026-11-30 01:12",
            status: "RECOVERED",
            body: "An old journal, a key and a recording were recovered from the fictional facility.\n\nInspect the artifacts.",
            link: "market",
            replies: [
                ["ArchiveKeeper", "The items are indexed in Black Bazaar."]
            ]
        },
        {
            id: "007",
            board: 4,
            title: "Transmission from the fourth layer",
            author: "NULL",
            date: "2010-02-14 00:00",
            status: "RESTRICTED",
            level: 3,
            body: "DESTINATION: ABYSS\nREFERENCE: 000\n\nThe complete transmission can be decoded.",
            link: "encrypted",
            replies: [
                ["GHOST_09", "Find the transmission called THE ABYSS."]
            ]
        },
        {
            id: "008",
            board: 4,
            title: "The final destination",
            author: "UNKNOWN_000",
            date: "2010-12-31 23:59",
            status: "RESTRICTED",
            level: 4,
            body: "Two words remain.\n\nCheck your final Black Mail message.",
            link: "blackmail",
            replies: []
        }
    ];

    let saved = {};

    try {
        saved = JSON.parse(localStorage.getItem(key)) || {};
    } catch (error) {}

    if (typeof saved !== "object" || Array.isArray(saved)) {
        saved = {};
    }

    if (!Array.isArray(saved.topics)) saved.topics = [];
    if (!Array.isArray(saved.bookmarks)) saved.bookmarks = [];
    if (!saved.replies || typeof saved.replies !== "object") {
        saved.replies = {};
    }

    function save() {
        try {
            localStorage.setItem(key, JSON.stringify(saved));
        } catch (error) {}
    }

    function esc(value) {
        return String(value ?? "").replace(
            /[&<>"']/g,
            c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]
        );
    }

    const get = id => document.getElementById(id);

    const all = () => [...threads, ...saved.topics];

    const clearance = () =>
        typeof unlockedLevel === "number" ? unlockedLevel : 1;

    const locked = t => clearance() < (t.level || 1);

    const replies = t => [
        ...(t.replies || []),
        ...(Array.isArray(saved.replies[t.id])
            ? saved.replies[t.id] : [])
    ];

    let filter = "all";
    let search = "";
    let bookmarksOnly = false;

    renderForum = function () {

        try {

            filter = "all";
            search = "";
            bookmarksOnly = false;

            screen.innerHTML = `
                <div class="bs722-page">

                    <div class="bs722-top">
                        <span>[ DEEPZERO / MIRROR_002 ]</span>
                        <span>● LOCAL SIMULATION</span>
                    </div>

                    <header class="bs722-hero">

                        <div class="bs722-emblem">Ø</div>

                        <div class="bs722-brand">
                            <small>IDENTITY UNKNOWN // SECTOR 002</small>

                            <h1>BLACK<span>SECTOR</span></h1>

                            <h2>ANONYMOUS FORUM_</h2>

                            <p>NO NAMES. NO FACES. ONLY TRANSMISSIONS.</p>
                        </div>

                        <div class="bs722-hero-code">
                            01001110 01010101<br>
                            01001100 01001100<br><br>
                            SIGNAL_002<br>
                            STATUS: UNKNOWN
                        </div>

                    </header>

                    <nav class="bs722-nav">
                        <button data-act="index">[ INDEX ]</button>
                        <button data-act="members">[ IDENTITIES ]</button>
                        <button data-act="saved">[ SAVED ]</button>
                        <button data-act="compose">[ + NEW POST ]</button>
                        <button data-go="home">[ DISCONNECT ]</button>
                    </nav>

                    <div class="bs722-warning" dir="rtl">
                        هذا المنتدى محاكاة خيالية لأغراض تعليمية
                        وترفيهية فقط. جميع الحسابات والمحادثات
                        مبرمجة ولا يوجد اتصال بالدارك ويب الحقيقي.
                    </div>

                    <div class="bs722-layout">

                        <main id="bs722Content"></main>

                        <aside class="bs722-sidebar">

                            <section class="bs722-panel">
                                <h3>/// SESSION IDENTITY</h3>

                                <div class="bs722-avatar">?</div>

                                <strong>Anonymous_You</strong>
                                <p>IDENTITY: UNASSIGNED</p>
                                <p>CLEARANCE: LEVEL ${clearance()}</p>
                                <p>CONNECTION: LOCAL</p>
                            </section>

                            <section class="bs722-panel">

                                <h3>/// ARCHIVE STATUS</h3>

                                <div id="bs722Stats"></div>

                            </section>

                            <section class="bs722-panel">

                                <h3>/// INDEXED SECTORS</h3>

                                ${boards.map((b, i) => `
                                    <button data-act="board"
                                        data-id="${i}">
                                        0${i + 1} / ${b}
                                    </button>
                                `).join("")}

                            </section>

                            <section class="bs722-panel">

                                <h3>/// RECOVERED LINKS</h3>

                                <button data-go="archives">
                                    &gt; SECRET ARCHIVES
                                </button>

                                <button data-go="blackmail">
                                    &gt; BLACK MAIL
                                </button>

                                <button data-go="ghost">
                                    &gt; GHOST NETWORK
                                </button>

                                <button data-go="levels">
                                    &gt; ACCESS CLEARANCE
                                </button>

                            </section>

                            <section class="bs722-log">
                                <h3>/// SIMULATED SYSTEM LOG</h3>
                                <p>[OK] Local mirror loaded.</p>
                                <p>[OK] Archive indexed.</p>
                                <p>[WARN] Sector 404 incomplete.</p>
                                <p>[DATA] Identity NULL recovered.</p>
                                <p>[END] Awaiting transmission_</p>
                            </section>

                        </aside>

                    </div>

                    <footer class="bs722-footer">
                        BLACK SECTOR // MIRROR_002 // V7.2.2
                        <br>
                        FICTIONAL NETWORK — LOCAL SIMULATION
                    </footer>

                </div>
            `;

            const root = screen.querySelector(".bs722-page");

            root.onclick = event => {

                const button = event.target.closest("button");

                if (!button) return;

                if (button.dataset.go) {
                    navigate(button.dataset.go);
                    return;
                }

                const id = button.dataset.id;

                switch (button.dataset.act) {

                    case "index":
                        filter = "all";
                        search = "";
                        bookmarksOnly = false;
                        showIndex();
                        break;

                    case "board":
                        filter = id;
                        search = "";
                        bookmarksOnly = false;
                        showIndex();
                        break;

                    case "saved":
                        filter = "all";
                        search = "";
                        bookmarksOnly = true;
                        showIndex();
                        break;

                    case "thread":
                        openThread(id);
                        break;

                    case "members":
                        showMembers();
                        break;

                    case "profile":
                        showProfile(id);
                        break;

                    case "compose":
                        compose();
                        break;

                    case "bookmark":

                        if (saved.bookmarks.includes(id)) {
                            saved.bookmarks =
                                saved.bookmarks.filter(x => x !== id);
                        } else {
                            saved.bookmarks.push(id);
                        }

                        save();
                        stats();
                        openThread(id);
                        break;
                }
            };

            stats();
            showIndex();

        } catch (error) {

            console.error("BLACK SECTOR V7.2.2:", error);
            oldForum();
        }
    };

    function stats() {

        const el = get("bs722Stats");

        if (!el) return;

        el.innerHTML = `
            <p>IDENTITIES <b>${users.length}</b></p>
            <p>THREADS <b>${all().length}</b></p>
            <p>SECTORS <b>${boards.length}</b></p>
            <p>SAVED <b>${saved.bookmarks.length}</b></p>
        `;
    }

    function showIndex() {

        get("bs722Content").innerHTML = `
            <div class="bs722-heading">

                <small>ARCHIVE_002 / DISCUSSION INDEX</small>

                <h2>${bookmarksOnly
                    ? "SAVED TRANSMISSIONS"
                    : "INDEXED TRANSMISSIONS"}</h2>

            </div>

            <div class="bs722-search">

                <input id="bs722Search"
                    placeholder="Search archived transmissions...">

                <select id="bs722Filter">

                    <option value="all">ALL SECTORS</option>

                    ${boards.map((b, i) => `
                        <option value="${i}">${b}</option>
                    `).join("")}

                </select>

            </div>

            <div id="bs722Results"></div>
        `;

        get("bs722Search").value = search;
        get("bs722Filter").value = filter;

        get("bs722Search").oninput = event => {
            search = event.target.value;
            showResults();
        };

        get("bs722Filter").onchange = event => {
            filter = event.target.value;
            showResults();
        };

        showResults();
    }

    function showResults() {

        const list = all().filter(t =>
            (filter === "all" || String(t.board) === filter) &&
            (!bookmarksOnly || saved.bookmarks.includes(t.id)) &&
            (t.title + " " + t.author)
                .toLowerCase().includes(search.toLowerCase())
        );

        get("bs722Results").innerHTML = `
            <p class="bs722-muted">
                ${list.length} TRANSMISSIONS FOUND
            </p>

            ${boards.map((board, index) => {

                const entries = list.filter(
                    t => Number(t.board) === index
                );

                if (!entries.length) return "";

                return `
                    <section class="bs722-board">

                        <header>
                            <span>0${index + 1}</span>
                            ${board}
                        </header>

                        ${entries.map(t => `

                            <button class="bs722-thread"
                                data-act="thread"
                                data-id="${esc(t.id)}">

                                <span class="bs722-thread-icon">
                                    ${locked(t) ? "▣" : "▤"}
                                </span>

                                <div>

                                    <h3>${esc(t.title)}</h3>

                                    <small>
                                        ${esc(t.author)}
                                        // ${esc(t.date)}
                                    </small>

                                    <span class="bs722-status">
                                        [ ${locked(t)
                                            ? "LEVEL " + t.level
                                            : esc(t.status)} ]
                                    </span>

                                </div>

                                <span class="bs722-replies">
                                    ${replies(t).length}
                                    <small>REPLIES</small>
                                </span>

                            </button>

                        `).join("")}

                    </section>
                `;

            }).join("")}

            ${list.length ? "" :
                '<p class="bs722-muted">NO RECORDS FOUND.</p>'}
        `;
    }

    function openThread(id) {

        const t = all().find(item => item.id === id);

        if (!t) return;

        if (locked(t)) {

            get("bs722Content").innerHTML = `
                <div class="bs722-denied">
                    <h1>ACCESS DENIED</h1>
                    <p>LEVEL ${t.level} REQUIRED</p>
                    <button data-go="levels">FIND ACCESS CODE</button>
                    <button data-act="index">RETURN</button>
                </div>
            `;

            return;
        }

        const posts = [
            [t.author, t.body],
            ...replies(t)
        ];

        get("bs722Content").innerHTML = `

            <button data-act="index">← RETURN TO INDEX</button>

            <div class="bs722-heading">
                <small>RECOVERED THREAD / ${esc(id)}</small>
                <h2>${esc(t.title)}</h2>

                <button data-act="bookmark" data-id="${esc(id)}">

                    ${saved.bookmarks.includes(id)
                        ? "★ REMOVE BOOKMARK"
                        : "☆ SAVE TRANSMISSION"}

                </button>
            </div>

            ${posts.map((post, i) => `

                <article class="bs722-post">

                    <aside>

                        <div class="bs722-avatar">?</div>

                        <button data-act="profile"
                            data-id="${esc(post[0])}">

                            ${esc(post[0])}

                        </button>

                        <small>FICTIONAL IDENTITY</small>

                    </aside>

                    <div class="bs722-post-body">

                        <header>
                            RECORD #${String(i + 1).padStart(3, "0")}
                        </header>

                        <pre>${esc(post[1])}</pre>

                    </div>

                </article>

            `).join("")}

            ${t.link ? `
                <div class="bs722-related">
                    <small>RELATED NETWORK RECORD</small>
                    <button data-go="${esc(t.link)}">
                        zero://${esc(t.link)} →
                    </button>
                </div>
            ` : ""}

            <div class="bs722-compose">

                <h3>/// SEND TRANSMISSION</h3>

                <textarea id="bs722Reply"
                    maxlength="1500"
                    placeholder="Write your reply..."></textarea>

                <button id="bs722Send">SUBMIT LOCAL REPLY</button>

                <p id="bs722Message"></p>

            </div>
        `;

        get("bs722Send").onclick = () => {

            const value = get("bs722Reply").value.trim();

            if (!value) return;

            if (!Array.isArray(saved.replies[id])) {
                saved.replies[id] = [];
            }

            if (saved.replies[id].length >= 100) {
                get("bs722Message").textContent = "LOCAL LIMIT REACHED";
                return;
            }

            saved.replies[id].push(["Anonymous_You", value]);

            save();
            openThread(id);
            get("bs722Message").textContent = "TRANSMISSION SAVED LOCALLY";
        };
    }

    function showMembers() {

        get("bs722Content").innerHTML = `
            <div class="bs722-heading">
                <h2>UNKNOWN IDENTITIES</h2>
            </div>

            <div class="bs722-members">

                ${users.map(user => `
                    <button data-act="profile" data-id="${user}">
                        <div class="bs722-avatar">?</div>
                        <strong>${user}</strong>
                        <small>FICTIONAL ACCOUNT</small>
                    </button>
                `).join("")}

            </div>
        `;
    }

    function showProfile(name) {

        if (!users.includes(name)) return;

        get("bs722Content").innerHTML = `
            <div class="bs722-heading">
                <small>IDENTITY RECORD</small>
                <h2>${esc(name)}</h2>
            </div>

            <div class="bs722-panel">

                <div class="bs722-avatar">?</div>

                <p>IDENTITY: UNKNOWN</p>
                <p>ACCOUNT: FICTIONAL</p>

                <button data-act="members">
                    RETURN TO IDENTITIES
                </button>

                <button data-go="deadchat">
                    OPEN DEAD CHAT
                </button>

            </div>

            ${all().filter(t =>
                t.author === name && !locked(t)
            ).map(t => `
                <div class="bs722-related">
                    <button data-act="thread"
                        data-id="${esc(t.id)}">
                        ${esc(t.title)}
                    </button>
                </div>
            `).join("")}
        `;
    }

    function compose() {

        get("bs722Content").innerHTML = `
            <div class="bs722-compose">

                <h2>/// NEW TRANSMISSION</h2>

                <select id="bs722NewBoard">
                    ${boards.map((b, i) => `
                        <option value="${i}">${b}</option>
                    `).join("")}
                </select>

                <input id="bs722Title"
                    maxlength="100"
                    placeholder="Transmission title">

                <textarea id="bs722Body"
                    maxlength="3000"
                    placeholder="Message..."></textarea>

                <button id="bs722Publish">PUBLISH LOCALLY</button>

                <p id="bs722PublishStatus"></p>

            </div>
        `;

        get("bs722Publish").onclick = () => {

            const title = get("bs722Title").value.trim();
            const body = get("bs722Body").value.trim();

            if (!title || !body) return;

            if (saved.topics.length >= 100) {
                get("bs722PublishStatus").textContent = "LOCAL LIMIT REACHED";
                return;
            }

            const t = {
                id: "LOCAL_" + Date.now(),
                board: Number(get("bs722NewBoard").value),
                title: title,
                body: body,
                author: "Anonymous_You",
                date: new Date().toLocaleString(),
                status: "LOCAL POST",
                replies: []
            };

            saved.topics.push(t);

            save();
            stats();
            openThread(t.id);
        };
    }

    console.log("BLACK SECTOR V7.2.2 LOADED");

})();

/* END BLACK SECTOR V7.2.2 */

/* ============================================
   DEEPZERO V7.3 — BLACK BAZAAR
   CLASSIC UNDERGROUND MARKETPLACE
============================================ */

;(function () {

    const previousMarket = renderMarket;
    const storageKey = "blackBazaarV73Classic";

    const products = [
        {
            id: "journal",
            name: "Recovered Journal",
            category: "Documents",
            vendor: "ArchiveKeeper",
            price: 120,
            rating: 4.9,
            description: "An old journal recovered from the abandoned facility.",
            evidence: "The original network identity contains eight characters.",
            link: "mystery"
        },
        {
            id: "key",
            name: "Unknown Key",
            category: "Artifacts",
            vendor: "SilentNode",
            price: 85,
            rating: 4.7,
            description: "An unidentified metal key with a strange engraving.",
            evidence: "The engraving reads ZERO.",
            link: "mystery"
        },
        {
            id: "tape",
            name: "Lost VHS Tape",
            category: "Recordings",
            vendor: "GHOST_09",
            price: 160,
            rating: 4.8,
            description: "A recovered recording associated with Sector 404.",
            evidence: "The missing account was called NULL.",
            link: "lostmedia"
        },
        {
            id: "package",
            name: "Sealed Package",
            category: "Artifacts",
            vendor: "SilentNode",
            price: 250,
            rating: 4.6,
            description: "An old sealed evidence package marked 000.",
            evidence: "The reference number is 000.",
            link: "archives"
        },
        {
            id: "disk",
            name: "Corrupted Disk",
            category: "Recordings",
            vendor: "GHOST_09",
            price: 140,
            rating: 4.8,
            description: "Damaged storage media containing a recovered signal.",
            evidence: "44 45 45 50 5A 45 52 4F",
            link: "encrypted"
        },
        {
            id: "map",
            name: "Facility Map",
            category: "Documents",
            vendor: "Observer_17",
            price: 190,
            rating: 4.9,
            description: "An incomplete map of the fictional facility.",
            evidence: "The network contains five separate layers.",
            link: "levels"
        },
        {
            id: "mask",
            name: "Unknown Mask",
            category: "Artifacts",
            vendor: "SilentNode",
            price: 110,
            rating: 4.7,
            description: "An unidentified object recovered from the facility.",
            evidence: "Contact UNKNOWN_000 through DEAD CHAT.",
            link: "deadchat"
        },
        {
            id: "document",
            name: "Classified Document",
            category: "Documents",
            vendor: "ArchiveKeeper",
            price: 200,
            rating: 5.0,
            description: "A partially redacted Project Zero document.",
            evidence: "The final destination is composed of two words.",
            link: "archives"
        }
    ];

    const vendors = [
        {
            name: "ArchiveKeeper",
            rating: "4.9",
            joined: "2010",
            description: "Recovered documents and archived records."
        },
        {
            name: "SilentNode",
            rating: "4.7",
            joined: "2024",
            description: "Unidentified fictional objects and artifacts."
        },
        {
            name: "GHOST_09",
            rating: "4.8",
            joined: "2003",
            description: "Recovered signals and lost recordings."
        },
        {
            name: "Observer_17",
            rating: "4.9",
            joined: "2006",
            description: "Investigation files and facility records."
        }
    ];

    const categories = [
        "All",
        "Documents",
        "Artifacts",
        "Recordings"
    ];

    const get = id => document.getElementById(id);

    const find = id => products.find(p => p.id === id);

    function escape(value) {
        return String(value ?? "").replace(
            /[&<>"']/g,
            c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]
        );
    }

    function currency(value) {
        return Number(value).toLocaleString("en-US") + " ZERO";
    }

    // ============================================
    // LOCAL ACCOUNT
    // ============================================

    let account = {
        balance: 1500,
        cart: [],
        inventory: [],
        orders: [],
        favorites: []
    };

    try {

        const data = JSON.parse(
            localStorage.getItem(storageKey)
        );

        if (data && typeof data === "object") {

            if (
                Number.isFinite(data.balance) &&
                data.balance >= 0
            ) {
                account.balance = data.balance;
            }

            for (const name of [
                "inventory", "cart", "favorites"
            ]) {

                if (Array.isArray(data[name])) {

                    account[name] = [...new Set(
                        data[name].filter(id => find(id))
                    )];
                }
            }

            account.cart = account.cart.filter(
                id => !account.inventory.includes(id)
            );

            if (Array.isArray(data.orders)) {
                account.orders = data.orders.filter(
                    order => order && Array.isArray(order.items)
                );
            }
        }

    } catch (error) {}

    function saveAccount() {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(account)
            );

            return true;

        } catch (error) {

            console.warn(
                "BLACK BAZAAR: local storage unavailable"
            );

            return false;
        }
    }

    let selectedCategory = "All";
    let selectedVendor = "";
    let searchQuery = "";
    let sortOrder = "default";
    let favoritesOnly = false;

    // ============================================
    // PRODUCT IMAGES
    // ============================================

    function image(product) {

        return `
            <div class="bb73-photo">

                <span>NO IMAGE</span>

                <img
                    data-bb73-image="${product.id}"
                    alt="${escape(product.name)}"
                    hidden>

            </div>
        `;
    }

    function loadImages() {

        const extensions = [
            ".png",
            ".jpg",
            ".jpeg",
            ".webp",
            ".PNG",
            ".JPG",
            ".JPEG",
            ".WEBP",
            ".png.png",
            ".jpg.jpg"
        ];

        screen.querySelectorAll(
            "[data-bb73-image]"
        ).forEach(img => {

            let index = 0;

            const name = img.dataset.bb73Image;

            img.onload = () => {

                img.hidden = false;

                const fallback =
                    img.parentElement.querySelector("span");

                if (fallback) fallback.hidden = true;
            };

            img.onerror = () => {

                index++;

                if (index >= extensions.length) {

                    img.onerror = null;
                    img.hidden = true;

                    return;
                }

                img.src =
                    "./assets/market/" +
                    name +
                    extensions[index];
            };

            img.src =
                "./assets/market/" +
                name +
                extensions[0];
        });
    }

    // ============================================
    // MAIN MARKETPLACE
    // ============================================

    renderMarket = function () {

        try {

            selectedCategory = "All";
            selectedVendor = "";
            searchQuery = "";
            sortOrder = "default";
            favoritesOnly = false;

            screen.innerHTML = `

                <div class="bb73-page">

                    <div class="bb73-top">

                        <span>
                            Black Bazaar Marketplace
                        </span>

                        <span>
                            Mirror #003 |
                            Local connection
                        </span>

                    </div>

                    <header class="bb73-header">

                        <div class="bb73-logo">

                            <svg viewBox="0 0 100 100">

                                <circle cx="50" cy="50"
                                    r="45"
                                    fill="#111"
                                    stroke="#aaa"
                                    stroke-width="1.5"/>

                                <path
                                    d="M23 76 L50 17 L77 76 Z"
                                    fill="none"
                                    stroke="#bdbdbd"
                                    stroke-width="2"/>

                                <path
                                    d="M32 52 Q50 33 68 52
                                       Q50 71 32 52"
                                    fill="none"
                                    stroke="#bdbdbd"
                                    stroke-width="2"/>

                                <circle
                                    cx="50" cy="52" r="7"
                                    fill="#bdbdbd"/>

                            </svg>

                        </div>

                        <div class="bb73-brand">

                            <h1>BLACK BAZAAR</h1>

                            <p>
                                Independent Objects Exchange
                                &bull; Est. 2010
                            </p>

                            <small>
                                Fictional Marketplace
                            </small>

                        </div>

                        <div class="bb73-account">

                            <strong id="bb73Balance">
                                ${currency(account.balance)}
                            </strong>

                            <p>Anonymous_You</p>

                            <button data-action="account">
                                My account
                            </button>

                            |

                            <button data-go="home">
                                Logout
                            </button>

                        </div>

                    </header>

                    <nav class="bb73-nav">

                        <button data-action="market">
                            Market
                        </button>

                        <button data-action="vendors">
                            Vendors
                        </button>

                        <button data-go="blackmail">
                            Messages
                        </button>

                        <button data-action="orders">
                            Orders
                        </button>

                        <button data-action="cart">

                            Cart (<span id="bb73CartCount">${
                                account.cart.length
                            }</span>)

                        </button>

                        <button data-action="inventory">
                            Inventory
                        </button>

                        <button data-action="account">
                            Account
                        </button>

                    </nav>

                    <div class="bb73-mirror">

                        <span class="bb73-dot"></span>

                        Mirror #003 operational |

                        Local simulation |

                        Virtual currency only

                    </div>

                    <div class="bb73-layout">

                        <aside class="bb73-sidebar">

                            <section class="bb73-panel">

                                <h3>Categories</h3>

                                <div class="bb73-panel-content">

                                    ${categories.map(c => `

                                        <button
                                            data-action="category"
                                            data-id="${c}">

                                            ${
                                                c === "All"
                                                ? "All products"
                                                : c
                                            }

                                            <span>

                                                (${
                                                    c === "All"
                                                    ? products.length
                                                    : products.filter(
                                                        p => p.category === c
                                                    ).length
                                                })

                                            </span>

                                        </button>

                                    `).join("")}

                                </div>

                            </section>

                            <section class="bb73-panel">

                                <h3>Trusted vendors</h3>

                                <div class="bb73-panel-content">

                                    ${vendors.map(v => `

                                        <button
                                            data-action="vendor"
                                            data-id="${v.name}">

                                            ${v.name}

                                            <span>
                                                ★ ${v.rating}
                                            </span>

                                        </button>

                                    `).join("")}

                                </div>

                            </section>

                            <section class="bb73-panel">

                                <h3>Market statistics</h3>

                                <div class="bb73-panel-content">

                                    <p>
                                        Listings:
                                        <b>${products.length}</b>
                                    </p>

                                    <p>
                                        Vendors:
                                        <b>${vendors.length}</b>
                                    </p>

                                    <p>
                                        Mirror:
                                        <b>003</b>
                                    </p>

                                    <p>
                                        Connection:
                                        <b>Local</b>
                                    </p>

                                </div>

                            </section>

                            <section class="bb73-panel">

                                <h3>My account</h3>

                                <div class="bb73-panel-content">

                                    <button data-action="favorites">
                                        Saved listings
                                    </button>

                                    <button data-action="inventory">
                                        Purchased objects
                                    </button>

                                    <button data-action="orders">
                                        Transaction history
                                    </button>

                                    <button data-action="account">
                                        Account information
                                    </button>

                                </div>

                            </section>

                            <section class="bb73-panel">

                                <h3>Useful links</h3>

                                <div class="bb73-panel-content">

                                    <button data-go="wiki">
                                        Hidden Wiki
                                    </button>

                                    <button data-go="forum">
                                        Anonymous Forum
                                    </button>

                                    <button data-go="archives">
                                        Secret Archives
                                    </button>

                                    <button data-go="home">
                                        DEEPZERO Index
                                    </button>

                                </div>

                            </section>

                        </aside>

                        <main id="bb73Content"></main>

                    </div>

                    <footer class="bb73-footer">

                        <p>

                            BLACK BAZAAR © 2010–2026
                            | Mirror 003

                        </p>

                        <p dir="rtl">

                            هذا الموقع محاكاة خيالية
                            لأغراض ترفيهية وتعليمية فقط.
                            جميع المنتجات والبائعين والتقييمات
                            والمعاملات خيالية.
                            لا توجد عمليات شراء حقيقية.

                        </p>

                    </footer>

                </div>
            `;

            const root =
                screen.querySelector(".bb73-page");

            root.addEventListener("click", event => {

                const btn = event.target.closest("button");

                if (!btn) return;

                if (btn.dataset.go) {

                    navigate(btn.dataset.go);

                    return;
                }

                const id = btn.dataset.id;

                switch (btn.dataset.action) {

                    case "market":

                        selectedCategory = "All";
                        selectedVendor = "";
                        searchQuery = "";
                        favoritesOnly = false;

                        showMarket();
                        break;

                    case "category":

                        selectedCategory = id;
                        selectedVendor = "";
                        favoritesOnly = false;
                        searchQuery = "";

                        showMarket();
                        break;

                    case "vendor":

                        selectedVendor = id;
                        selectedCategory = "All";
                        favoritesOnly = false;
                        searchQuery = "";

                        showMarket();
                        break;

                    case "product":
                        showProduct(id);
                        break;

                    case "vendors":
                        showVendors();
                        break;

                    case "cart":
                        showCart();
                        break;

                    case "add":
                        addToCart(id);
                        break;

                    case "remove":

                        account.cart = account.cart.filter(
                            item => item !== id
                        );

                        saveAccount();
                        updateHeader();
                        showCart();

                        break;

                    case "checkout":
                        checkout();
                        break;

                    case "orders":
                        showOrders();
                        break;

                    case "inventory":
                        showInventory();
                        break;

                    case "inspect":
                        inspectProduct(id);
                        break;

                    case "favorites":

                        favoritesOnly = true;
                        selectedCategory = "All";
                        selectedVendor = "";
                        searchQuery = "";

                        showMarket();
                        break;

                    case "favorite":

                        if (account.favorites.includes(id)) {

                            account.favorites =
                                account.favorites.filter(
                                    item => item !== id
                                );

                        } else if (find(id)) {

                            account.favorites.push(id);
                        }

                        saveAccount();
                        showProduct(id);

                        break;

                    case "account":
                        showAccount();
                        break;

                    case "reset":
                        resetAccount();
                        break;
                }
            });

            showMarket();

        } catch (error) {

            console.error(
                "BLACK BAZAAR V7.3:", error
            );

            previousMarket();
        }
    };

    function updateHeader() {

        if (get("bb73Balance")) {
            get("bb73Balance").textContent =
                currency(account.balance);
        }

        if (get("bb73CartCount")) {
            get("bb73CartCount").textContent =
                account.cart.length;
        }
    }

    // ============================================
    // PRODUCT DIRECTORY
    // ============================================

    function showMarket() {

        get("bb73Content").innerHTML = `

            <div class="bb73-search">

                <input id="bb73Search"
                    placeholder="Search listings..."
                    autocomplete="off">

                <button id="bb73SearchButton">
                    Search
                </button>

            </div>

            <div class="bb73-list-header">

                <strong id="bb73ListCount"></strong>

                <label>

                    Sort:

                    <select id="bb73Sort">

                        <option value="default">
                            Default
                        </option>

                        <option value="low">
                            Price: Low to high
                        </option>

                        <option value="high">
                            Price: High to low
                        </option>

                        <option value="rating">
                            Highest rated
                        </option>

                    </select>

                </label>

            </div>

            <div class="bb73-grid"
                id="bb73Products">
            </div>

            <div class="bb73-pagination">

                Page 1 of 1

            </div>
        `;

        get("bb73Search").value = searchQuery;
        get("bb73Sort").value = sortOrder;

        get("bb73Search").oninput = event => {

            searchQuery = event.target.value;

            renderProducts();
        };

        get("bb73SearchButton").onclick = () => {

            searchQuery = get("bb73Search").value;

            renderProducts();
        };

        get("bb73Sort").onchange = event => {

            sortOrder = event.target.value;

            renderProducts();
        };

        renderProducts();
    }

    function renderProducts() {

        const list = products.filter(p =>

            (
                selectedCategory === "All" ||
                p.category === selectedCategory
            ) &&

            (
                !selectedVendor ||
                p.vendor === selectedVendor
            ) &&

            (
                !favoritesOnly ||
                account.favorites.includes(p.id)
            ) &&

            (
                p.name + " " +
                p.description + " " +
                p.vendor
            ).toLowerCase().includes(
                searchQuery.toLowerCase().trim()
            )
        );

        if (sortOrder === "low") {
            list.sort((a, b) => a.price - b.price);
        }

        if (sortOrder === "high") {
            list.sort((a, b) => b.price - a.price);
        }

        if (sortOrder === "rating") {
            list.sort((a, b) => b.rating - a.rating);
        }

        const title = favoritesOnly

            ? "Saved listings"

            : selectedVendor

                ? selectedVendor

                : selectedCategory === "All"

                    ? "All listings"

                    : selectedCategory;

        get("bb73ListCount").textContent =
            title + " (" + list.length + ")";

        get("bb73Products").innerHTML = list.map(p => `

            <article class="bb73-product">

                <button class="bb73-photo-button"
                    data-action="product"
                    data-id="${p.id}">

                    ${image(p)}

                </button>

                <div class="bb73-product-body">

                    <button class="bb73-product-title"
                        data-action="product"
                        data-id="${p.id}">

                        ${p.name}

                    </button>

                    <p>

                        By

                        <button class="bb73-link"
                            data-action="vendor"
                            data-id="${p.vendor}">

                            ${p.vendor}

                        </button>

                    </p>

                    <p class="bb73-rating">

                        ★★★★★

                        <span>
                            (${p.rating.toFixed(1)})
                        </span>

                    </p>

                    <p class="bb73-category">
                        ${p.category}
                    </p>

                    <div class="bb73-product-bottom">

                        <strong>
                            ${currency(p.price)}
                        </strong>

                        <small>

                            ${
                                account.inventory.includes(p.id)

                                ? "Purchased"

                                : "Available"
                            }

                        </small>

                    </div>

                    <button class="bb73-view-button"
                        data-action="product"
                        data-id="${p.id}">

                        View listing

                    </button>

                </div>

            </article>

        `).join("") || `

            <div class="bb73-empty">

                No matching listings found.

            </div>
        `;

        loadImages();
    }

    // ============================================
    // LISTING DETAILS
    // ============================================

    function showProduct(id) {

        const p = find(id);

        if (!p) return;

        const owned = account.inventory.includes(id);
        const added = account.cart.includes(id);

        get("bb73Content").innerHTML = `

            <div class="bb73-breadcrumb">

                <button class="bb73-link"
                    data-action="market">

                    Market

                </button>

                / ${p.category} / ${p.name}

            </div>

            <section class="bb73-detail">

                <div class="bb73-detail-photo">

                    ${image(p)}

                </div>

                <div class="bb73-detail-info">

                    <h2>${p.name}</h2>

                    <p class="bb73-rating">
                        ★★★★★ (${p.rating.toFixed(1)}/5)
                    </p>

                    <p>

                        Vendor:

                        <button class="bb73-link"
                            data-action="vendor"
                            data-id="${p.vendor}">

                            ${p.vendor}

                        </button>

                    </p>

                    <hr>

                    <strong class="bb73-detail-price">

                        ${currency(p.price)}

                    </strong>

                    <p>
                        Item condition: Recovered
                    </p>

                    <p>
                        Listing type: Fictional artifact
                    </p>

                    <button class="bb73-buy"
                        data-action="${
                            owned ? "inspect"
                            : added ? "cart"
                            : "add"
                        }"
                        data-id="${id}">

                        ${
                            owned ? "Inspect purchased item"
                            : added ? "View shopping cart"
                            : "Add to cart"
                        }

                    </button>

                    <button data-action="favorite"
                        data-id="${id}">

                        ${
                            account.favorites.includes(id)
                            ? "Remove from saved listings"
                            : "☆ Save listing"
                        }

                    </button>

                    <p id="bb73Message"></p>

                </div>

            </section>

            <section class="bb73-panel">

                <h3>Product description</h3>

                <div class="bb73-panel-content">

                    <p>${p.description}</p>

                    <p>

                        Additional fictional evidence
                        becomes available in your inventory
                        after purchase.

                    </p>

                </div>

            </section>

            <section class="bb73-panel">

                <h3>Simulated feedback</h3>

                <div class="bb73-panel-content">

                    <div class="bb73-feedback">

                        <strong>Anonymous_017</strong>

                        <span>★★★★★</span>

                        <p>
                            Recovered record matches the description.
                        </p>

                    </div>

                    <div class="bb73-feedback">

                        <strong>Unknown_404</strong>

                        <span>★★★★☆</span>

                        <p>
                            Interesting evidence. Archive verified
                            within the simulation.
                        </p>

                    </div>

                </div>

            </section>
        `;

        loadImages();
    }

    function addToCart(id) {

        if (
            !find(id) ||
            account.cart.includes(id) ||
            account.inventory.includes(id)
        ) return;

        account.cart.push(id);

        const saved = saveAccount();

        updateHeader();
        showProduct(id);

        get("bb73Message").textContent = saved

            ? "Item added to your cart."

            : "Item added for this session only.";
    }

    // ============================================
    // CART AND CHECKOUT
    // ============================================

    function total() {

        return account.cart.reduce(
            (sum, id) => sum + (find(id)?.price || 0),
            0
        );
    }

    function showCart(message = "") {

        get("bb73Content").innerHTML = `

            <section class="bb73-panel">

                <h3>Shopping cart</h3>

                <div class="bb73-panel-content">

                    ${account.cart.map(id => {

                        const p = find(id);

                        if (!p) return "";

                        return `

                            <div class="bb73-cart-item">

                                ${image(p)}

                                <div>

                                    <button class="bb73-link"
                                        data-action="product"
                                        data-id="${id}">

                                        ${p.name}

                                    </button>

                                    <p>${p.vendor}</p>

                                    <strong>
                                        ${currency(p.price)}
                                    </strong>

                                </div>

                                <button
                                    data-action="remove"
                                    data-id="${id}">

                                    Remove

                                </button>

                            </div>
                        `;

                    }).join("") || `

                        <p>Your shopping cart is empty.</p>

                    `}

                </div>

            </section>

            <section class="bb73-panel">

                <h3>Order summary</h3>

                <div class="bb73-panel-content">

                    <p>
                        Available balance:
                        ${currency(account.balance)}
                    </p>

                    <p>
                        Order total:
                        ${currency(total())}
                    </p>

                    <p id="bb73Message">
                        ${escape(message)}
                    </p>

                    <button
                        class="bb73-buy"
                        data-action="checkout"
                        ${account.cart.length
                            ? "" : "disabled"}>

                        Confirm virtual purchase

                    </button>

                    <button data-action="market">
                        Continue shopping
                    </button>

                    <p>
                        Virtual currency only.
                        No real payments.
                    </p>

                </div>

            </section>
        `;

        loadImages();
    }

    function checkout() {

        if (!account.cart.length) return;

        const cost = total();

        if (cost > account.balance) {

            showCart("Insufficient virtual balance.");

            return;
        }

        const items = [...account.cart];

        account.balance -= cost;

        account.inventory = [...new Set([
            ...account.inventory,
            ...items
        ])];

        account.orders.push({

            id: "BB-" + Date.now(),

            items: items,

            total: cost,

            date: new Date().toLocaleString()
        });

        account.cart = [];

        saveAccount();
        updateHeader();
        showInventory();
    }

    // ============================================
    // INVENTORY
    // ============================================

    function showInventory() {

        get("bb73Content").innerHTML = `

            <div class="bb73-list-header">

                <strong>

                    Purchased objects
                    (${account.inventory.length})

                </strong>

            </div>

            <div class="bb73-grid">

                ${account.inventory.map(id => {

                    const p = find(id);

                    if (!p) return "";

                    return `

                        <article class="bb73-product">

                            ${image(p)}

                            <div class="bb73-product-body">

                                <h3>${p.name}</h3>

                                <p class="bb73-success">
                                    Purchase complete
                                </p>

                                <button
                                    class="bb73-view-button"
                                    data-action="inspect"
                                    data-id="${id}">

                                    Inspect evidence

                                </button>

                            </div>

                        </article>
                    `;

                }).join("") || `

                    <div class="bb73-empty">
                        No purchased objects.
                    </div>

                `}

            </div>
        `;

        loadImages();
    }

    function inspectProduct(id) {

        const p = find(id);

        if (!p || !account.inventory.includes(id)) return;

        get("bb73Content").innerHTML = `

            <div class="bb73-breadcrumb">

                <button class="bb73-link"
                    data-action="inventory">

                    Inventory

                </button>

                / ${p.name}

            </div>

            <section class="bb73-detail">

                <div class="bb73-detail-photo">
                    ${image(p)}
                </div>

                <div class="bb73-detail-info">

                    <h2>${p.name}</h2>

                    <p>${p.description}</p>

                    <div class="bb73-evidence">

                        <strong>
                            Recovered evidence
                        </strong>

                        <pre>${p.evidence}</pre>

                    </div>

                    <button data-go="${p.link}">

                        Open related network record

                    </button>

                </div>

            </section>
        `;

        loadImages();
    }

    // ============================================
    // VENDOR DIRECTORY
    // ============================================

    function showVendors() {

        get("bb73Content").innerHTML = `

            <div class="bb73-list-header">
                <strong>Vendor directory (4)</strong>
            </div>

            ${vendors.map(v => `

                <section class="bb73-panel bb73-vendor">

                    <h3>${v.name}</h3>

                    <div class="bb73-panel-content">

                        <div class="bb73-vendor-info">

                            <div class="bb73-vendor-avatar">

                                ${v.name.charAt(0)}

                            </div>

                            <div>

                                <p class="bb73-rating">
                                    ★★★★★ (${v.rating}/5)
                                </p>

                                <p>
                                    Member since: ${v.joined}
                                </p>

                                <p>
                                    ${v.description}
                                </p>

                                <p>

                                    Active listings:

                                    ${products.filter(
                                        p => p.vendor === v.name
                                    ).length}

                                </p>

                                <button
                                    data-action="vendor"
                                    data-id="${v.name}">

                                    View vendor listings

                                </button>

                            </div>

                        </div>

                    </div>

                </section>

            `).join("")}

            <p>
                All vendor identities and ratings are fictional.
            </p>
        `;
    }

    // ============================================
    // ORDERS
    // ============================================

    function showOrders() {

        get("bb73Content").innerHTML = `

            <section class="bb73-panel">

                <h3>Order history</h3>

                <div class="bb73-panel-content">

                    ${[...account.orders].reverse().map(order => `

                        <div class="bb73-order">

                            <strong>
                                ${escape(order.id)}
                            </strong>

                            <p>
                                ${escape(order.date)}
                            </p>

                            <p class="bb73-success">
                                Completed
                            </p>

                            ${order.items.map(id => `

                                <p>
                                    ${escape(find(id)?.name || id)}
                                </p>

                            `).join("")}

                            <b>
                                ${currency(order.total)}
                            </b>

                        </div>

                    `).join("") || `

                        <p>No orders recorded.</p>

                    `}

                </div>

            </section>
        `;
    }

    // ============================================
    // ACCOUNT
    // ============================================

    function showAccount() {

        get("bb73Content").innerHTML = `

            <section class="bb73-panel">

                <h3>Account information</h3>

                <div class="bb73-panel-content">

                    <p>Username: Anonymous_You</p>

                    <p>Account type: Local simulation</p>

                    <p>
                        Wallet: ${currency(account.balance)}
                    </p>

                    <p>
                        Purchased objects:
                        ${account.inventory.length}
                    </p>

                    <p>
                        Saved listings:
                        ${account.favorites.length}
                    </p>

                    <p>
                        Orders: ${account.orders.length}
                    </p>

                    <hr>

                    <button data-action="inventory">
                        My inventory
                    </button>

                    <button data-action="favorites">
                        Saved listings
                    </button>

                    <button data-action="orders">
                        Order history
                    </button>

                </div>

            </section>

            <section class="bb73-panel">

                <h3>Account settings</h3>

                <div class="bb73-panel-content">

                    <p>

                        Your fictional market account
                        is stored in this browser.

                    </p>

                    <button data-action="reset">
                        Reset virtual market account
                    </button>

                </div>

            </section>
        `;
    }

    function resetAccount() {

        if (!confirm(
            "Reset the fictional market account and purchases?"
        )) return;

        account = {

            balance: 1500,

            cart: [],

            inventory: [],

            orders: [],

            favorites: []
        };

        saveAccount();
        updateHeader();
        showAccount();
    }

    console.log("BLACK BAZAAR CLASSIC V7.3 LOADED");

})();

/* END BLACK BAZAAR CLASSIC V7.3 */

/* ================================================
  
/* ==========================================
   DEEPZERO V7.4 FULL REBUILD
========================================== */

;(function () {

    const old = {
        archives: renderArchives,
        mystery: renderMystery,
        encrypted: renderEncrypted,
        ghost: renderGhost,
        blackmail: renderBlackMail,
        levels: renderLevels
    };

    const $ = id => document.getElementById(id);

    const esc = value => String(value ?? "")
        .replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);

    function load(key, fallback) {
        try {
            return JSON.parse(
                localStorage.getItem(key)
            ) ?? fallback;
        } catch {
            return fallback;
        }
    }

    function save(key, value) {
        try {
            localStorage.setItem(
                key, JSON.stringify(value)
            );
        } catch {}
    }

    function level() {
        return Number(unlockedLevel) || 1;
    }

    function link(name, id) {
        return `<button data-go="${id}">${name}</button>`;
    }

    function action(name, id) {
        return `<button data-action="${id}">${name}</button>`;
    }

    function page(id, title, subtitle, body, handler) {

        screen.innerHTML = `
            <div class="dz74r dz74r-${id}">

                <div class="dz74r-top">
                    <span>zero://${id}</span>
                    <span>LOCAL MIRROR | LEVEL ${level()}</span>
                </div>

                <header class="dz74r-brand">
                    <h1>${title}</h1>
                    <small>${subtitle}</small>
                </header>

                <nav class="dz74r-nav">
                    ${link("Index", "home")}
                    ${link("Directory", "wiki")}
                    ${link("Clearance", "levels")}
                    ${action("Legacy interface", "legacy")}
                </nav>

                ${body}

                <footer class="dz74r-footer" dir="rtl">
                    محاكاة خيالية لأغراض تعليمية وترفيهية فقط.
                    جميع البيانات والاتصالات افتراضية.
                </footer>

            </div>
        `;

        screen.firstElementChild.onclick = event => {

            const btn = event.target.closest("button");

            if (!btn) return;

            if (btn.dataset.go) {
                navigate(btn.dataset.go);
                return;
            }

            if (btn.dataset.action === "legacy") {
                old[id]();
                return;
            }

            if (btn.dataset.action) {
                handler(btn.dataset.action);
            }
        };
    }

    /* ==========================================
       01 — SECRET ARCHIVES
    ========================================== */

    const files = [
        ["001", "Project Zero", 1,
            "CLASSIFIED", "The original experiment was divided into five layers."],
        ["002", "First Transmission", 1,
            "RECOVERED", "44 45 45 50 5A 45 52 4F"],
        ["003", "Ghost Network Incident", 1,
            "CORRUPTED", "Several nodes stopped responding after the incident."],
        ["004", "Room 666 Investigation", 1,
            "RESTRICTED RECORD", "The room was connected to Project Zero."],
        ["005", "Sector 404", 2,
            "RECOVERED", "Identity: NULL. Reference: 404."],
        ["006", "Underground Facility", 3,
            "CLASSIFIED", "Destination: ABYSS. Reference: 000."],
        ["007", "The Abyss Report", 4,
            "CONFIDENTIAL", "Final destination: ZERO POINT."],
        ["008", "Final Experiment", 5,
            "TOP SECRET", "Final recovered record of the fictional experiment."]
    ];

    const archiveLinks = [
        "deadchat", "encrypted", "ghost", "redroom",
        "lostmedia", "terminal", "levels", "level5"
    ];

    let archiveRead = load(
        "deepzeroArchiveRead", []
    );

    if (!Array.isArray(archiveRead)) archiveRead = [];

    function archiveLocked(f) {
        return level() < f[2] ||
            (f[0] === "001" && !projectUnlocked);
    }

    renderArchives = function () {

        page(
            "archives",
            "CENTRAL ARCHIVE DATABASE",
            "DOCUMENT REPOSITORY / PROJECT ZERO",
            `
            <div class="dz74r-archive-tools">
                <input id="r74ArchiveSearch"
                    placeholder="Search file number or title">
                ${action("All records", "all")}
                ${action("Unread records", "unread")}
            </div>

            <div class="dz74r-archive-layout">

                <aside>
                    <h3>REPOSITORIES</h3>
                    ${action("Document index", "all")}
                    ${link("Encrypted files", "encrypted")}
                    ${link("Ghost records", "ghost")}
                    ${link("Investigation", "mystery")}
                    <p>INDEXED FILES: 08</p>
                </aside>

                <main>

                    <div id="r74ArchiveList"></div>

                    <section id="r74Reader">
                        Select a document from the index.
                    </section>

                </main>

            </div>
            `,
            act => {

                if (act === "all" || act === "unread") {
                    showFiles(act === "unread");
                    return;
                }

                if (!act.startsWith("file")) return;

                const f = files.find(
                    file => file[0] === act.slice(4)
                );

                if (!f) return;

                if (archiveLocked(f)) {

                    $("r74Reader").innerHTML = `
                        <h2>ACCESS DENIED</h2>
                        <p>FILE_${f[0]} IS PROTECTED.</p>
                        ${link("Investigate access",
                            f[0] === "001" ? "mystery" : "levels")}
                    `;

                    return;
                }

                const name = "FILE_" + f[0];

                if (!archiveRead.includes(name)) {
                    archiveRead.push(name);
                }

                save("deepzeroArchiveRead", archiveRead);

                $("r74Reader").innerHTML = `
                    <div class="dz74r-paper">
                        <div class="dz74r-stamp">${f[3]}</div>
                        <small>DOCUMENT FILE_${f[0]}</small>
                        <h2>${f[1]}</h2>
                        <hr>
                        <p>Recovered record:</p>
                        <p>${f[4]}</p>
                        <p>
                            SUBJECT:
                            <span class="dz74r-redacted">REDACTED</span>
                        </p>
                        <hr>
                        ${link("Related record",
                            archiveLinks[files.indexOf(f)])}
                    </div>
                `;

                showFiles(false);
            }
        );

        function showFiles(unread) {

            const q = $("r74ArchiveSearch")
                .value.toLowerCase();

            const list = files.filter(f =>
                (f[0] + " " + f[1])
                    .toLowerCase().includes(q) &&
                (!unread ||
                    !archiveRead.includes("FILE_" + f[0]))
            );

            $("r74ArchiveList").innerHTML = `
                <table class="dz74r-table">
                    <thead>
                        <tr>
                            <th>FILE ID</th>
                            <th>DOCUMENT</th>
                            <th>ACCESS</th>
                            <th>LEVEL</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${list.map(f => `
                            <tr>
                                <td>FILE_${f[0]}</td>
                                <td>${action(f[1], "file" + f[0])}</td>
                                <td class="${archiveLocked(f)
                                    ? "r74-danger" : "r74-green"}">
                                    ${archiveLocked(f)
                                        ? "LOCKED" : "AVAILABLE"}
                                </td>
                                <td>0${f[2]}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            `;
        }

        $("r74ArchiveSearch").oninput =
            () => showFiles(false);

        showFiles(false);
    };

    /* ==========================================
       02 — MYSTERY ROOM
    ========================================== */

    const evidence = [
        ["DOCUMENT 001",
            "The original network name is the key."],
        ["UNKNOWN LETTER",
            "Eight characters. No spaces."],
        ["RECOVERED KEY",
            "The last four characters are ZERO."],
        ["ENCRYPTED MESSAGE",
            "44 45 45 50 5A 45 52 4F"],
        ["LOST RECORDING",
            "The first transmission reveals the identity."],
        ["ROOM 666 REPORT",
            "Project Zero is connected to the vault."]
    ];

    let discovered = load(
        "dz74rEvidence", []
    );

    if (!Array.isArray(discovered)) discovered = [];

    renderMystery = function () {

        page(
            "mystery",
            "CASE NO. 000",
            "PRIVATE INVESTIGATION / UNSOLVED",
            `
            <div class="dz74r-case">
                <div class="dz74r-case-photo"></div>

                <div class="dz74r-case-info">
                    <h2>PROJECT ZERO</h2>
                    <p>CASE STATUS: UNSOLVED</p>
                    <p>INVESTIGATOR: UNKNOWN</p>
                    <p id="r74EvidenceCount">
                        Evidence: ${discovered.length}/6
                    </p>
                </div>
            </div>

            <div class="dz74r-evidence-layout">

                <section class="dz74r-board">
                    ${evidence.map((e, i) => `
                        <button data-action="evidence${i}">
                            <span>●</span>
                            <strong>EVIDENCE 0${i + 1}</strong>
                            <p>${e[0]}</p>
                        </button>
                    `).join("")}
                </section>

                <aside id="r74EvidenceReader">
                    <h3>Evidence inspection</h3>
                    Select a recovered object.
                </aside>

            </div>

            <section class="dz74r-vault">

                <h2>RESTRICTED VAULT</h2>

                <p>
                    ${projectUnlocked
                        ? "VAULT UNLOCKED"
                        : "ENTER THE ORIGINAL NETWORK IDENTITY"}
                </p>

                <input id="r74VaultCode"
                    placeholder="ACCESS CODE"
                    autocomplete="off">

                ${action("UNLOCK", "unlock")}

                <p id="r74VaultResult"></p>

                ${link("Signal decoder", "encrypted")}

            </section>
            `,
            act => {

                if (act.startsWith("evidence")) {

                    const i = Number(act.slice(8));

                    if (!evidence[i]) return;

                    if (!discovered.includes(i)) {
                        discovered.push(i);
                    }

                    save("dz74rEvidence", discovered);

                    $("r74EvidenceCount").textContent =
                        "Evidence: " + discovered.length + "/6";

                    $("r74EvidenceReader").innerHTML = `
                        <h3>${evidence[i][0]}</h3>
                        <p>${evidence[i][1]}</p>
                        <small>RECOVERED CASE RECORD</small>
                    `;
                }

                if (act === "unlock") {

                    const code = $("r74VaultCode")
                        .value.trim().toUpperCase();

                    if (code === "DEEPZERO") {

                        projectUnlocked = true;

                        localStorage.setItem(
                            "deepzeroProject", "true"
                        );

                        $("r74VaultResult").textContent =
                            "ACCESS GRANTED. PROJECT ZERO RECOVERED.";

                        if (
                            typeof checkDzAchievements
                                === "function"
                        ) {
                            checkDzAchievements();
                        }

                    } else {

                        $("r74VaultResult").textContent =
                            "INVALID ACCESS CODE.";
                    }
                }
            }
        );
    };

    /* ==========================================
       03 — ENCRYPTED MESSAGES
    ========================================== */

    const signals = [
        ["FIRST TRANSMISSION", "HEX",
            "44 45 45 50 5A 45 52 4F", "DEEPZERO", 1],
        ["MISSING IDENTITY", "BINARY",
            "01001110 01010101 01001100 01001100",
            "NULL", 1],
        ["GHOST SIGNAL", "MORSE",
            "--. .... --- ... -", "GHOST", 1],
        ["SECTOR 404", "BASE64",
            "TlVMTDQwNA==", "NULL404", 1],
        ["THE ABYSS", "HEX",
            "41 42 59 53 53 30 30 30", "ABYSS000", 3],
        ["FINAL DESTINATION", "BASE64",
            "WkVST1BPSU5U", "ZEROPOINT", 4]
    ];

    let solved = load("dz74rSolved", []);

    if (!Array.isArray(solved)) solved = [];

    renderEncrypted = function () {

        let selected = 0;

        page(
            "encrypted",
            "DECRYPTION TERMINAL",
            "EM_RECOVERY_SYSTEM v2.04",
            `
            <div class="dz74r-terminal-layout">

                <aside>
                    <h3>TRANSMISSION INDEX</h3>
                    ${signals.map((s, i) => `
                        <button data-action="signal${i}">
                            [${String(i + 1).padStart(2, "0")}]
                            ${s[0]}
                        </button>
                    `).join("")}
                </aside>

                <main id="r74Signal"></main>

            </div>

            <section class="dz74r-decoder">
                <h3>MANUAL DECODER</h3>

                <select id="r74Format">
                    <option>HEX</option>
                    <option>BINARY</option>
                    <option>BASE64</option>
                    <option>MORSE</option>
                </select>

                <textarea id="r74DecodeInput"
                    placeholder="Paste encoded transmission..."></textarea>

                ${action("EXECUTE DECODER", "decode")}

                <pre id="r74DecodeResult">AWAITING INPUT_</pre>
            </section>
            `,
            act => {

                if (act.startsWith("signal")) {

                    selected = Number(act.slice(6));

                    showSignal();
                }

                if (act === "verify") {

                    const s = signals[selected];

                    if (level() < s[4]) return;

                    const answer = $("r74Answer")
                        .value.trim().toUpperCase();

                    if (answer === s[3]) {

                        if (!solved.includes(selected)) {
                            solved.push(selected);
                        }

                        save("dz74rSolved", solved);

                        $("r74SignalResult").textContent =
                            "VERIFIED: " + s[3];

                    } else {

                        $("r74SignalResult").textContent =
                            "SIGNAL DOES NOT MATCH.";
                    }
                }

                if (act === "decode") {

                    const input = $("r74DecodeInput").value.trim();

                    const format = $("r74Format").value;

                    try {

                        let output = "";

                        if (format === "HEX") {

                            const value = input.replace(/\s/g, "");

                            if (!/^(?:[0-9a-f]{2})+$/i.test(value)) {
                                throw Error();
                            }

                            output = value.match(/../g)
                                .map(v => String.fromCharCode(
                                    parseInt(v, 16)
                                )).join("");
                        }

                        if (format === "BINARY") {

                            const value = input.replace(/\s/g, "");

                            if (!/^(?:[01]{8})+$/.test(value)) {
                                throw Error();
                            }

                            output = value.match(/.{8}/g)
                                .map(v => String.fromCharCode(
                                    parseInt(v, 2)
                                )).join("");
                        }

                        if (format === "BASE64") {
                            output = atob(input);
                        }

                        if (format === "MORSE") {

                            const alphabet =
                                "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

                            const codes =
                                ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----."
                                    .split(" ");

                            output = input.split(/\s+/)
                                .map(v => v === "/"
                                    ? " "
                                    : alphabet[codes.indexOf(v)] || "?")
                                .join("");
                        }

                        $("r74DecodeResult").textContent = output;

                    } catch {

                        $("r74DecodeResult").textContent =
                            "ERROR: INVALID TRANSMISSION";
                    }
                }
            }
        );

        function showSignal() {

            const s = signals[selected];

            if (!s) return;

            $("r74Signal").innerHTML = `
                <h2>${s[0]}</h2>
                <p>FORMAT: ${s[1]}</p>

                ${level() < s[4] ? `
                    <p class="r74-danger">ACCESS RESTRICTED</p>
                    ${link("Clearance directory", "levels")}
                ` : `
                    <pre>${s[2]}</pre>

                    <p>
                        STATUS: ${solved.includes(selected)
                            ? "DECODED" : "UNVERIFIED"}
                    </p>

                    <input id="r74Answer"
                        placeholder="Decoded transmission">

                    ${action("VERIFY", "verify")}

                    <p id="r74SignalResult"></p>
                `}
            `;
        }

        showSignal();
    };

    /* ==========================================
       04 — GHOST NETWORK
    ========================================== */

    const nodes = [
        ["GHOST_CORE", "ONLINE", 1, "Central fictional network index."],
        ["NODE_017", "ONLINE", 1, "Observer account indexed."],
        ["NODE_009", "UNSTABLE", 1, "Recovered signal available."],
        ["NODE_404", "OFFLINE", 1, "Cached identity: NULL. Reference: 404."],
        ["NODE_666", "OFFLINE", 1, "Related record: Room 666."],
        ["NODE_000", "RESTRICTED", 3, "Recovered destination: ABYSS000."]
    ];

    renderGhost = function () {

        page(
            "ghost",
            "GHOST NETWORK",
            "SIMULATED NODE MONITOR / DIAGNOSTICS",
            `
            <div class="dz74r-network-map">

                <svg viewBox="0 0 700 270">
                    <g stroke="#436273"
                        stroke-width="2" stroke-dasharray="5 5">
                        <path d="M350 135 L100 55"/>
                        <path d="M350 135 L100 215"/>
                        <path d="M350 135 L600 55"/>
                        <path d="M350 135 L600 215"/>
                        <path d="M350 135 L350 235"/>
                    </g>

                    ${[
                        [350,135],[100,55],[100,215],
                        [600,55],[600,215],[350,235]
                    ].map((p,i) => `
                        <circle cx="${p[0]}" cy="${p[1]}"
                            r="12"
                            fill="${i < 3 ? "#7aa697" : "#a46b61"}"/>
                        <text x="${p[0]}" y="${p[1]-20}"
                            fill="#b9c6cf"
                            text-anchor="middle"
                            font-size="12">
                            ${nodes[i][0]}
                        </text>
                    `).join("")}
                </svg>

            </div>

            <table class="dz74r-table">
                <thead>
                    <tr>
                        <th>NODE</th>
                        <th>STATUS</th>
                        <th>RECORD</th>
                    </tr>
                </thead>

                <tbody>
                    ${nodes.map((n,i) => `
                        <tr>
                            <td>${n[0]}</td>
                            <td class="${n[1] === "ONLINE"
                                ? "r74-green" : "r74-danger"}">
                                ${n[1]}
                            </td>
                            <td>${action("Inspect", "node"+i)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>

            <pre id="r74NodeRecord">[SYSTEM] Select node to inspect cached data.</pre>
            `,
            act => {

                if (!act.startsWith("node")) return;

                const n = nodes[Number(act.slice(4))];

                if (!n) return;

                $("r74NodeRecord").textContent =
                    level() < n[2]

                    ? "[ERROR] CLEARANCE REQUIRED"

                    : "[NODE] " + n[0] +
                      "\n[STATUS] " + n[1] +
                      "\n[RECORD] " + n[3];
            }
        );
    };

    /* ==========================================
       05 — BLACK MAIL
    ========================================== */

    const messages = [
        ["SYSTEM", "Welcome to DEEPZERO", 1,
            "Your fictional mailbox is ready."],
        ["UNKNOWN_000", "Do not ignore this message", 1,
            "Find me through DEAD CHAT."],
        ["GHOST_09", "Recovered transmission", 1,
            "The original network name can be decoded."],
        ["NULL", "Restricted information", 1,
            "Contact UNKNOWN_000 in DEAD CHAT and say PROJECT ZERO."],
        ["Observer_17", "The missing account", 2,
            "Combine NULL with 404."],
        ["ArchiveKeeper", "Beyond restricted zone", 3,
            "The destination is ABYSS000."],
        ["UNKNOWN_000", "The final destination", 4,
            "The final destination is ZERO POINT."],
        ["SYSTEM", "Final network record", 5,
            "You have reached the final fictional layer."]
    ];

    let mailRead = load("dz74rMailRead", []);
    let mailSent = load("dz74rMailSent", []);

    if (!Array.isArray(mailRead)) mailRead = [];
    if (!Array.isArray(mailSent)) mailSent = [];

    renderBlackMail = function () {

        page(
            "blackmail",
            "Black Mail",
            "Anonymous local mailbox",
            `
            <div class="dz74r-mail-layout">

                <aside>
                    ${action("Compose", "compose")}
                    ${action("Inbox", "inbox")}
                    ${action("Sent", "sent")}
                    ${link("Contacts", "deadchat")}
                    <hr>
                    <p>Anonymous_You</p>
                    <p>Mailbox: Local</p>
                </aside>

                <main id="r74Mailbox"></main>

            </div>
            `,
            act => {

                if (act === "inbox") inbox();

                if (act === "sent") {

                    $("r74Mailbox").innerHTML = `
                        <h3>Sent messages</h3>

                        ${mailSent.map(m => `
                            <article class="dz74r-mail-record">
                                <b>${esc(m.to)}</b>
                                <h4>${esc(m.subject)}</h4>
                                <p>${esc(m.body)}</p>
                            </article>
                        `).join("") || "No sent messages."}
                    `;
                }

                if (act === "compose") {

                    $("r74Mailbox").innerHTML = `
                        <h3>New message</h3>

                        <select id="r74MailTo">
                            ${[
                                "UNKNOWN_000",
                                "GHOST_09",
                                "NULL",
                                "SYSTEM"
                            ].map(n => `<option>${n}</option>`).join("")}
                        </select>

                        <input id="r74MailSubject"
                            placeholder="Subject" maxlength="100">

                        <textarea id="r74MailBody"
                            placeholder="Local message"
                            maxlength="1500"></textarea>

                        ${action("Send locally", "send")}
                    `;
                }

                if (act === "send") {

                    if (!$("r74MailBody").value.trim()) return;

                    mailSent.push({
                        to: $("r74MailTo").value,
                        subject: $("r74MailSubject").value,
                        body: $("r74MailBody").value
                    });

                    save("dz74rMailSent", mailSent);

                    inbox();
                }

                if (act.startsWith("mail")) {

                    const i = Number(act.slice(4));
                    const m = messages[i];

                    if (!m || level() < m[2]) return;

                    if (!mailRead.includes(i)) mailRead.push(i);

                    save("dz74rMailRead", mailRead);

                    $("r74Mailbox").innerHTML = `
                        ${action("Back to inbox", "inbox")}
                        <article class="dz74r-mail-record">
                            <h2>${m[1]}</h2>
                            <p>From: ${m[0]}</p>
                            <p>To: Anonymous_You</p>
                            <hr>
                            <p>${m[3]}</p>
                        </article>

                        ${link("Open Dead Chat", "deadchat")}
                    `;
                }
            }
        );

        function inbox() {

            $("r74Mailbox").innerHTML = `
                <h3>Inbox</h3>

                <table class="dz74r-table">

                    <thead>
                        <tr>
                            <th></th>
                            <th>Sender</th>
                            <th>Subject</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${messages.map((m,i) =>
                            level() >= m[2] ? `
                                <tr>
                                    <td>${mailRead.includes(i)
                                        ? "○" : "●"}</td>
                                    <td>${m[0]}</td>
                                    <td>${action(m[1], "mail"+i)}</td>
                                </tr>
                            ` : ""
                        ).join("")}
                    </tbody>
                </table>
            `;
        }

        inbox();
    };

    /* ==========================================
       06 — NETWORK LEVELS
    ========================================== */

    const layers = [
        ["SURFACE", "", "wiki", "Public simulation directory."],
        ["HIDDEN", "GHOST666", "deadchat", "Contact UNKNOWN_000."],
        ["RESTRICTED", "NULL404", "ghost", "Investigate NODE_404."],
        ["ABYSS", "ABYSS000", "encrypted", "Recover the Abyss transmission."],
        ["ZERO POINT", "ZEROPOINT", "blackmail", "Read the final message."]
    ];

    renderLevels = function () {

        page(
            "levels",
            "RESTRICTED ACCESS GATEWAY",
            "FIVE NETWORK LAYERS / CLEARANCE REQUIRED",
            `
            <div class="dz74r-layer-status">
                CURRENT CLEARANCE: LEVEL 0${level()}
            </div>

            <div class="dz74r-layer-list">

                ${layers.map((l,i) => `

                    <section class="dz74r-layer">

                        <div class="dz74r-layer-number">
                            0${i + 1}
                        </div>

                        <div>
                            <h2>${l[0]}</h2>

                            <p>${l[3]}</p>

                            ${link("Find related record", l[2])}
                        </div>

                        <div class="dz74r-layer-access">

                            ${level() >= i+1

                                ? `
                                    <span class="r74-green">
                                        ACCESS GRANTED
                                    </span>
                                    ${link("Enter layer",
                                        i === 0 ? "home" : "level"+(i+1))}
                                `

                                : level() === i

                                    ? `
                                        <input id="r74Code${i}"
                                            placeholder="Access code"
                                            autocomplete="off">
                                        ${action("Authenticate", "unlock"+i)}
                                    `

                                    : `
                                        <span class="r74-danger">
                                            ACCESS DENIED
                                        </span>
                                    `
                            }

                        </div>
                    </section>

                `).join("")}

            </div>

            <p id="r74AccessResult"></p>
            `,
            act => {

                if (!act.startsWith("unlock")) return;

                const i = Number(act.slice(6));

                if (!layers[i] || level() !== i) return;

                const code = $("r74Code"+i)
                    .value.trim().toUpperCase();

                if (code === layers[i][1]) {

                    unlockedLevel = i + 1;

                    localStorage.setItem(
                        "deepzeroLevel",
                        String(unlockedLevel)
                    );

                    renderLevels();

                    if (
                        typeof checkDzAchievements
                            === "function"
                    ) {
                        checkDzAchievements();
                    }

                } else {

                    $("r74AccessResult").textContent =
                        "AUTHENTICATION FAILED — INVALID CODE.";
                }
            }
        );
    };

    console.log("DEEPZERO V7.4 FULL REBUILD LOADED");

})();

/* END DEEPZERO V7.4 FULL REBUILD */

/* DEEPZERO V7.5 - CLASSIC SECRET ARCHIVES */

;(function () {

    renderArchives = function () {

        saCategory = "ALL";

        screen.innerHTML = `
            <div class="sa-page sa75-page">

                <div class="sa75-top">
                    <span>zero://archives</span>
                    <span>MIRROR 004</span>
                </div>

                <header class="sa75-header">
                    <h1>SECRET ARCHIVES</h1>
                    <p>Restricted document repository</p>
                    <small>
                        Established 2006 |
                        Local fictional database
                    </small>
                </header>

                <div class="sa75-status">
                    SECURITY CLEARANCE: LEVEL 0${unlockedLevel}
                    |
                    ${saDocuments.length} INDEXED RECORDS
                </div>

                <div class="sa75-layout">

                    <aside class="sa75-sidebar">

                        <h3>DIRECTORY</h3>

                        <button onclick="sa75Category('ALL')">
                            All documents
                        </button>

                        <button onclick="sa75Category('CLASSIFIED')">
                            Classified
                        </button>

                        <button onclick="sa75Category('INCIDENTS')">
                            Incidents
                        </button>

                        <button onclick="sa75Category('TRANSMISSIONS')">
                            Transmissions
                        </button>

                        <button onclick="sa75Category('AVAILABLE')">
                            Available documents
                        </button>

                        <h3>PERSONAL RECORDS</h3>

                        <button onclick="saShowBookmarks()">
                            Bookmarks
                        </button>

                        <button onclick="saShowRead()">
                            Read history
                        </button>

                        <h3>RELATED SERVICES</h3>

                        <button onclick="navigate('mystery')">
                            Mystery Room
                        </button>

                        <button onclick="navigate('encrypted')">
                            Encrypted Messages
                        </button>

                        <button onclick="navigate('ghost')">
                            Ghost Network
                        </button>

                        <button onclick="navigate('levels')">
                            Security clearance
                        </button>

                        <button onclick="navigate('home')">
                            Exit archives
                        </button>

                        <div class="sa75-notice">
                            Unauthorized records remain
                            restricted until the required
                            clearance is obtained.
                        </div>

                    </aside>

                    <main id="saContent"></main>

                </div>

                <footer class="sa75-footer">
                    SECRET ARCHIVES / MIRROR 004
                    <p dir="rtl">
                        جميع الوثائق خيالية.
                        الموقع محاكاة تعليمية وترفيهية فقط.
                    </p>
                </footer>

            </div>
        `;

        saShowDirectory();
    };

    window.sa75Category = function (category) {

        saCategory = category;

        saShowDirectory();
    };

    saShowDirectory = function () {

        document.getElementById("saContent").innerHTML = `

            <div class="sa75-search">

                <input id="saSearch"
                    placeholder="Search documents..."
                    autocomplete="off">

                <button id="saSearchBtn">
                    Search
                </button>

            </div>

            <div class="sa75-index">

                <strong>INDEX OF RECOVERED FILES</strong>

                <span id="saFileCount"></span>

            </div>

            <div class="sa75-columns">

                <span>FILE ID</span>
                <span>DOCUMENT</span>
                <span>STATUS</span>
                <span>LEVEL</span>

            </div>

            <div id="saFiles"></div>

            <div class="sa75-summary">
                Category: ${saCategory}
                |
                ${saReadFiles.length} read
                |
                ${saBookmarks.length} bookmarked
            </div>
        `;

        document.getElementById("saSearch")
            .oninput = saRenderFiles;

        document.getElementById("saSearchBtn")
            .onclick = saRenderFiles;

        saRenderFiles();
    };

    saFileRow = function (file) {

        const locked = saLocked(file);

        const status = locked
            ? "RESTRICTED"
            : file.corrupted
                ? "CORRUPTED"
                : "AVAILABLE";

        return `

            <article class="sa75-row">

                <div class="sa75-id">

                    ${file.id}

                    <small>${file.date}</small>

                </div>

                <div class="sa75-title">

                    <button
                        onclick="saOpenFile('${file.id}')">

                        ${file.title}

                    </button>

                    <small>

                        ${file.author}
                        |
                        ${file.category}

                        ${saReadFiles.includes(file.id)
                            ? " | READ" : ""}

                        ${saBookmarks.includes(file.id)
                            ? " | ★" : ""}

                    </small>

                </div>

                <div class="${locked
                    ? "sa75-locked"
                    : "sa75-open"}">

                    ${status}

                </div>

                <div>

                    0${file.level}

                </div>

            </article>

        `;
    };

    console.log("SECRET ARCHIVES V7.5 LOADED");

})();

/* DEEPZERO V7.6 - MYSTERY ROOM */

;(function () {

    renderMystery = function () {

        screen.innerHTML = `

            <div class="mr-page mr76-page">

                <div class="mr76-top">
                    <span>zero://mystery</span>
                    <span>PRIVATE REPOSITORY / 000</span>
                </div>

                <header class="mr76-header">

                    <small>UNKNOWN INVESTIGATION GROUP</small>

                    <h1>THE MYSTERY ROOM</h1>

                    <p>Unsolved cases and recovered evidence.</p>

                </header>

                <nav class="mr76-nav">

                    <button onclick="navigate('home')">
                        Index
                    </button>

                    <button onclick="navigate('archives')">
                        Archives
                    </button>

                    <button onclick="navigate('encrypted')">
                        Decoder
                    </button>

                    <button onclick="navigate('blackmail')">
                        Contact
                    </button>

                    <button onclick="document.getElementById('mrVault').scrollIntoView({behavior:'smooth'})">
                        Restricted vault
                    </button>

                </nav>

                <div class="mr76-warning">
                    RESTRICTED CASE FILE — 000
                </div>

                <div class="mr76-layout">

                    <aside class="mr76-sidebar">

                        <h3>CASE INFORMATION</h3>

                        <p>Case ID: MR_000</p>
                        <p>Subject: PROJECT ZERO</p>
                        <p>Location: UNKNOWN</p>
                        <p>Investigator: UNKNOWN</p>

                        <hr>

                        <p>Recovered evidence:</p>

                        <strong id="mrProgressText">
                            ${mrDiscovered.length}/${mrEvidence.length}
                        </strong>

                        <div class="mr76-progress">

                            <div id="mrProgressBar"
                                style="width:${
                                    mrDiscovered.length /
                                    mrEvidence.length * 100
                                }%">
                            </div>

                        </div>

                        <h3>EVIDENCE DIRECTORY</h3>

                        <div id="mrEvidenceGrid"></div>

                        <h3>RELATED RECORDS</h3>

                        <button onclick="navigate('ghost')">
                            Ghost Network Incident
                        </button>

                        <button onclick="navigate('redroom')">
                            Room 666 Report
                        </button>

                        <button onclick="navigate('market')">
                            Recovered objects
                        </button>

                        <button onclick="navigate('lostmedia')">
                            Lost recordings
                        </button>

                    </aside>

                    <main class="mr76-main">

                        <section class="mr76-panel">

                            <h3>
                                RECOVERED LOCATION PHOTOGRAPHS
                            </h3>

                            <div class="mr-scene" id="mrScene">

                                <div class="mr76-photo-label">
                                    LOCATION_000
                                    <br>
                                    SOURCE: UNKNOWN
                                </div>

                                ${
                                    typeof mrPrevScene === "function" &&
                                    typeof mrNextScene === "function"
                                    ? `
                                        <button
                                            class="mr76-prev"
                                            onclick="mrPrevScene()">
                                            &lt;
                                        </button>

                                        <button
                                            class="mr76-next"
                                            onclick="mrNextScene()">
                                            &gt;
                                        </button>
                                    `
                                    : ""
                                }

                            </div>

                            <div class="mr76-caption">

                                Recovered photographs /
                                Original source unidentified

                            </div>

                        </section>

                        <section class="mr76-panel">

                            <h3>DOCUMENT VIEWER</h3>

                            <div id="mrEvidenceReader">

                                <article class="mr76-paper">

                                    <small>
                                        INVESTIGATION FILE 000
                                    </small>

                                    <h2>PROJECT ZERO</h2>

                                    <hr>

                                    <p>
                                        The investigation remains open.
                                    </p>

                                    <p>
                                        Six pieces of evidence have been
                                        recovered from the fictional
                                        network.
                                    </p>

                                    <p>
                                        Select a record from the
                                        evidence directory to inspect
                                        its contents.
                                    </p>

                                    <div class="mr76-stamp">
                                        CONFIDENTIAL
                                    </div>

                                </article>

                            </div>

                        </section>

                        <section class="mr76-panel">

                            <h3>RESTRICTED STORAGE / VAULT_000</h3>

                            <div id="mrVault"></div>

                        </section>

                    </main>

                </div>

                <footer class="mr76-footer">

                    MYSTERY ROOM / CASE 000

                    <p dir="rtl">
                        جميع التحقيقات والوثائق والتصاور المعروضة
                        جزء من محاكاة خيالية.
                    </p>

                </footer>

            </div>
        `;

        mrRenderEvidence();

        mrRenderVault();

        if (typeof mrStartSceneSlider === "function") {
            mrStartSceneSlider();
        }
    };


    /* ORIGINAL EVIDENCE - NEW DIRECTORY */

    mrRenderEvidence = function () {

        const grid =
            document.getElementById("mrEvidenceGrid");

        if (!grid) return;

        grid.innerHTML = mrEvidence.map(item => `

            <button class="mr76-evidence"
                onclick="mrOpenEvidence(${item.id})">

                <small>
                    FILE_00${item.id}
                </small>

                <strong>
                    ${item.name}
                </strong>

                <span class="${
                    mrDiscovered.includes(item.id)
                        ? "mr76-found" : "mr76-unread"
                }">

                    ${
                        mrDiscovered.includes(item.id)
                            ? "[EXAMINED]"
                            : "[UNREAD]"
                    }

                </span>

            </button>

        `).join("");
    };


    /* DOCUMENT READER */

    mrOpenEvidence = function (id) {

        const item = mrEvidence.find(
            evidence => evidence.id === id
        );

        const reader =
            document.getElementById("mrEvidenceReader");

        if (!item || !reader) return;

        if (!mrDiscovered.includes(id)) {

            mrDiscovered.push(id);

            mrSave();

            mrRenderEvidence();

            mrUpdateProgress();
        }

        reader.innerHTML = `

            <article class="mr76-paper">

                <small>
                    FILE_00${item.id} / RECOVERED RECORD
                </small>

                <h2>${item.name}</h2>

                <p class="mr76-document-type">
                    ${item.type}
                </p>

                <hr>

                <div class="mr76-document-text">
                    ${dzRealEscape(item.content)}
                </div>

                <hr>

                <div class="mr76-stamp">
                    RECOVERED
                </div>

            </article>

            <div class="mr76-document-actions">

                <button onclick="mrShowHint(${id})">
                    Reveal hint
                </button>

                <button onclick="navigate('${item.link}')">
                    ${item.linkName}
                </button>

                <div id="mrHintText"></div>

            </div>
        `;
    };

    console.log("MYSTERY ROOM V7.6 LOADED");

})();

/* END MYSTERY ROOM V7.6 */

/* DEEPZERO V7.7 - ENCRYPTED MESSAGES */

;(function () {

    const api = window.dz77API;

    if (!api) {
        console.warn("V7.7: Decoder API not found.");
        return;
    }

    renderEncrypted = function () {

        screen.innerHTML = `

            <div class="em-page em77-page">

                <div class="em77-top">
                    <span>zero://encrypted</span>
                    <span>SESSION ACTIVE</span>
                </div>

                <header class="em77-header">

                    <pre class="em77-logo">[ 01001101 ]</pre>

                    <div>

                        <small>
                            UNKNOWN SIGNAL RECOVERY SERVICE
                        </small>

                        <h1>ENCRYPTED MESSAGES</h1>

                        <p>
                            Transmission Decoder v2.07
                        </p>

                    </div>

                </header>

                <div class="em77-status">

                    [OK] Local decoder initialized
                    <br>
                    [OK] ${api.messages.length} transmissions indexed
                    <br>
                    [OK] Clearance level: 0${unlockedLevel}

                </div>

                <div class="em77-layout">

                    <aside class="em77-sidebar">

                        <h3>TRANSMISSION DIRECTORY</h3>

                        <div id="em77Signals"></div>

                        <h3>DECODING UTILITIES</h3>

                        <button data-em77="directory">
                            > Transmission index
                        </button>

                        <button data-em77="decoder">
                            > Universal decoder
                        </button>

                        <div class="em77-formats">

                            SUPPORTED FORMATS
                            <br><br>

                            [01] HEXADECIMAL
                            <br>
                            [02] BINARY
                            <br>
                            [03] MORSE
                            <br>
                            [04] BASE64

                        </div>

                        <h3>RELATED DESTINATIONS</h3>

                        <button onclick="navigate('archives')">
                            > Secret Archives
                        </button>

                        <button onclick="navigate('ghost')">
                            > Ghost Network
                        </button>

                        <button onclick="navigate('levels')">
                            > Network clearance
                        </button>

                        <button onclick="navigate('home')">
                            > Disconnect
                        </button>

                    </aside>

                    <main class="em77-workspace">

                        <div class="em77-window-bar">

                            <span>signal_recovery.exe</span>

                            <span>[ LOCAL TERMINAL ]</span>

                        </div>

                        <div id="emContent"></div>

                    </main>

                </div>

                <footer class="em77-footer">

                    END OF TRANSMISSION_

                    <p dir="rtl">
                        نظام خيالي لفك ترميز الرسائل.
                        جميع العمليات تتم محليًا داخل المتصفح.
                    </p>

                </footer>

            </div>
        `;

        const root =
            screen.querySelector(".em77-page");

        function refreshDirectory() {

            const directory =
                document.getElementById("em77Signals");

            if (!directory) return;

            directory.innerHTML = api.messages.map(m => {

                const locked =
                    unlockedLevel < (m.level || 1);

                const decoded = api.isSolved(m.id);

                return `

                    <button
                        class="em77-signal"
                        data-signal="${m.id}">

                        <small>

                            TRANSMISSION_00${m.id}

                        </small>

                        <strong>

                            ${dzRealEscape(m.title)}

                        </strong>

                        <span class="${
                            locked
                                ? "em77-locked"
                                : decoded
                                    ? "em77-decoded"
                                    : "em77-pending"
                        }">

                            ${
                                locked
                                    ? "[RESTRICTED]"
                                    : decoded
                                        ? "[DECODED]"
                                        : "[ENCRYPTED]"
                            }

                            ${dzRealEscape(m.type)}

                        </span>

                    </button>

                `;

            }).join("");
        }

        root.addEventListener("click", event => {

            const btn = event.target.closest("button");

            if (!btn) return;

            if (btn.dataset.signal !== undefined) {

                api.openMessage(
                    Number(btn.dataset.signal)
                );

            } else if (
                btn.dataset.em77 === "directory"
            ) {

                api.renderDirectory();

            } else if (
                btn.dataset.em77 === "decoder"
            ) {

                api.renderDecoder();
            }

            if (
                btn.id === "emVerify" ||
                btn.id === "emAutoDecode"
            ) {
                refreshDirectory();
            }
        });

        root.addEventListener("keydown", event => {

            if (
                event.key === "Enter" &&
                event.target.id === "emAnswer"
            ) {
                refreshDirectory();
            }
        });

        refreshDirectory();

        api.renderDirectory();
    };

    console.log(
        "DEEPZERO V7.7 - DECODER LOADED"
    );

})();

/* END ENCRYPTED MESSAGES V7.7 */

/* DEEPZERO V7.8 - GHOST NETWORK */

;(function () {

    const api = window.dz78Ghost;

    if (!api) {
        console.warn("GHOST NETWORK API NOT FOUND");
        return;
    }

    renderGhost = function () {

        // Initialize original network functions and timers.

        api.render();

        const root = screen.querySelector(".gn-page");

        if (!root) return;

        root.classList.add("gn78-page");

        const header = root.querySelector(".gn-header");
        const nav = root.querySelector(".gn-nav");
        const content = root.querySelector("#gnContent");
        const log = root.querySelector(".gn-log-section");
        const footer = root.querySelector(".gn-footer");

        header.innerHTML = `

            <div class="gn78-brand">

                <div class="gn78-logo">◎</div>

                <div>

                    <small>
                        NETWORK ADMINISTRATION SYSTEM
                    </small>

                    <h1>GHOST NETWORK</h1>

                    <p>
                        GN-000 / Abandoned Infrastructure
                    </p>

                </div>

            </div>

            <div class="gn78-session">

                <strong>● LOCAL SESSION</strong>

                <small>
                    CLEARANCE: LEVEL 0${unlockedLevel}
                </small>

            </div>
        `;

        const top = document.createElement("div");

        top.className = "gn78-top";

        top.innerHTML = `
            <span>zero://ghost</span>
            <span>GHOST_CORE / MIRROR 007</span>
        `;

        root.prepend(top);

        const layout = document.createElement("div");

        layout.className = "gn78-layout";

        const sidebar = document.createElement("aside");

        sidebar.className = "gn78-sidebar";

        sidebar.innerHTML = `

            <h3>NETWORK ADMINISTRATION</h3>

            <div id="gn78Navigation"></div>

            <h3>NODE DIRECTORY</h3>

            <div id="gn78Nodes"></div>

            <h3>SYSTEM INFORMATION</h3>

            <div class="gn78-system-info">

                <p>HOST: GHOST_CORE</p>
                <p>PROTOCOL: DZ_INTERNAL</p>
                <p>NETWORK: LOCAL</p>
                <p>NODES: ${api.nodes.length}</p>

            </div>

            <h3>RELATED SERVICES</h3>

            <button onclick="navigate('encrypted')">
                Signal decoder
            </button>

            <button onclick="navigate('lostmedia')">
                Cached recordings
            </button>

            <button onclick="navigate('zerocam')">
                Surveillance network
            </button>

            <button onclick="navigate('levels')">
                Security clearance
            </button>

        `;

        const workspace = document.createElement("main");

        workspace.className = "gn78-workspace";

        workspace.innerHTML = `

            <div class="gn78-window-bar">

                <span>ghost_monitor.exe</span>

                <span>SESSION_000</span>

            </div>
        `;

        // Move original elements without destroying handlers.

        sidebar.querySelector("#gn78Navigation")
            .appendChild(nav);

        workspace.append(content, log);

        layout.append(sidebar, workspace);

        root.insertBefore(layout, footer);

        const directory =
            sidebar.querySelector("#gn78Nodes");

        api.nodes.forEach(node => {

            const locked =
                unlockedLevel < node.level;

            const btn = document.createElement("button");

            btn.className = "gn78-node";

            const state = locked
                ? "RESTRICTED"
                : node.status;

            btn.innerHTML = `

                <strong>${node.id}</strong>

                <span class="gn78-state-${state.toLowerCase()}">

                    ● ${state}

                </span>

                <small>

                    ${
                        locked
                            ? "CLEARANCE REQUIRED"
                            : "SIGNAL: " + node.signal + "%"
                    }

                </small>

            `;

            btn.onclick = () => {

                api.openNode(node.id);

                directory.querySelectorAll(".gn78-node")
                    .forEach(b => {
                        b.classList.remove("gn78-active");
                    });

                btn.classList.add("gn78-active");
            };

            directory.appendChild(btn);

        });

        footer.innerHTML = `

            GHOST NETWORK / ADMINISTRATION SYSTEM V7.8

            <p dir="rtl">

                جميع السيرفرات والاتصالات والملفات خيالية.
                لا يوجد فحص لشبكات حقيقية.

            </p>
        `;

    };

    console.log("GHOST NETWORK V7.8 LOADED");

})();

/* END GHOST NETWORK V7.8 */

/* DEEPZERO V8.0 - RED ROOM 666 */

;(function () {

    const originalRedRoom = renderRedRoom;

    renderRedRoom = function () {

        originalRedRoom();

        const root = screen.querySelector(".real-redroom");

        if (!root) return;

        root.classList.add("rr80-page");

        const header = root.querySelector(".rr-header");
        const video = root.querySelector("#rrVideo");
        const controls = root.querySelector(".rr-controls");
        const description = root.querySelector(".rr-description");
        const chat = root.querySelector(".rr-chat");
        const room = root.querySelector(".rr-room");

        const top = document.createElement("div");

        top.className = "rr80-top";

        top.innerHTML = `
            <span>zero://redroom/666</span>
            <span>RESTRICTED CHANNEL</span>
        `;

        root.prepend(top);

        header.innerHTML = `

            <div class="rr80-brand">

                <div class="rr80-logo">666</div>

                <div>

                    <small>UNKNOWN BROADCAST SERVICE</small>

                    <h1>RED ROOM</h1>

                    <p>CHANNEL 666 — THE EMPTY ROOM</p>

                </div>

            </div>

            <div class="rr80-live">

                ● SIMULATED LIVE

                <small>LOCAL TRANSMISSION</small>

            </div>
        `;

        const nav = document.createElement("nav");

        nav.className = "rr80-nav";

        nav.innerHTML = `

            <button onclick="navigate('home')">
                Index
            </button>

            <button onclick="navigate('zerocam')">
                Camera network
            </button>

            <button onclick="navigate('archives')">
                Archives
            </button>

            <button onclick="navigate('ghost')">
                Signal source
            </button>

        `;

        header.after(nav);

        const monitorBar = document.createElement("div");

        monitorBar.className = "rr80-monitor-bar";

        monitorBar.innerHTML = `

            <span>CHANNEL_666 / CAM_000</span>

            <span>640 × 480 / SIMULATION</span>

        `;

        video.before(monitorBar);

        const monitorInfo = document.createElement("div");

        monitorInfo.className = "rr80-monitor-info";

        monitorInfo.innerHTML = `

            <span>SOURCE: UNKNOWN</span>

            <span>MODE: ARCHIVED FEED</span>

        `;

        video.after(monitorInfo);


        /* OPTIONAL PHOTOGRAPH */

        const photo = new Image();

        photo.onload = () => {

            if (!room.isConnected) return;

            room.style.backgroundImage =
                'url("./assets/redroom/room666.jpg")';

            room.classList.add("rr80-photo-room");
        };

        photo.src = "./assets/redroom/room666.jpg";


        /* MONITOR CONTROLS */

        const night = document.createElement("button");

        night.textContent = "NIGHT VISION";

        night.onclick = () => {

            const active = video.classList.toggle(
                "rr80-night"
            );

            night.textContent = active
                ? "NORMAL VISION"
                : "NIGHT VISION";
        };

        const fullscreen = document.createElement("button");

        fullscreen.textContent = "FULLSCREEN";

        fullscreen.onclick = async () => {

            try {

                if (document.fullscreenElement) {

                    await document.exitFullscreen();

                } else if (video.requestFullscreen) {

                    await video.requestFullscreen();

                }

            } catch (error) {

                console.warn("Fullscreen unavailable");

            }
        };

        controls.append(night, fullscreen);


        /* CHANNEL INFORMATION */

        description.innerHTML = `

            <div class="rr80-section-title">

                BROADCAST INFORMATION

            </div>

            <h2>THE EMPTY ROOM</h2>

            <p>

                A fictional surveillance recording
                recovered from an abandoned facility.

                The original source remains unidentified.

            </p>

            <div class="rr80-data">

                <div>
                    <span>Broadcast ID</span>
                    <strong>000666</strong>
                </div>

                <div>
                    <span>Camera</span>
                    <strong>CAM_666</strong>
                </div>

                <div>
                    <span>Location</span>
                    <strong>UNKNOWN</strong>
                </div>

                <div>
                    <span>Connection</span>
                    <strong>LOCAL SIMULATION</strong>
                </div>

                <div>
                    <span>Archive status</span>
                    <strong>PARTIALLY RECOVERED</strong>
                </div>

            </div>

            <div class="rr80-related">

                <button onclick="navigate('archives')">
                    Open investigation report
                </button>

                <button onclick="navigate('mystery')">
                    Investigate Room 666
                </button>

            </div>
        `;

        chat.querySelector(".rr-chat-header").innerHTML = `

            <strong>CHANNEL 666 / CHAT LOG</strong>

            <small>READ ONLY — SCRIPTED USERS</small>

        `;

        chat.querySelector(".rr-chat-bottom").innerHTML = `

            <span>Guest_Anonymous</span>

            <p>Archived fictional conversation.</p>

            <span>● READ-ONLY MODE</span>

        `;

    };

    console.log("RED ROOM V8.0 LOADED");

})();

/* END RED ROOM V8.0 */

/* DEEPZERO V8.1 - CYBER KNOWLEDGE */

;(function () {

    const articles = [

        {
            id: 1,
            category: "INTERNET",
            title: "Surface Web",
            summary: "Understanding the visible Internet.",
            body: `The Surface Web contains public websites that can generally be indexed by ordinary search engines.

Examples include public news websites, blogs, online stores and public educational resources.

It is the part of the Web most people use every day.`
        },

        {
            id: 2,
            category: "INTERNET",
            title: "Deep Web",
            summary: "Information outside public search indexes.",
            body: `The Deep Web refers to web content that is not indexed by ordinary search engines.

Examples include:

- Private email accounts
- Banking dashboards
- Private databases
- Medical portals
- Subscription services

The Deep Web is not inherently illegal or dangerous. Many ordinary online services belong to it.`
        },

        {
            id: 3,
            category: "INTERNET",
            title: "Dark Web",
            summary: "Specialized networks, facts and myths.",
            body: `The Dark Web is a subset of the Deep Web that is accessible through specialized networks.

These networks can support legitimate privacy needs, journalism and freedom of expression.

They can also be misused for illegal activities.

Anonymity does not guarantee safety, and online claims should not automatically be trusted.`
        },

        {
            id: 4,
            category: "PRIVACY",
            title: "Digital Privacy",
            summary: "Protecting personal information.",
            body: `Digital privacy concerns the collection, use and protection of personal information.

Good privacy practices include:

- Reviewing application permissions
- Limiting unnecessary personal information
- Using strong and unique passwords
- Enabling multi-factor authentication
- Keeping software updated

Privacy and anonymity are related concepts, but they are not identical.`
        },

        {
            id: 5,
            category: "PRIVACY",
            title: "Digital Footprints",
            summary: "The information we leave behind.",
            body: `A digital footprint is the collection of information associated with your online activity.

Examples include public posts, account information, browsing activity and interactions with online services.

Think carefully before publishing personal information.

Information shared online can remain accessible long after its original publication.`
        },

        {
            id: 6,
            category: "SECURITY",
            title: "Phishing",
            summary: "Recognizing deceptive messages.",
            body: `Phishing is a form of deception designed to obtain sensitive information or encourage unsafe actions.

Common warning signs include:

- Unexpected attachments
- Suspicious website addresses
- Urgent requests for passwords
- Impersonation of trusted organizations
- Unusual payment requests

Verify suspicious messages through a trusted independent channel.`
        },

        {
            id: 7,
            category: "SECURITY",
            title: "Malware",
            summary: "Understanding malicious software.",
            body: `Malware is software designed to cause harm, steal information or perform unauthorized actions.

Common categories include viruses, trojans, spyware and ransomware.

Avoid unknown downloads, keep security software updated and maintain backups of important files.

Never execute suspicious files simply to discover what they contain.`
        },

        {
            id: 8,
            category: "SECURITY",
            title: "Password Security",
            summary: "Protecting digital accounts.",
            body: `Strong passwords should be long, unique and difficult to guess.

Reusing passwords across multiple services increases the risk of account compromise.

A trusted password manager can help generate and store unique passwords.

Multi-factor authentication provides an additional layer of protection.`
        },

        {
            id: 9,
            category: "CRYPTOGRAPHY",
            title: "Encryption",
            summary: "How information can be protected.",
            body: `Encryption transforms readable information into a protected form using cryptographic algorithms and keys.

It helps protect information stored on devices and transmitted between systems.

Modern encryption is used in messaging, banking, online shopping and many other services.

Encryption should not be confused with simple text encoding.`
        },

        {
            id: 10,
            category: "CRYPTOGRAPHY",
            title: "Encoding Formats",
            summary: "HEX, Binary, Morse and Base64.",
            body: `Encoding changes the representation of information.

Binary represents data using zeros and ones.

Hexadecimal represents values using sixteen symbols.

Base64 represents binary data using printable characters.

Morse code represents characters using sequences of signals.

These formats are not secure encryption methods.`,
            link: "encrypted",
            linkName: "Open educational decoder"
        },

        {
            id: 11,
            category: "SECURITY",
            title: "Social Engineering",
            summary: "Recognizing psychological manipulation.",
            body: `Social engineering attempts to manipulate people into revealing information or taking unsafe actions.

It often exploits trust, urgency, authority or curiosity.

Always verify unexpected requests, especially when they involve money, account access or confidential information.`
        },

        {
            id: 12,
            category: "DEEPZERO",
            title: "About DEEPZERO",
            summary: "Understanding this fictional simulation.",
            body: `DEEPZERO is an interactive fictional hidden-network simulator.

It was created for educational and entertainment purposes.

All accounts, markets, cameras, messages, investigations and network connections are simulated.

The project does not connect to the real Dark Web.

Its purpose is to combine exploration, mystery, interactive storytelling and cybersecurity awareness.`,
            link: "home",
            linkName: "Return to DEEPZERO"
        }

    ];

    const categories = [

        "ALL",
        "INTERNET",
        "PRIVACY",
        "SECURITY",
        "CRYPTOGRAPHY",
        "DEEPZERO"

    ];

    let category = "ALL";

    let read = [];

    try {

        const saved = JSON.parse(
            localStorage.getItem("dz81KnowledgeRead") || "[]"
        );

        if (Array.isArray(saved)) {
            read = saved;
        }

    } catch (error) {}


    renderKnowledge = function () {

        category = "ALL";

        screen.innerHTML = `

            <div class="ck81-page">

                <div class="ck81-top">

                    <span>zero://knowledge</span>
                    <span>PUBLIC MIRROR / 001</span>

                </div>

                <header class="ck81-header">

                    <div class="ck81-logo">▤</div>

                    <div>

                        <h1>CYBER KNOWLEDGE</h1>

                        <p>
                            The Independent Digital Encyclopedia
                        </p>

                        <small>
                            FREE INFORMATION / EDUCATIONAL DATABASE
                        </small>

                    </div>

                </header>

                <nav class="ck81-nav">

                    <button id="ck81Index">Main index</button>

                    <button id="ck81History">Reading history</button>

                    <button onclick="navigate('encrypted')">
                        Decoder
                    </button>

                    <button onclick="navigate('home')">
                        Return to network
                    </button>

                </nav>

                <div class="ck81-layout">

                    <aside class="ck81-sidebar">

                        <h3>KNOWLEDGE DIRECTORY</h3>

                        <div id="ck81Categories"></div>

                        <h3>DATABASE INFORMATION</h3>

                        <div class="ck81-info">

                            <p>Articles: ${articles.length}</p>

                            <p>
                                Read:
                                <span id="ck81ReadCount">
                                    ${read.length}
                                </span>
                            </p>

                            <p>Access: PUBLIC</p>

                            <p>Mode: LOCAL</p>

                        </div>

                        <h3>RELATED SERVICES</h3>

                        <button onclick="navigate('wiki')">
                            Hidden Wiki
                        </button>

                        <button onclick="navigate('archives')">
                            Secret Archives
                        </button>

                        <button onclick="navigate('terminal')">
                            Dark Terminal
                        </button>

                    </aside>

                    <main id="ck81Content"></main>

                </div>

                <footer class="ck81-footer">

                    CYBER KNOWLEDGE / EDUCATIONAL DATABASE

                    <p dir="rtl">
                        موسوعة تعليمية داخل محاكاة خيالية.
                        الموقع غير مرتبط بالدارك ويب الحقيقي.
                    </p>

                </footer>

            </div>
        `;

        const menu = document.getElementById(
            "ck81Categories"
        );

        categories.forEach(name => {

            const button = document.createElement("button");

            button.textContent = name === "ALL"
                ? "All articles"
                : name;

            button.onclick = () => {

                category = name;

                showIndex();

            };

            menu.appendChild(button);

        });

        document.getElementById("ck81Index")
            .onclick = () => {

                category = "ALL";

                showIndex();

            };

        document.getElementById("ck81History")
            .onclick = showHistory;

        showIndex();
    };


    function showIndex() {

        const content = document.getElementById(
            "ck81Content"
        );

        content.innerHTML = `

            <div class="ck81-search">

                <input id="ck81Search"
                    placeholder="Search encyclopedia..."
                    autocomplete="off">

                <button id="ck81SearchButton">
                    Search
                </button>

            </div>

            ${
                category === "ALL"
                    ? internetDiagram()
                    : ""
            }

            <div class="ck81-section-title">

                ${category === "ALL"
                    ? "ARTICLE DIRECTORY"
                    : category}

            </div>

            <div id="ck81Results"></div>

        `;

        document.getElementById("ck81Search")
            .oninput = showResults;

        document.getElementById("ck81SearchButton")
            .onclick = showResults;

        showResults();
    }


    function internetDiagram() {

        return `

            <section class="ck81-feature">

                <h2>Understanding the Internet</h2>

                <div class="ck81-diagram">

                    <svg viewBox="0 0 600 300"
                        role="img"
                        aria-label="Illustration of web layers">

                        <rect width="600" height="300"
                            fill="#10232e"/>

                        <rect width="600" height="80"
                            fill="#293b42"/>

                        <path
                            d="M0 80 H600"
                            stroke="#8aadb8"
                            stroke-width="2"/>

                        <path
                            d="M230 80 L290 10 L350 80 Z"
                            fill="#cfdee3"/>

                        <path
                            d="M230 80 L170 150 L210 220
                               L300 285 L410 155 L350 80 Z"
                            fill="#638695"/>

                        <path
                            d="M210 220 L300 285 L350 220 Z"
                            fill="#293f50"/>

                        <g fill="#bfd0d8"
                            font-family="monospace"
                            font-size="16">

                            <text x="20" y="40">
                                SURFACE WEB
                            </text>

                            <text x="20" y="145">
                                DEEP WEB
                            </text>

                            <text x="400" y="245">
                                DARK WEB
                            </text>

                        </g>

                        <path
                            d="M390 240 H325"
                            stroke="#9db4be"
                            fill="none"/>

                    </svg>

                </div>

                <p>
                    A conceptual illustration of different
                    types of web content.
                    Not a measurement of their actual sizes.
                </p>

            </section>
        `;
    }


    function showResults() {

        const query = document.getElementById(
            "ck81Search"
        ).value.trim().toLowerCase();

        const results = articles.filter(article => {

            return (

                category === "ALL" ||
                category === article.category

            ) && (

                article.title + " " +
                article.summary + " " +
                article.body

            ).toLowerCase().includes(query);

        });

        renderRows(
            document.getElementById("ck81Results"),
            results
        );
    }


    function renderRows(container, list) {

        container.innerHTML = `

            <div class="ck81-count">

                ${list.length} ARTICLES FOUND

            </div>

            ${list.map(article => `

                <article class="ck81-row">

                    <span class="ck81-file-icon">▤</span>

                    <div>

                        <button data-ck81-id="${article.id}">

                            ${article.title}

                        </button>

                        <p>${article.summary}</p>

                        <small>
                            ${article.category}
                            |
                            ${read.includes(article.id)
                                ? "READ" : "UNREAD"}
                        </small>

                    </div>

                </article>

            `).join("") || `

                <p class="ck81-empty">
                    No matching articles found.
                </p>

            `}

        `;

        container.querySelectorAll("[data-ck81-id]")
            .forEach(button => {

                button.onclick = () => {

                    openArticle(
                        Number(button.dataset.ck81Id)
                    );

                };

            });
    }


    function openArticle(id) {

        const article = articles.find(
            item => item.id === id
        );

        if (!article) return;

        if (!read.includes(id)) {

            read.push(id);

            try {

                localStorage.setItem(
                    "dz81KnowledgeRead",
                    JSON.stringify(read)
                );

            } catch (error) {}

        }

        document.getElementById("ck81ReadCount")
            .textContent = read.length;

        document.getElementById("ck81Content")
            .innerHTML = `

                <button class="ck81-back"
                    id="ck81Back">

                    ← Back to article directory

                </button>

                <article class="ck81-article">

                    <small>

                        ARTICLE_00${article.id}
                        /
                        ${article.category}

                    </small>

                    <h1>${article.title}</h1>

                    <p class="ck81-subtitle">

                        ${article.summary}

                    </p>

                    <hr>

                    <div class="ck81-body"
                        id="ck81ArticleBody"></div>

                    ${
                        article.link
                            ? `
                                <button onclick="navigate('${article.link}')">

                                    ${article.linkName}

                                </button>
                            `
                            : ""
                    }

                    <div class="ck81-end">

                        END OF ARTICLE

                    </div>

                </article>
            `;

        document.getElementById("ck81ArticleBody")
            .textContent = article.body;

        document.getElementById("ck81Back")
            .onclick = showIndex;
    }


    function showHistory() {

        const content = document.getElementById(
            "ck81Content"
        );

        content.innerHTML = `

            <div class="ck81-section-title">

                READING HISTORY

            </div>

            <div id="ck81HistoryList"></div>
        `;

        renderRows(

            document.getElementById("ck81HistoryList"),

            [...read].reverse()
                .map(id =>
                    articles.find(article =>
                        article.id === id
                    )
                )
                .filter(Boolean)

        );
    }

    console.log("CYBER KNOWLEDGE V8.1 LOADED");

})();

/* END CYBER KNOWLEDGE V8.1 */

/* DEEPZERO V8.2 - THE MASONIC FILES */

;(function () {

    const records = [

        {
            title: "The Origins",
            arTitle: "نشأة الماسونية",
            date: "1717",
            level: 1,

            en: `THE ORIGINS OF FREEMASONRY

Freemasonry developed from traditions associated
with European stonemasons.

Its precise origins remain debated.

On 24 June 1717, four London lodges formed
the first modern Grand Lodge.

In 1723, James Anderson published a book
of constitutions describing its organization.

Freemasonry subsequently spread throughout
Europe and other parts of the world.`,

            ar: `نشأة الماسونية

ترتبط جذور الماسونية بتقاليد جماعات
البنائين في أوروبا.

ولا تزال أصولها الدقيقة موضوع نقاش تاريخي.

في 24 يونيو 1717، اجتمعت أربعة محافل
في لندن وأسست أول محفل ماسوني كبير حديث.

وفي سنة 1723 نشر جيمس أندرسون كتابا
يتناول دستورها وتنظيمها.

ثم انتشرت الماسونية في أوروبا
ومناطق أخرى من العالم.`,

            source: "https://www.ugle.org.uk/discover-freemasonry/history-freemasonry"
        },

        {
            title: "The Symbols",
            arTitle: "الرموز الماسونية",
            date: "REFERENCE",
            level: 1,

            en: `SYMBOLIC LANGUAGE

Freemasonry uses symbols inspired by
traditional building instruments.

The square is commonly associated with
moral conduct.

The compass represents self-restraint
and personal discipline.

The meaning of symbols may differ
between Masonic traditions.

A symbol alone is not proof of membership
or involvement in a secret conspiracy.`,

            ar: `لغة الرموز

تستخدم الماسونية رموزا مستوحاة
من أدوات البناء التقليدية.

ترتبط الزاوية القائمة بالسلوك الأخلاقي،
ويرتبط الفرجار بضبط النفس والانضباط.

وقد تختلف معاني الرموز بين التقاليد الماسونية.

وجود رمز معين لا يثبت وحده الانتماء
إلى الماسونية أو المشاركة في مؤامرة.`,

            source: "https://www.history.com/articles/freemason-symbols-hidden"
        },

        {
            title: "The Hierarchy",
            arTitle: "الدرجات والتنظيم",
            date: "REFERENCE",
            level: 1,

            en: `THE ORGANIZATIONAL STRUCTURE

Freemasonry is organized through lodges
and different governing bodies.

Three traditional Craft degrees are:

01 - Entered Apprentice
02 - Fellow Craft
03 - Master Mason

Additional degrees exist in some rites,
including the Scottish Rite.

These degrees do not establish a single
worldwide political chain of command.`,

            ar: `الهيكل التنظيمي

تتكون الماسونية من محافل وهيئات
تنظيمية مختلفة.

الدرجات الأساسية التقليدية هي:

01 - المتدرب
02 - الرفيق
03 - الأستاذ الماسوني

توجد درجات إضافية في بعض الأنظمة،
منها الطقس الاسكتلندي.

ولا تعني هذه الدرجات وجود قيادة سياسية
موحدة تتحكم في جميع المحافل حول العالم.`,

            source: "https://www.nationalgeographic.com/history/article/freemasons-history-conspiracy-secret"
        },

        {
            title: "Activities and Rituals",
            arTitle: "الأنشطة والطقوس",
            date: "REFERENCE",
            level: 1,

            en: `ACTIVITIES AND RITUALS

Masonic lodges hold meetings and
ceremonies involving symbolic traditions.

Their publicly stated activities include
fellowship, charity, ethical development
and community service.

Some ceremonial details are private.

Practices and membership requirements
vary between organizations.`,

            ar: `الأنشطة والطقوس

تعقد المحافل الماسونية اجتماعات
ومراسم تعتمد على تقاليد رمزية.

تشمل أنشطتها المعلنة الأخوة والعمل الخيري
وتطوير السلوك الأخلاقي وخدمة المجتمع.

تبقى بعض تفاصيل المراسم خاصة بالأعضاء.

وتختلف الممارسات وشروط العضوية
بين الهيئات الماسونية.`,

            source: "https://www.ugle.org.uk/discover-freemasonry/what-is-freemasonry"
        },

        {
            title: "Power and Influence",
            arTitle: "النفوذ التاريخي",
            date: "RESEARCH",
            level: 2,

            en: `HISTORICAL INFLUENCE

Throughout history, some prominent
politicians, artists and intellectuals
were members of Masonic lodges.

This contributed to public interest
and suspicion about the organization.

Individual membership does not prove
that political decisions were directed
by Freemasonry as a whole.

Historical claims require reliable evidence.`,

            ar: `النفوذ التاريخي

انتمى بعض السياسيين والفنانين والمثقفين
عبر التاريخ إلى محافل ماسونية.

وساهم ذلك في انتشار الاهتمام والشكوك
حول نفوذ هذه الجماعات.

لكن عضوية شخص في محفل ماسوني
لا تثبت أن قراراته السياسية كانت
صادرة عن المنظمة بأكملها.

تحتاج الادعاءات التاريخية إلى أدلة موثوقة.`,

            source: "https://www.nationalgeographic.com/history/article/freemasons-history-conspiracy-secret"
        },

        {
            title: "The New World Order",
            arTitle: "نظريات النظام العالمي الجديد",
            date: "RESEARCH",
            level: 2,

            en: `UNVERIFIED CONSPIRACY CLAIMS

Various conspiracy theories claim that
Freemasonry seeks worldwide control.

Such claims have appeared in political
and religious propaganda for centuries.

Reliable historical evidence has not
established a unified Masonic plan
to control the world.

Distinguish documented events from
speculation, fabrications and fictional stories.`,

            ar: `نظريات المؤامرة غير المثبتة

تزعم نظريات مختلفة أن الماسونية
تسعى إلى السيطرة على العالم.

وقد ظهرت مثل هذه الادعاءات في
الدعاية السياسية والدينية عبر قرون.

لا توجد أدلة تاريخية موثوقة تثبت
وجود مخطط ماسوني موحد للسيطرة على العالم.

يجب التمييز بين الوقائع الموثقة
والتكهنات والوثائق المزيفة والقصص الخيالية.`,

            source: "https://encyclopedia.ushmm.org/content/en/article/freemasonry"
        },

        {
            title: "The Hidden Agenda",
            arTitle: "المخطط الخفي",
            date: "1998-11-06",
            level: 3,
            fiction: true,

            en: `FICTIONAL DEEPZERO STORY

CLASSIFIED DOSSIER 033

ORGANIZATION: THE 33RD ORDER

An invented organization existing only
inside the DEEPZERO universe.

Recovered records describe an experiment
called PROJECT MIRROR.

Its fictional objective was to construct
a network capable of preserving and
altering digital memories.

PHASE 01: Archive collection.
PHASE 02: Network expansion.
PHASE 03: Memory reconstruction.

PHASE 04: [REDACTED]

The last transmission originated
from GHOST_CORE.

This story is not a claim about
real-world Freemasonry.`,

            ar: `قصة خيالية من عالم DEEPZERO

الملف السري 033

المنظمة: النظام الثالث والثلاثون

منظمة مختلقة لا وجود لها
إلا داخل عالم DEEPZERO.

تكشف السجلات عن تجربة غامضة
تحمل اسم مشروع المرآة.

كان هدفها الخيالي إنشاء شبكة قادرة
على حفظ الذكريات الرقمية وتغييرها.

المرحلة الأولى: جمع الأرشيف.
المرحلة الثانية: توسيع الشبكة.
المرحلة الثالثة: إعادة بناء الذكريات.

المرحلة الرابعة: [REDACTED]

صدر آخر اتصال من GHOST_CORE.

هذه القصة ليست ادعاء عن الماسونية الحقيقية.`,

            link: "ghost"
        },

        {
            title: "The Final Document",
            arTitle: "الوثيقة الأخيرة",
            date: "2010-12-31",
            level: 5,
            fiction: true,

            en: `FICTIONAL DEEPZERO STORY

FINAL RECORD / 033

PROJECT MIRROR

The experiment was never completed.

An unknown administrator disconnected
the original system from its creators.

All records were divided between
five virtual network layers.

The organization lost access.

But the network continued to exist.

FINAL STATUS: UNKNOWN

ADMINISTRATOR: [REDACTED]

The last recovered message:

"YOU WERE NEVER SUPPOSED TO FIND THIS."

END OF FICTIONAL DOCUMENT.`,

            ar: `قصة خيالية من عالم DEEPZERO

السجل الأخير 033

مشروع المرآة

لم تكتمل التجربة أبدا.

قام مسؤول مجهول بفصل النظام
الأصلي عن الأشخاص الذين أنشؤوه.

تم توزيع السجلات بين خمس طبقات
افتراضية داخل الشبكة.

فقدت المنظمة قدرتها على الوصول.

لكن الشبكة استمرت في الوجود.

الحالة النهائية: مجهولة

المسؤول: [REDACTED]

آخر رسالة تم استرجاعها:

«لم يكن من المفترض أن تعثر على هذا».

نهاية الوثيقة الخيالية.`,

            link: "level5"
        }

    ];


    /* ADD DOCUMENTS TO ORIGINAL ARCHIVES */

    records.forEach((record, index) => {

        const id = "MASONIC_00" + (index + 1);

        if (saDocuments.some(file => file.id === id)) {
            return;
        }

        saDocuments.push({

            id,

            title: record.title + " / " + record.arTitle,

            category: "MASONIC",

            date: record.date,

            level: record.level,

            author: record.fiction
                ? "FICTIONAL ARCHIVE"
                : "HISTORICAL RESEARCH",

            summary: record.fiction
                ? "Fictional DEEPZERO storyline"
                : "Historical research / بحث تاريخي",

            content: record.en + "\n\n" + record.ar,

            link: record.link || "knowledge",

            linkName: record.fiction
                ? "CONTINUE INVESTIGATION"
                : "CYBER KNOWLEDGE",

            masonic: record

        });

    });


    /* ADD ARCHIVE CATEGORY */

    const oldRender = renderArchives;

    renderArchives = function () {

        oldRender();

        const sidebar = screen.querySelector(
            ".sa75-sidebar"
        );

        if (sidebar) {

            const button =
                document.createElement("button");

            button.textContent =
                "MASONIC FILES / الماسونية";

            button.onclick = () => {

                saCategory = "MASONIC";

                saShowDirectory();
            };

            const first =
                sidebar.querySelector("button");

            if (first) {
                first.after(button);
            } else {
                sidebar.appendChild(button);
            }

        }
    };


    /* BILINGUAL DOCUMENT READER */

    const oldOpen = saOpenFile;

    saOpenFile = function (id) {

        oldOpen(id);

        const file = saDocuments.find(
            item => item.id === id
        );

        if (!file || !file.masonic || saLocked(file)) {
            return;
        }

        const record = file.masonic;

        const paper = screen.querySelector(".sa-paper");

        const body = screen.querySelector(
            ".sa-document-text"
        );

        if (!paper || !body) return;

        const toolbar = document.createElement("div");

        toolbar.className = "mf82-toolbar";

        toolbar.innerHTML = `

            <strong>
                ${record.fiction
                    ? "FICTIONAL STORY / قصة خيالية"
                    : "HISTORICAL RESEARCH / بحث تاريخي"}
            </strong>

            <div>

                <button data-lang="en">EN</button>

                <button data-lang="ar">AR</button>

            </div>
        `;

        paper.prepend(toolbar);

        function selectLanguage(language) {

            body.innerHTML = saFormatText(
                record[language]
            );

            body.dir = language === "ar"
                ? "rtl" : "ltr";

            body.style.textAlign =
                language === "ar"
                    ? "right" : "left";

            toolbar.querySelectorAll("button")
                .forEach(button => {

                    button.classList.toggle(
                        "mf82-selected",
                        button.dataset.lang === language
                    );

                });

            try {

                localStorage.setItem(
                    "deepzeroLanguage",
                    language
                );

            } catch (error) {}

        }

        toolbar.querySelectorAll("button")
            .forEach(button => {

                button.onclick = () =>
                    selectLanguage(button.dataset.lang);

            });

        let language = "en";

        try {

            if (localStorage.getItem(
                "deepzeroLanguage"
            ) === "ar") {

                language = "ar";
            }

        } catch (error) {}

        selectLanguage(language);

        const footer = paper.querySelector(
            ".sa-paper-footer"
        );

        if (footer) {

            footer.textContent = record.fiction
                ? "END OF FICTIONAL DEEPZERO RECORD"
                : "END OF HISTORICAL RESEARCH ARTICLE";

        }

        if (record.source) {

            const source = document.createElement("a");

            source.className = "mf82-source";

            source.href = record.source;

            source.target = "_blank";

            source.rel = "noopener noreferrer";

            source.textContent =
                "Historical source / المصدر التاريخي";

            paper.appendChild(source);
        }

    };

    console.log("MASONIC FILES V8.2 LOADED");

})();

/* END MASONIC FILES V8.2 */

/* DEEPZERO V8.3 - LANGUAGE SYSTEM */

;(function () {

    if (window.DZLanguage) return;

    const dictionary = {

        /* MAIN PAGES */

        "HOME": "الرئيسية",
        "HOME PAGE": "الصفحة الرئيسية",
        "HIDDEN WIKI": "الدليل المخفي",
        "ANONYMOUS FORUM": "المنتدى المجهول",
        "BLACK SECTOR": "القطاع الأسود",
        "BLACK BAZAAR": "السوق الأسود",
        "SECRET ARCHIVES": "الأرشيف السري",
        "MYSTERY ROOM": "الغرفة الغامضة",
        "THE MYSTERY ROOM": "الغرفة الغامضة",
        "ENCRYPTED MESSAGES": "الرسائل المشفرة",
        "GHOST NETWORK": "شبكة الأشباح",
        "BLACK MAIL": "البريد المجهول",
        "DEAD CHAT": "المحادثات المجهولة",
        "ZERO CAM": "كاميرات زيرو",
        "RED ROOM": "الغرفة الحمراء",
        "RED ROOM 666": "الغرفة الحمراء 666",
        "LOST MEDIA": "التسجيلات المفقودة",
        "DARK TERMINAL": "محطة الأوامر",
        "NETWORK LEVELS": "مستويات الشبكة",
        "KNOWLEDGE BASE": "قاعدة المعرفة",
        "CYBER KNOWLEDGE": "المعرفة السيبرانية",

        /* HOMEPAGE */

        "THE INTERNET BENEATH THE INTERNET":
            "الإنترنت ما وراء الإنترنت",

        "BEYOND THE SURFACE":
            "ما وراء السطح",

        "DIRECTORY OF HIDDEN NETWORK SERVICES.":
            "دليل خدمات الشبكة المخفية.",

        "ANONYMOUS DISCUSSIONS AND RECOVERED THREADS.":
            "مناقشات مجهولة ومواضيع مسترجعة.",

        "FICTIONAL UNDERGROUND MARKETPLACE.":
            "سوق خيالي داخل الشبكة.",

        "CLASSIFIED DOCUMENTS AND FORGOTTEN RECORDS.":
            "وثائق سرية وسجلات منسية.",

        "INVESTIGATE MYSTERIES AND HIDDEN EVIDENCE.":
            "حقق في الألغاز واكتشف الأدلة المخفية.",

        "DECODE INTERCEPTED TRANSMISSIONS.":
            "فك ترميز الإشارات المسترجعة.",

        "ABANDONED SERVERS AND RECOVERED SIGNALS.":
            "خوادم مهجورة وإشارات مسترجعة.",

        "FICTIONAL UNDERGROUND BROADCAST.":
            "بث خيالي من شبكة مجهولة.",

        "MESSAGES FROM UNKNOWN IDENTITIES.":
            "رسائل من هويات مجهولة.",

        "COMMUNICATE WITH FICTIONAL CONTACTS.":
            "تواصل مع شخصيات خيالية.",

        "EXPLORE SIMULATED SURVEILLANCE CAMERAS.":
            "استكشف كاميرات المراقبة الافتراضية.",

        "EXPLORE THE FIVE LAYERS OF DEEPZERO.":
            "استكشف الطبقات الخمس للشبكة.",

        "LEARN ABOUT NETWORKS AND ONLINE SAFETY.":
            "تعلم عن الشبكات والسلامة الرقمية.",

        "▦ INDEXED SERVICES": "▦ الخدمات المفهرسة",
        "⌁ NETWORK STATUS": "⌁ حالة الشبكة",
        "⌁ NETWORK ANNOUNCEMENT": "⌁ إعلانات الشبكة",
        "◇ CURRENT CLEARANCE": "◇ تصريح الوصول الحالي",
        "◎ NETWORK LAYERS": "◎ طبقات الشبكة",
        "▦ INDEXED SERVICES": "▦ الخدمات المفهرسة",
        "⌁ CONNECTION": "⌁ الاتصال",
        "◉ SURVEILLANCE": "◉ المراقبة",

        "EXPLORE NETWORK LEVELS →":
            "استكشف مستويات الشبكة ←",

        "NEW INSTRUCTIONS ARE WAITING INSIDE BLACK MAIL.":
            "تعليمات جديدة تنتظرك في البريد المجهول.",

        "RECOVERED RECORDS FROM SECTOR 404 ARE AVAILABLE.":
            "سجلات القطاع 404 المسترجعة متاحة.",

        "SIX FICTIONAL CAMERA FEEDS HAVE BEEN INDEXED.":
            "تمت فهرسة ست كاميرات خيالية.",

        "FOLLOW THE HIDDEN CLUES TO ACCESS DEEPER LAYERS.":
            "اتبع الأدلة المخفية للوصول إلى طبقات أعمق.",

        /* GENERAL INTERFACE */

        "SEARCH": "بحث",
        "ABOUT": "حول الموقع",
        "DIRECTORY": "الدليل",
        "INDEX": "الفهرس",
        "MAIN INDEX": "الفهرس الرئيسي",
        "BACK": "رجوع",
        "RETURN": "عودة",
        "EXIT": "خروج",
        "DISCONNECT": "قطع الاتصال",
        "LOGOUT": "تسجيل الخروج",
        "CLEAR": "مسح",
        "CANCEL": "إلغاء",
        "CLOSE": "إغلاق",
        "OPEN": "فتح",
        "SELECT": "اختيار",
        "AVAILABLE": "متاح",
        "UNAVAILABLE": "غير متاح",
        "ONLINE": "متصل",
        "OFFLINE": "غير متصل",
        "LOCAL": "محلي",
        "SIMULATED": "محاكاة",
        "RESTRICTED": "مقيد",
        "CLASSIFIED": "سري",
        "LOCKED": "مقفل",
        "UNLOCKED": "مفتوح",
        "ACCESS DENIED": "تم رفض الوصول",
        "ACCESS GRANTED": "تم منح الوصول",
        "REQUEST ACCESS": "طلب الوصول",
        "SECURITY CLEARANCE": "تصريح الأمان",
        "CLEARANCE": "تصريح الوصول",
        "RETURN TO NETWORK": "العودة إلى الشبكة",

        /* SEARCH FIELDS */

        "SEARCH THE HIDDEN NETWORK...":
            "ابحث داخل الشبكة المخفية...",

        "SEARCH SERVICES":
            "البحث عن الخدمات",

        "SEARCH DOCUMENTS...":
            "ابحث عن الوثائق...",

        "SEARCH CLASSIFIED DOCUMENTS...":
            "ابحث في الوثائق السرية...",

        "SEARCH MESSAGES...":
            "ابحث عن الرسائل...",

        "SEARCH ENCYCLOPEDIA...":
            "ابحث في الموسوعة...",

        "TYPE A MESSAGE...":
            "اكتب رسالة...",

        "WRITE YOUR MESSAGE...":
            "اكتب رسالتك...",

        "ENTER ACCESS CODE":
            "أدخل رمز الوصول",

        "DECODED ANSWER...":
            "أدخل الإجابة...",

        /* ARCHIVES */

        "ALL DOCUMENTS": "جميع الوثائق",
        "BOOKMARKS": "المفضلة",
        "READ HISTORY": "سجل القراءة",
        "INCIDENTS": "الحوادث",
        "TRANSMISSIONS": "الإشارات",
        "AVAILABLE DOCUMENTS": "الوثائق المتاحة",
        "INDEX OF RECOVERED FILES": "فهرس الملفات المسترجعة",
        "FILE ID": "معرف الملف",
        "DOCUMENT": "الوثيقة",
        "STATUS": "الحالة",
        "LEVEL": "المستوى",
        "OPEN FILE": "فتح الملف",
        "READ": "مقروء",
        "UNREAD": "غير مقروء",
        "MASONIC FILES / الماسونية": "ملفات الماسونية",
        "PERSONAL RECORDS": "السجلات الشخصية",
        "RELATED SERVICES": "الخدمات المرتبطة",
        "EXIT ARCHIVES": "مغادرة الأرشيف",
        "END OF DOCUMENT": "نهاية الوثيقة",
        "RETURN TO ARCHIVES": "العودة إلى الأرشيف",
        "REQUEST AUTHORIZATION": "طلب التصريح",
        "← BACK TO ARCHIVES": "العودة إلى الأرشيف",
        "☆ BOOKMARK": "☆ إضافة إلى المفضلة",
        "★ REMOVE BOOKMARK": "★ إزالة من المفضلة",

        /* MARKETPLACE */

        "MARKETPLACE": "السوق",
        "ALL PRODUCTS": "جميع المنتجات",
        "CATEGORIES": "التصنيفات",
        "PRODUCTS": "المنتجات",
        "VENDORS": "البائعون",
        "WALLET": "المحفظة",
        "BALANCE": "الرصيد",
        "CART": "السلة",
        "ADD TO CART": "أضف إلى السلة",
        "INVENTORY": "المقتنيات",
        "ORDERS": "الطلبات",
        "FAVORITES": "المفضلة",
        "CHECKOUT": "إتمام الطلب",
        "BUY": "شراء",
        "PRICE": "السعر",
        "QUANTITY": "الكمية",
        "TOTAL": "المجموع",
        "REMOVE": "إزالة",
        "RECOVERED JOURNAL": "المذكرات المسترجعة",
        "UNKNOWN KEY": "المفتاح المجهول",
        "LOST VHS TAPE": "شريط الفيديو المفقود",
        "SEALED PACKAGE": "الطرد المغلق",
        "CORRUPTED DISK": "القرص التالف",
        "FACILITY MAP": "خريطة المنشأة",
        "UNKNOWN MASK": "القناع المجهول",
        "CLASSIFIED DOCUMENT": "وثيقة سرية",

        /* FORUM */

        "THREADS": "المواضيع",
        "NEW THREAD": "موضوع جديد",
        "NEW TOPIC": "موضوع جديد",
        "POST": "نشر",
        "REPLY": "رد",
        "REPLIES": "الردود",
        "MEMBERS": "الأعضاء",
        "LAST ACTIVITY": "آخر نشاط",
        "DISCUSSION": "المناقشة",

        /* MYSTERY ROOM */

        "CASE INFORMATION": "معلومات القضية",
        "EVIDENCE DIRECTORY": "دليل الأدلة",
        "RECOVERED EVIDENCE:": "الأدلة المسترجعة:",
        "DOCUMENT VIEWER": "قارئ الوثائق",
        "RELATED RECORDS": "السجلات المرتبطة",
        "RECOVERED LOCATION PHOTOGRAPHS":
            "الصور المسترجعة للموقع",
        "DOCUMENT 001": "الوثيقة 001",
        "UNKNOWN LETTER": "الرسالة المجهولة",
        "RECOVERED KEY": "المفتاح المسترجع",
        "ENCRYPTED MESSAGE": "رسالة مشفرة",
        "LOST RECORDING": "تسجيل مفقود",
        "ROOM 666 REPORT": "تقرير الغرفة 666",
        "REVEAL HINT": "إظهار التلميح",
        "PROJECT ZERO VAULT": "خزنة المشروع صفر",
        "UNLOCK VAULT": "فتح الخزنة",
        "SECURITY STATUS: LOCKED": "حالة الأمان: مقفلة",
        "OPEN PROJECT ZERO": "فتح المشروع صفر",
        "[EXAMINED]": "[تم الفحص]",
        "[UNREAD]": "[لم تتم القراءة]",

        /* ENCRYPTED MESSAGES */

        "TRANSMISSION DIRECTORY": "دليل الإشارات",
        "TRANSMISSION INDEX": "فهرس الإشارات",
        "DECODING UTILITIES": "أدوات فك الترميز",
        "UNIVERSAL DECODER": "أداة فك الترميز",
        "UNIVERSAL SIGNAL DECODER": "أداة فك ترميز الإشارات",
        "INTERCEPTED TRANSMISSIONS": "الإشارات المسترجعة",
        "RECOVERED SIGNAL": "الإشارة المسترجعة",
        "AUTO DECODE": "فك الترميز تلقائيا",
        "VERIFY MESSAGE": "التحقق من الرسالة",
        "DECODE MESSAGE": "فك ترميز الرسالة",
        "ENTER DECODED MESSAGE": "أدخل الرسالة بعد فك الترميز",
        "ENCODING FORMAT": "صيغة الترميز",
        "ENCODED INPUT": "النص المرمز",
        "DECODED OUTPUT": "النص الناتج",
        "ENCRYPTED": "مشفر",
        "DECODED": "تم فك الترميز",

        /* GHOST NETWORK */

        "NETWORK ADMINISTRATION": "إدارة الشبكة",
        "NETWORK OVERVIEW": "نظرة عامة على الشبكة",
        "NODE DIRECTORY": "دليل الخوادم",
        "SYSTEM INFORMATION": "معلومات النظام",
        "NETWORK NODES": "خوادم الشبكة",
        "RECOVERED FILES": "الملفات المسترجعة",
        "RECOVER CACHED DATA": "استرجاع البيانات المحفوظة",
        "OPEN RECOVERED FILE": "فتح الملف المسترجع",
        "TEST VIRTUAL CONNECTION": "اختبار الاتصال الافتراضي",
        "NETWORK ACTIVITY LOG": "سجل نشاط الشبكة",
        "CLEAR LOG": "مسح السجل",
        "DISCOVERED SERVERS": "الخوادم المكتشفة",
        "VIRTUAL NETWORK TOPOLOGY": "خريطة الشبكة الافتراضية",
        "INSPECT NODE": "فحص الخادم",
        "UNSTABLE": "غير مستقر",

        /* MAIL AND CHAT */

        "+ COMPOSE": "+ رسالة جديدة",
        "COMPOSE MESSAGE": "كتابة رسالة",
        "INBOX": "الوارد",
        "STARRED": "المميزة",
        "SENT MAIL": "الرسائل المرسلة",
        "ACCOUNT": "الحساب",
        "CONTACTS": "جهات الاتصال",
        "RECIPIENT": "المستلم",
        "SUBJECT": "الموضوع",
        "MESSAGE": "الرسالة",
        "SEND": "إرسال",
        "SEND SIMULATED MESSAGE": "إرسال رسالة افتراضية",
        "INSPECT ATTACHMENT": "فحص المرفق",
        "NEW": "جديد",
        "HELP": "مساعدة",

        /* CAMERAS AND BROADCAST */

        "CAMERA NETWORK": "شبكة الكاميرات",
        "LIVE CHAT": "المحادثة المباشرة",
        "BROADCAST INFORMATION": "معلومات البث",
        "THE EMPTY ROOM": "الغرفة الفارغة",
        "PAUSE": "إيقاف مؤقت",
        "RESUME": "استئناف",
        "FULLSCREEN": "ملء الشاشة",
        "NIGHT VISION": "الرؤية الليلية",
        "NORMAL VISION": "الرؤية العادية",
        "SIGNAL LOST": "فقدان الإشارة",
        "PLAYBACK PAUSED": "تم إيقاف التشغيل مؤقتا",
        "CONNECTING...": "جار الاتصال...",
        "NEXT": "التالي",
        "PREVIOUS": "السابق",
        "RECOVERED": "مسترجع",

        /* KNOWLEDGE */

        "THE INDEPENDENT DIGITAL ENCYCLOPEDIA":
            "الموسوعة الرقمية المستقلة",

        "KNOWLEDGE DIRECTORY": "دليل المعرفة",
        "DATABASE INFORMATION": "معلومات قاعدة البيانات",
        "ARTICLE DIRECTORY": "فهرس المقالات",
        "ALL ARTICLES": "جميع المقالات",
        "READING HISTORY": "سجل القراءة",
        "UNDERSTANDING THE INTERNET": "فهم الإنترنت",
        "INTERNET": "الإنترنت",
        "PRIVACY": "الخصوصية",
        "SECURITY": "الأمان",
        "CRYPTOGRAPHY": "علم التشفير",
        "SURFACE WEB": "الويب السطحي",
        "DEEP WEB": "الويب العميق",
        "DARK WEB": "الويب المظلم",
        "DIGITAL PRIVACY": "الخصوصية الرقمية",
        "DIGITAL FOOTPRINTS": "البصمة الرقمية",
        "PHISHING": "التصيد الاحتيالي",
        "MALWARE": "البرمجيات الخبيثة",
        "PASSWORD SECURITY": "أمان كلمات المرور",
        "ENCRYPTION": "التشفير",
        "ENCODING FORMATS": "صيغ الترميز",
        "SOCIAL ENGINEERING": "الهندسة الاجتماعية",
        "ABOUT DEEPZERO": "حول DEEPZERO",
        "END OF ARTICLE": "نهاية المقال"

    };


    /* SAVED LANGUAGE */

    let language = "en";

    try {

        if (
            localStorage.getItem("deepzeroLanguage") === "ar"
        ) {
            language = "ar";
        }

    } catch (error) {}


    const textMemory = new WeakMap();

    const attributeMemory = new WeakMap();

    const normalize = value =>
        value.trim().replace(/\s+/g, " ");


    /* TRANSLATION ENGINE */

    function translate(value, lang = language) {

        if (lang !== "ar") return value;

        const key = normalize(value).toUpperCase();

        if (Object.prototype.hasOwnProperty.call(
            dictionary, key
        )) {

            return dictionary[key];

        }

        const patterns = [

            [/^LEVEL\s+(\d+)$/, "المستوى $1"],

            [/^(\d+)\s+SERVICES$/, "$1 خدمات"],

            [/^(\d+)\s+DOCUMENTS FOUND$/, "$1 وثائق"],

            [/^(\d+)\s+ARTICLES FOUND$/, "$1 مقالات"],

            [/^REQUIRES LEVEL\s+(\d+)$/,
                "يتطلب المستوى $1"],

            [/^SIGNAL:\s*(\d+)%$/, "الإشارة: $1%"]

        ];

        for (const [pattern, result] of patterns) {

            if (pattern.test(key)) {

                return key.replace(pattern, result);

            }

        }

        return value;
    }


    /* DO NOT TRANSLATE USER INPUT OR SECRET CODES */

    const excluded = [

        "script",
        "style",
        "code",
        "pre",
        "textarea",
        "input",
        "[contenteditable]",
        "[data-no-translate]",
        "#dc6Messages",
        "#rrMessages",
        "#gnLog",
        "#terminalOutput",
        ".sa-document-text",
        ".mr76-document-text",
        ".ck81-body",
        ".mf82-toolbar",
        "#dz83Language"

    ].join(",");


    function updateText(node) {

        if (
            !node.parentElement ||
            node.parentElement.closest(excluded)
        ) return;

        const current = node.nodeValue;

        if (!current.trim()) return;

        let saved = textMemory.get(node);

        if (!saved || saved.last !== current) {

            saved = {
                original: current,
                last: current
            };

        }

        const result = translate(saved.original);

        saved.last = result;

        textMemory.set(node, saved);

        if (node.nodeValue !== result) {

            node.nodeValue = result;

        }

    }


    function updateAttributes(root) {

        const elements = root.querySelectorAll(

            "[placeholder], [title], [aria-label]"

        );

        elements.forEach(element => {

            const values =
                attributeMemory.get(element) || {};

            ["placeholder", "title", "aria-label"]
                .forEach(attribute => {

                    if (!element.hasAttribute(attribute)) {
                        return;
                    }

                    const current =
                        element.getAttribute(attribute);

                    let saved = values[attribute];

                    if (!saved || saved.last !== current) {

                        saved = {
                            original: current,
                            last: current
                        };

                    }

                    const result =
                        translate(saved.original);

                    saved.last = result;

                    values[attribute] = saved;

                    if (current !== result) {

                        element.setAttribute(
                            attribute,
                            result
                        );

                    }

                });

            attributeMemory.set(element, values);

        });

    }


    /* APPLY TO ACTIVE PAGE */

    function apply() {

        document.documentElement.lang = language;

        screen.classList.toggle(
            "dz83-ar",
            language === "ar"
        );

        const walker = document.createTreeWalker(

            screen,

            NodeFilter.SHOW_TEXT

        );

        let node;

        while ((node = walker.nextNode())) {

            updateText(node);

        }

        updateAttributes(screen);


        /* ENGLISH VERSION OF HOMEPAGE WARNING */

        const warning = screen.querySelector(
            ".dz62-warning"
        );

        if (warning) {

            if (!warning.dataset.dz83Original) {

                warning.dataset.dz83Original =
                    warning.innerHTML;

            }

            const content = language === "ar"

                ? warning.dataset.dz83Original

                : `<strong>⚠ WARNING:</strong>
                   This website is a fictional simulation
                   for educational and entertainment
                   purposes only. It is not connected
                   to the real Dark Web.`;

            if (warning.innerHTML !== content) {

                warning.innerHTML = content;

            }

            warning.dir =
                language === "ar" ? "rtl" : "ltr";

        }


        /* SYNCHRONIZE MASONIC DOCUMENTS */

        const documentButton = screen.querySelector(

            `.mf82-toolbar button[data-lang="${language}"]`

        );

        if (
            documentButton &&
            !documentButton.classList.contains(
                "mf82-selected"
            )
        ) {

            documentButton.click();

        }

    }


    /* GLOBAL LANGUAGE BUTTON */

    const control = document.createElement("div");

    control.id = "dz83Language";

    control.innerHTML = `

        <span>◎</span>

        <button data-dz83-lang="en">
            EN
        </button>

        <button data-dz83-lang="ar">
            عربي
        </button>

    `;

    document.body.appendChild(control);


    function updateButtons() {

        control.querySelectorAll("button")
            .forEach(button => {

                const active =
                    button.dataset.dz83Lang === language;

                button.classList.toggle(
                    "dz83-active", active
                );

                button.setAttribute(
                    "aria-pressed", String(active)
                );

            });

    }


    function setLanguage(value) {

        language = value === "ar" ? "ar" : "en";

        try {

            localStorage.setItem(
                "deepzeroLanguage", language
            );

        } catch (error) {}

        updateButtons();

        apply();

        document.dispatchEvent(

            new CustomEvent("dzLanguageChanged", {

                detail: { language }

            })

        );

    }


    control.querySelectorAll("button")
        .forEach(button => {

            button.onclick = () => {

                setLanguage(button.dataset.dz83Lang);

            };

        });


    /* KEEP DOCUMENT LANGUAGE SWITCH IN SYNC */

    screen.addEventListener("click", event => {

        const button = event.target.closest(
            ".mf82-toolbar button[data-lang]"
        );

        if (
            button &&
            button.dataset.lang !== language
        ) {

            setLanguage(button.dataset.lang);

        }

    });


    /* TRANSLATE NEWLY OPENED PAGES */

    let pending = false;

    const observer = new MutationObserver(() => {

        if (pending) return;

        pending = true;

        requestAnimationFrame(() => {

            pending = false;

            apply();

        });

    });

    observer.observe(screen, {

        childList: true,

        subtree: true,

        characterData: true

    });


    /* PUBLIC API FOR ZERO AI CHATBOT */

    window.DZLanguage = {

        get: () => language,

        set: setLanguage,

        translate,

        refresh: apply,

        add: entries => {

            Object.entries(entries)
                .forEach(([en, ar]) => {

                    dictionary[
                        normalize(en).toUpperCase()
                    ] = ar;

                });

            apply();

        }

    };

    updateButtons();

    apply();

    console.log("DEEPZERO LANGUAGE SYSTEM V8.3 LOADED");

})();

/* END DEEPZERO V8.3 */

/* DEEPZERO V8.4 - ZERO AI CHATBOT */

;(function () {

    if (window.DZZeroAI) return;

    const knowledge = [

        {
            id: "about",

            words: [
                "deepzero", "site", "website",
                "about", "موقع", "شنوة",
                "chneya", "chnowa", "chnoua"
            ],

            en: `DEEPZERO is a fictional interactive hidden-network simulator combining mystery, exploration, puzzles and cybersecurity education.

Explore documents, fictional cameras, anonymous characters and five unlockable network layers.

Everything happens locally inside your browser.`,

            ar: `DEEPZERO هو موقع تفاعلي يحاكي شبكة مخفية خيالية، ويجمع بين الغموض والاستكشاف والألغاز والمعرفة الرقمية.

يمكنك استكشاف الوثائق والكاميرات الافتراضية والشخصيات المجهولة وخمسة مستويات مختلفة.

جميع العمليات تتم محليًا داخل متصفحك.`

        },

        {
            id: "real",

            words: [
                "real", "fake", "dangerous",
                "safe", "حقيقي", "حقيقة",
                "خطر", "آمن", "7a9i9i"
            ],

            en: `DEEPZERO is a fictional simulation. It does not connect to the real Dark Web.

All identities, broadcasts, messages, transactions and investigations are simulated.`,

            ar: `الموقع محاكاة خيالية بالكامل ولا يرتبط بالدارك ويب الحقيقي.

جميع الحسابات والرسائل والكاميرات والمعاملات والتحقيقات افتراضية.`

        },

        {
            id: "start",

            words: [
                "start", "begin", "explore",
                "help", "ابدأ", "نبدأ",
                "مساعدة", "استكشاف", "nabda"
            ],

            en: `Start with Hidden Wiki to discover available services.

Explore Mystery Room and Secret Archives to find clues.

I can guide you, but I will not reveal the secret access codes.`,

            ar: `ابدأ بالدليل المخفي للتعرف على الخدمات المتاحة.

استكشف الغرفة الغامضة والأرشيف السري للعثور على الأدلة.

سأساعدك في الاستكشاف دون الكشف المباشر عن الأكواد السرية.`,

            link: "wiki"

        },

        {
            id: "levels",

            words: [
                "level", "levels", "unlock",
                "code", "password", "مستوى",
                "مستويات", "كود", "رمز",
                "طبقات", "stage"
            ],

            en: `DEEPZERO contains five network levels.

01 - SURFACE
02 - HIDDEN
03 - RESTRICTED
04 - ABYSS
05 - ZERO POINT

Investigate clues and decode messages to unlock deeper levels.`,

            ar: `تحتوي الشبكة على خمسة مستويات:

01 - السطح
02 - المخفي
03 - المقيد
04 - الهاوية
05 - نقطة الصفر

ابحث عن الأدلة وفك الرسائل المرمزة للحصول على رموز الوصول.`,

            link: "levels"

        },

        {
            id: "archives",

            words: [
                "archive", "archives", "document",
                "documents", "وثائق", "ارشيف",
                "أرشيف", "ملفات", "سجلات"
            ],

            en: `Secret Archives contains investigation reports, recovered documents and historical research.

Some files require higher security clearance.`,

            ar: `يحتوي الأرشيف السري على تقارير التحقيق والوثائق المسترجعة والأبحاث التاريخية.

تحتاج بعض الملفات إلى مستويات وصول أعلى.`,

            link: "archives"

        },

        {
            id: "masonic",

            words: [
                "masonic", "masonry", "freemasonry",
                "masoneya", "mason",
                "ماسونية", "الماسونية", "ماسوني"
            ],

            en: `The Masonic Files contain historical information about Freemasonry, its origins, symbols, organization and activities.

Unverified conspiracy claims are distinguished from documented history.

Additional fictional documents tell the story of an invented organization called The 33rd Order.`,

            ar: `تحتوي ملفات الماسونية على معلومات تاريخية عن نشأتها ورموزها وتنظيمها وأنشطتها.

يتم التمييز بين الحقائق التاريخية ونظريات المؤامرة غير المثبتة.

توجد أيضًا قصة خيالية منفصلة عن منظمة مختلقة تسمى النظام الثالث والثلاثون.`,

            link: "archives"

        },

        {
            id: "mystery",

            words: [
                "mystery", "vault", "puzzle",
                "لغز", "ألغاز", "غموض",
                "خزنة", "أدلة", "تحقيق"
            ],

            en: `Mystery Room contains six pieces of evidence.

Investigate each document, examine the recovered records and discover the vault access code.`,

            ar: `تحتوي الغرفة الغامضة على ستة أدلة.

افحص الوثائق والسجلات المسترجعة وحاول اكتشاف رمز فتح الخزنة.`,

            link: "mystery"

        },

        {
            id: "market",

            words: [
                "market", "bazaar", "buy",
                "shop", "money", "wallet",
                "سوق", "شراء", "فلوس", "محفظة"
            ],

            en: `Black Bazaar is a fictional marketplace where explorers can collect mysterious virtual objects.

Only virtual currency is used. No real transactions occur.`,

            ar: `السوق الأسود متجر خيالي يسمح لك بجمع مقتنيات افتراضية غامضة.

يتم استخدام عملة افتراضية فقط، ولا توجد معاملات مالية حقيقية.`,

            link: "market"

        },

        {
            id: "cameras",

            words: [
                "camera", "cameras", "zerocam",
                "zero cam", "cctv", "كاميرا",
                "كاميرات", "مراقبة"
            ],

            en: `Zero Cam is a simulated surveillance network.

Explore fictional camera feeds and discover clues. Some cameras require additional clearance.`,

            ar: `ZERO CAM هي شبكة مراقبة افتراضية.

استكشف الكاميرات الخيالية وابحث عن الأدلة. تحتاج بعض الكاميرات إلى تصريح وصول أعلى.`,

            link: "zerocam"

        },

        {
            id: "redroom",

            words: [
                "red room", "redroom", "666",
                "broadcast", "الغرفة الحمراء", "بث"
            ],

            en: `Red Room 666 is an atmospheric fictional horror broadcast featuring an abandoned room and scripted chat.

There is no real live broadcast or real person involved.`,

            ar: `الغرفة الحمراء 666 تجربة رعب خيالية تحاكي بثًا من غرفة مهجورة مع محادثات مبرمجة مسبقًا.

لا يوجد بث حقيقي أو أشخاص حقيقيون.`,

            link: "redroom"

        },

        {
            id: "ghost",

            words: [
                "ghost", "server", "node",
                "network", "أشباح",
                "خادم", "سيرفر"
            ],

            en: `Ghost Network contains six simulated servers.

Inspect nodes and recover cached documents to investigate the fictional network.`,

            ar: `تحتوي شبكة الأشباح على ستة خوادم افتراضية.

افحص الخوادم واسترجع الوثائق المحفوظة لمتابعة التحقيق داخل الشبكة الخيالية.`,

            link: "ghost"

        },

        {
            id: "encrypted",

            words: [
                "encrypted", "decode", "decoder",
                "hex", "base64", "binary",
                "morse", "تشفير", "ترميز", "مشفر"
            ],

            en: `Encrypted Messages contains fictional intercepted transmissions and a local decoder.

Supported formats include hexadecimal, binary, Morse and Base64.`,

            ar: `تحتوي الرسائل المشفرة على إشارات خيالية مسترجعة وأداة محلية لفك الترميز.

تدعم الأداة النظام الست عشري والثنائي ومورس وBase64.`,

            link: "encrypted"

        },

        {
            id: "mail",

            words: [
                "mail", "email", "inbox",
                "blackmail", "بريد", "رسائل"
            ],

            en: `Black Mail is a fictional mailbox containing messages and investigation clues.

New messages become available as you unlock additional levels.`,

            ar: `البريد المجهول صندوق رسائل خيالي يحتوي على أدلة وتعليمات للتحقيق.

تظهر رسائل جديدة عند فتح مستويات إضافية.`,

            link: "blackmail"

        },

        {
            id: "chat",

            words: [
                "dead chat", "deadchat", "contact",
                "unknown_000", "محادثة", "تواصل"
            ],

            en: `Dead Chat allows you to communicate with scripted fictional characters.

Ask them about the investigation and Project Zero.`,

            ar: `تتيح لك المحادثات المجهولة التواصل مع شخصيات خيالية مبرمجة مسبقًا.

اسألها عن التحقيق والمشروع صفر.`,

            link: "deadchat"

        },

        {
            id: "terminal",

            words: [
                "terminal", "command",
                "commands", "أوامر", "تيرمينال"
            ],

            en: `Dark Terminal is a fictional command-line interface.

Its commands are simulated locally. It does not access real external systems.`,

            ar: `محطة الأوامر واجهة خيالية تحاكي سطر الأوامر.

تعمل الأوامر محليًا ولا تصل إلى أنظمة خارجية حقيقية.`,

            link: "terminal"

        },

        {
            id: "media",

            words: [
                "lost media", "lostmedia",
                "recording", "vhs",
                "تسجيل", "تسجيلات"
            ],

            en: `Lost Media contains fictional recovered recordings related to the investigation.`,

            ar: `تحتوي التسجيلات المفقودة على تسجيلات خيالية مسترجعة ترتبط بأحداث التحقيق.`,

            link: "lostmedia"

        },

        {
            id: "forum",

            words: [
                "forum", "black sector",
                "discussion", "منتدى", "مناقشة"
            ],

            en: `The anonymous forum contains fictional discussions, theories and investigation threads.`,

            ar: `يحتوي المنتدى المجهول على مناقشات ونظريات ومواضيع تحقيق خيالية.`,

            link: "forum"

        },

        {
            id: "knowledge",

            words: [
                "knowledge", "cybersecurity",
                "learn", "تعلم", "معرفة", "تعليم"
            ],

            en: `Cyber Knowledge is an educational encyclopedia covering the Internet, privacy, encoding and cybersecurity.`,

            ar: `المعرفة السيبرانية موسوعة تعليمية تتناول الإنترنت والخصوصية والترميز والأمن السيبراني.`,

            link: "knowledge"

        }

    ];


    /* LANGUAGE AND SESSION */

    let history = [];

    function language() {

        if (window.DZLanguage) {
            return window.DZLanguage.get();
        }

        try {

            return localStorage.getItem(
                "deepzeroLanguage"
            ) === "ar" ? "ar" : "en";

        } catch (error) {

            return "en";

        }
    }

    function tr(en, ar) {

        return language() === "ar" ? ar : en;

    }

    function normalize(text) {

        return text.toLowerCase()
            .replace(/[\u064B-\u065F\u0670]/g, "")
            .replace(/[أإآ]/g, "ا")
            .replace(/ى/g, "ي")
            .trim();

    }


    /* LOCAL QUESTION MATCHING */

    function findAnswer(question) {

        const text = normalize(question);

        let best = null;
        let score = 0;

        knowledge.forEach(item => {

            let current = 0;

            item.words.forEach(word => {

                const keyword = normalize(word);

                const matched = /^[a-z0-9_ ]+$/.test(keyword)
                    ? new RegExp(
                        "\\b" + keyword + "\\b"
                    ).test(text)
                    : text.includes(keyword);

                if (matched) {

                    current += keyword.length + 2;

                }

            });

            if (item.id === "about") {
                current *= .35;
            }

            if (current > score) {

                score = current;
                best = item;

            }

        });

        return best;
    }


    /* CHAT INTERFACE */

    function mount() {

        const home = screen.querySelector(".dz62-home");

        if (!home) return;

        if (home.querySelector("#zero84Chat")) return;

        const box = document.createElement("section");

        box.id = "zero84Chat";

        box.setAttribute("data-no-translate", "");

        box.innerHTML = `

            <header class="zero84-header">

                <div class="zero84-logo">Ø</div>

                <div>
                    <strong>ZERO AI</strong>
                    <small id="zero84Status"></small>
                </div>

                <button id="zero84Reset">↻</button>

            </header>

            <div id="zero84Messages"
                role="log"
                aria-live="polite">
            </div>

            <div id="zero84Questions"></div>

            <form id="zero84Form">

                <input id="zero84Input"
                    type="text"
                    maxlength="300"
                    autocomplete="off">

                <button id="zero84Send"
                    type="submit">
                    ➤
                </button>

            </form>

            <footer id="zero84Footer"></footer>

        `;

        const sidebar = home.querySelector(
            ".dz62-sidebar"
        );

        if (sidebar) {

            sidebar.prepend(box);

        } else {

            home.appendChild(box);

        }

        box.querySelector("#zero84Form")
            .onsubmit = event => {

                event.preventDefault();

                const input = box.querySelector(
                    "#zero84Input"
                );

                const question = input.value.trim();

                if (!question) return;

                input.value = "";

                ask(question);

            };

        box.querySelector("#zero84Reset")
            .onclick = () => {

                history = [];

                refresh();

            };

        refresh();
    }


    function ask(question, forcedId = null) {

        const answer = forcedId
            ? knowledge.find(
                item => item.id === forcedId
            )
            : findAnswer(question);

        history.push({

            type: "user",

            text: question

        });

        history.push({

            type: "bot",

            answerId: answer ? answer.id : null

        });

        if (history.length > 40) {

            history = history.slice(-40);

        }

        refresh();
    }


    function refresh() {

        const root = screen.querySelector("#zero84Chat");

        if (!root) return;

        const messages = root.querySelector(
            "#zero84Messages"
        );

        root.dir = language() === "ar"
            ? "rtl" : "ltr";

        root.querySelector("#zero84Status")
            .textContent = tr(
                "● LOCAL ASSISTANT ONLINE",
                "● المساعد المحلي متصل"
            );

        root.querySelector("#zero84Input")
            .placeholder = tr(
                "Ask ZERO...",
                "اسأل ZERO..."
            );

        root.querySelector("#zero84Input")
            .setAttribute("aria-label", tr(
                "Your question",
                "سؤالك"
            ));

        root.querySelector("#zero84Send")
            .setAttribute("aria-label", tr(
                "Send",
                "إرسال"
            ));

        root.querySelector("#zero84Reset")
            .setAttribute("aria-label", tr(
                "Clear conversation",
                "مسح المحادثة"
            ));

        root.querySelector("#zero84Footer")
            .textContent = tr(
                "LOCAL KNOWLEDGE BOT / NO EXTERNAL AI",
                "مساعد معرفي محلي / دون اتصال بذكاء اصطناعي خارجي"
            );

        messages.replaceChildren();

        appendMessage(

            messages,

            "bot",

            tr(

                "Welcome, explorer. I am ZERO, your guide inside DEEPZERO. What would you like to know?",

                "مرحبًا أيها المستكشف. أنا ZERO، مساعدك داخل الشبكة. كيف يمكنني مساعدتك؟"

            )
        );

        history.forEach(entry => {

            if (entry.type === "user") {

                appendMessage(
                    messages,
                    "user",
                    entry.text
                );

                return;
            }

            const answer = knowledge.find(
                item => item.id === entry.answerId
            );

            if (answer) {

                appendMessage(

                    messages,

                    "bot",

                    answer[language()],

                    answer.link

                );

            } else {

                appendMessage(

                    messages,

                    "bot",

                    tr(

                        "I did not recognize that question. Ask me about DEEPZERO, archives, levels, cameras or another service.",

                        "لم أتعرف على هذا السؤال. اسألني عن DEEPZERO أو الأرشيف أو المستويات أو الكاميرات أو إحدى خدمات الشبكة."

                    )

                );
            }

        });


        /* SUGGESTED QUESTIONS */

        const suggestions = [

            [
                "about",
                "What is DEEPZERO?",
                "شنوة DEEPZERO؟"
            ],

            [
                "real",
                "Is this website real?",
                "هل الموقع حقيقي؟"
            ],

            [
                "start",
                "How do I start?",
                "كيف نبدأ الاستكشاف؟"
            ],

            [
                "masonic",
                "Masonic Files?",
                "ما هي ملفات الماسونية؟"
            ]

        ];

        const questions = root.querySelector(
            "#zero84Questions"
        );

        questions.replaceChildren();

        suggestions.forEach(item => {

            const button = document.createElement(
                "button"
            );

            button.textContent = tr(
                item[1], item[2]
            );

            button.onclick = () => {

                ask(button.textContent, item[0]);

            };

            questions.appendChild(button);

        });

        messages.scrollTop = messages.scrollHeight;
    }


    function appendMessage(container, type, text, link) {

        const message = document.createElement("div");

        message.className = "zero84-message zero84-" + type;

        const name = document.createElement("small");

        name.textContent = type === "bot"
            ? "ZERO"
            : tr("YOU", "أنت");

        const body = document.createElement("p");

        body.textContent = text;

        body.dir = "auto";

        message.append(name, body);

        if (link) {

            const button = document.createElement(
                "button"
            );

            button.className = "zero84-visit";

            button.textContent = tr(
                "Open destination →",
                "فتح الصفحة ←"
            );

            button.onclick = () => navigate(link);

            message.appendChild(button);

        }

        container.appendChild(message);
    }


    /* CONNECT TO EXISTING HOMEPAGE */

    const originalHome = renderHome;

    renderHome = function (...args) {

        originalHome.apply(this, args);

        mount();

    };

    document.addEventListener(

        "dzLanguageChanged",

        refresh

    );

    window.DZZeroAI = {

        mount,

        refresh,

        ask

    };

    if (currentPage === "home") {
        mount();
    }

    console.log("ZERO AI V8.4 LOADED");

})();

/* END ZERO AI V8.4 */
