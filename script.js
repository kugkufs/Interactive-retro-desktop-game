const clickSound = document.getElementById("clickSound");
const messengerNotificationSound = new Audio("songs/messengerNotif.mp3");

document.addEventListener("click", function () {
    clickSound.currentTime = 0;
    clickSound.volume = 1.0;
    clickSound.play();
});

const songs = [
    { title: "If I Were A Cat", file: "songs/Crystal Tea - If I Were A Cat.mp3", cover: "images/CT1.jpg" },
    { title: "It", file: "songs/Yves - It.mp3", cover: "images/Y1.jpg" },
    { title: "There There", file: "songs/Crystal Tea - There There.mp3", cover: "images/CT2.jpeg" },
    { title: "birth", file: "songs/Yves - birth.mp3", cover: "images/Y2.jpg" },
    { title: "Twinkle Twinkle Little Scar", file: "songs/Crystal Tea - Twinkle Twinkle Little Scar.mp3", cover: "images/CT3.jpg" }
];

let currentSong = 0;
let audio = document.getElementById("audio");

let isPlaying = false;

function appAppears() {
    const fish = document.getElementById("aliveFish");

    fish.style.display = "block";
    moveIcon("aliveFish");

    fish.classList.remove("pop");

    void fish.offsetWidth; 

    fish.classList.add("pop");
}

function positionFishButton() {
    const desktop = document.getElementById("desktop");
    const wallpaper = document.getElementById("wallpaper");
    const fishButton = document.getElementById("fishButton");

    const desktopWidth = desktop.clientWidth;
    const desktopHeight = desktop.clientHeight;

    const imageWidth = wallpaper.naturalWidth;
    const imageHeight = wallpaper.naturalHeight;

    if (!imageWidth || !imageHeight) return;

    const scale = Math.max(
        desktopWidth / imageWidth,
        desktopHeight / imageHeight
    );

    const displayedWidth = imageWidth * scale;
    const displayedHeight = imageHeight * scale;

    const offsetX = (desktopWidth - displayedWidth) / 2;
    const offsetY = (desktopHeight - displayedHeight) / 2;

    const fishX = 942;
    const fishY = 1115;

    fishButton.style.left = `${fishX * scale + offsetX}px`;
    fishButton.style.top = `${fishY * scale + offsetY}px`;
    fishButton.style.transform = "translate(-50%, -50%)";
}

window.addEventListener("load", positionFishButton);
window.addEventListener("resize", positionFishButton);


function openApp(windowId) {
    document.getElementById(windowId).style.display = "block";

    if (windowId === "minesweeperWindow") {
        minesweeperBoard();
    }
}

function closeApp(windowId) {
    document.getElementById(windowId).style.display = "none";
    
    if (
        windowId === "buddyWindow" &&
        currentUser === "Rin" &&
        messengerUnlocked &&
        !messengerFailsafeStarted
    ) {
        messengerFailsafeStarted = true;

        console.log("Messenger failsafe started!");

        setTimeout(releaseDelayedMessengerMessages, 90000);
    }
}

function loadSong(index) {
    currentSong = index;

    document.getElementById("title").innerText = songs[index].title;
    document.getElementById("cover").src = songs[index].cover;

    audio.src = songs[index].file;

    highlightPlaylist();
}

function togglePlay() {
    if (audio.paused) {
        audio.play();
        isPlaying = true;
    } else {
        audio.pause();
        isPlaying = false;
    }
}

function nextSong() {
    currentSong++;
    if (currentSong >= songs.length) currentSong = 0;

    loadSong(currentSong);
    audio.play();
}

function prevSong() {
    currentSong--;
    if (currentSong < 0) currentSong = songs.length - 1;

    loadSong(currentSong);
    audio.play();
}

audio.addEventListener("ended", nextSong);

function buildPlaylist() {
    const list = document.getElementById("playlist");
    list.innerHTML = "";

    songs.forEach((song, index) => {
        const div = document.createElement("div");
        div.classList.add("song");
        div.innerText = song.title;

        div.onclick = function () {
            loadSong(index);
            audio.play();
        };
        list.appendChild(div);
    });
}

function highlightPlaylist() {
    const items = document.querySelectorAll(".song");
    items.forEach((item, i) => {
        item.classList.toggle("active", i === currentSong);
    });
}

buildPlaylist();
loadSong(0);

function checkPassword() {
    const password = document.getElementById("passwordToCheck").value;
    if (password === "1217") {
        openApp("document2Window");
        closeApp("secretPassword");
    } else {
        document.getElementById("error").textContent = "Incorrect password!";
    }
}

function openNotes(notesId) {
    document.getElementById(notesId).style.display = "block";
    document.getElementById('collageWindow').style.display = "none";
}

function closeNotes(notesId) {
    document.getElementById(notesId).style.display = "none";
    document.getElementById('collageWindow').style.display = "block";
}

const accounts = {
    Rin: {
        password: "706",
        buddies: ["Kelly"]
    },

    Kel: {
        password: "Emerald",
        buddies: ["Rat-rin", "xxxx"]
    }
};

const conversations = {
    Rin: {
        Kelly: [
            {
                sender: "Kelly",
                text: "HAPPY 20TH TO YOU RINNERY!!! HOOORAY"
            },
            {
                sender: "Rin",
                text: "WOOOHOO THANK YOU"
            },
            {
                sender: "Kelly",
                text: "hope you are enjoying your day so far!!"
            },
            {
                sender: "Kelly",
                text: "Officially twenty huh?"
            },
            {
                sender: "Kelly",
                text: "also- bro, guess what."
            },
            {
                sender: "Rin",
                text: "what happened bro.."
            },
            {
                sender: "Kelly",
                text: "I literally forgot my password for my account into an app the other day."
            },
            {
                sender: "Kelly",
                text: "I was so freaking pissed at myself oh my goodness bro."
            },
            {
                sender: "Rin",
                text: "HEEEELPPP???? Wow someone's old age is kicking in again.."
            },
            {
                sender: "Kelly",
                text: "Bro. YOU watch your BACK. YOU just turned twenty."
            },
            {
                sender: "Rin",
                text: "wow... threatening me lad.."
            },
            {
                sender: "Rin",
                text: "surely you recall a little bit of it bro!"
            },
            {
                sender: "Kelly",
                text: "bro I don't even KNOW how I forgot it."
            },
            {
                sender: "Kelly",
                text: "I use the same password for all my accounts — something to do with my favourite gemstone."
            },
            {
                sender: "Rin",
                text: "LMAOOOO???? did you type it in wrong or something when you made it..."
            },
            {
                sender: "Kelly",
                text: "man. maybe I did."
            },
            {
                sender: "Kelly",
                text: "anyways, aren't you excited for the actual present bro!"
            },
            {
                sender: "Rin",
                text: "wow!! what is it bro tonguemoji"
            },
            {
                sender: "Kelly",
                text: "heh... let me get the key and you can open it."
            },
            {
                sender: "Kelly",
                text: "err hold on, someone's spamming me rq"
            },

        ]
    },
    Kel: {
        'Rat-rin': [
            {
                sender: "Kel",
                text: "HAPPY 20TH TO YOU RINNERY!!! HOOORAY"
            },
            {
                sender: "Rin",
                text: "WOOOHOO THANK YOU"
            },
            {
                sender: "Kel",
                text: "hope you are enjoying your gift so far."
            },
            {
                sender: "Kel",
                text: "this was quite a pain to make."
            },
            {
                sender: "Kel",
                text: "also- bro, guess what."
            },
            {
                sender: "Rin",
                text: "what happened bro.."
            },
            {
                sender: "Kel",
                text: "I literally forgot my password for my account into an app the other day."
            },
            {
                sender: "Kel",
                text: "I'm so freaking pissed at myself oh my goodness bro."
            },
            {
                sender: "Rin",
                text: "HEEEELPPP???? Wow someone's old age is kicking in again!"
            },
            {
                sender: "Kel",
                text: "Dude. YOU watch your BACK BRO."
            },
            {
                sender: "Rin",
                text: "wow... threatening me lad.."
            },
            {
                sender: "Rin",
                text: "don't you even recall a little bit of it bro."
            },
            {
                sender: "Kel",
                text: "bro I don't even KNOW how I forgot it."
            },
            {
                sender: "Kel",
                text: "I use the same password for all my accounts — something to do with my favourite gemstone."
            },
            {
                sender: "Rin",
                text: "LMAOOOO???? did you type it in wrong or something when you made it..."
            },
            {
                sender: "Kel",
                text: "man. maybe I did."
            },
            {
                sender: "Kel",
                text: "anyways, aren't you excited for the actual present bro!"
            },
            {
                sender: "Rin",
                text: "wow!! what is it bro tonguemoji"
            },
            {
                sender: "Kel",
                text: "heh... let me get the key and you can open it."
            },
            {
                sender: "Kel",
                text: "err hold on, someone's spamming me rq"
            },

        ],
        xxxx: [
            {
                sender: "xxxx",
                text: "DUDE"
            },
            {
                sender: "xxxx",
                text: "DUDE"
            },
            {
                sender: "xxxx",
                text: "DUDE GET IN PLS"
            },
            {
                sender: "Kel",
                text: "what do you want bro stop spamming me."
            },
            {
                sender: "xxxx",
                text: "Uhh so you know how I was supposed to go get the key like ten minutes ago for your friend."
            },
            {
                sender: "Kel",
                text: "yeas... did something happen??"
            },
            {
                sender: "xxxx",
                text: "So, hypothetically, what would happen if the key were to be lost..."
            },
            {
                sender: "Kel",
                text: "LOL??? SORRY WHAT LMAOOO WDYM LOST"
            },
            {
                sender: "xxxx",
                text: "Okay bro, it's gone dude the key has gone missing it disappeared into thin air."
            },
            {
                sender: "Kel",
                text: "anyone tell you not to pick standup comedy for a job?"
            },
            {
                sender: "xxxx",
                text: "I'm not joking around. It's really missing."
            },
            {
                sender: "Kel",
                text: "I'm going to kill you."
            },
            {
                sender: "Kel",
                text: "how the hell is it missing when we tested it just fine an hour ago???"
            },
            {
                sender: "xxxx",
                text: "I don't know, but I swear it wasn't by my hands."
            },
            {
                sender: "Kel",
                text: "Yeah, okay. So what am I supposed to do now with her on the other end waiting for the key I mentioned?"
            },
            {
                sender: "xxxx",
                text: "Okay, luckily, although I can't give myself another key in time, I have made a backup before"
            },
            {
                sender: "xxxx",
                text: "There should be a key hidden within your friend's program. She just has to find it."
            },
            {
                sender: "Kel",
                text: "Hnn, okay I'll tell her about it."
            },
        ]
    }
};

let currentUser = "";
let currentBuddy = null;

let messengerUnlocked = false;
let messengerFailsafeStarted = false;
let delayedMessagesReleased = false;

// Messages that appear after the 90-second timer
const delayedMessengerMessages = [
    {
        sender: "Kelly",
        text: "Hi rin..."
    },
    {
        sender: "Kelly",
        text: "I can't give you the key at this moment, but no worries!"
    },
    {
        sender: "Kelly",
        text: "This gift has been programmed to store an extra key in the event this happened."
    },
    {
        sender: "Kelly",
        text: "You see the locked folder on your end?"
    },
    {
        sender: "Kelly",
        text: "To make this simple: Your main goal will be to find this secret key, and unlock the folder for your present!"
    }
];

function checkMessagePassword() {
    const username = document.getElementById("messageAccount").value;
    const password = document.getElementById("messagePassword").value;
    if (
        accounts[username] &&
        accounts[username].password === password
    ) {
        currentUser = username;
        messengerUnlocked = true;

        openApp("buddyWindow");
        closeApp("loginWindow");
        loadBuddies(currentUser);
    } else {
        document.getElementById("errorMessage").textContent =
            "Wow.. Can't recall your password? Try looking around";
    }
}

function loadBuddies(currentUser) {
    console.log(currentUser);
    console.log(accounts[currentUser]);
    const buddyList = document.getElementById("buddyList");
    buddyList.innerHTML = "";

    const userBuddies = accounts[currentUser].buddies;
    userBuddies.forEach(buddy => {
        const div = document.createElement("div");
        div.classList.add("conversations");
        div.innerText = buddy;
        div.addEventListener("click", function () {
            openConversation(buddy);
        });
        buddyList.appendChild(div);
    })
}

function renderConversation(buddy) {
    const convo = document.getElementById("chatMessages");
    convo.innerHTML = "";

    const buddyConvo = conversations[currentUser][buddy];

    buddyConvo.forEach(speech => {
        const div = document.createElement("div");

        const sender = document.createElement("span");
        sender.innerText = speech.sender + ": ";

        const message = document.createElement("span");
        message.innerText = speech.text;

        if (speech.sender === currentUser) {
            sender.classList.add("myMessage");
        } else {
            sender.classList.add("theirMessage");
        }

        div.appendChild(sender);
        div.appendChild(message);
        convo.appendChild(div);
    });
}

function openConversation(buddy) {
    currentBuddy = buddy;
    renderConversation(buddy);

    if (delayedMessagesReleased && buddy === "Kelly") {
        document.getElementById("messages")
            .classList.remove("messenger-alert");
    }
}

function releaseDelayedMessengerMessages() {

    if (delayedMessagesReleased) return;

    delayedMessagesReleased = true;

    conversations.Rin.Kelly.push(...delayedMessengerMessages);

    const messengerIcon = document.getElementById("messages");
    
    messengerIcon.classList.remove("messenger-alert");
    
    void messengerIcon.offsetWidth;
    
    messengerIcon.classList.add("messenger-alert");
    
    messengerNotificationSound.currentTime = 0;

    messengerNotificationSound.play().catch(error => {
        console.log("Notification sound could not play:", error);
    });

    const buddyWindow = document.getElementById("buddyWindow");

    if (
        buddyWindow.style.display !== "none" &&
        currentBuddy === "Kelly"
    ) {
        renderConversation("Kelly");
    }

    console.log("message received");
}

const icons = document.querySelectorAll(".icon");
const topBars = document.querySelectorAll(".topbar, .topbardoc");
const windows = document.querySelectorAll(".window");
const GRID_SIZE = 120;

let dragging = null;
let activeWindow = null;
let resizeWindow = null;
let offsetX = 0;
let offsetY = 0;
let startRow = 0;
let startCol = 0;
let mouseStartX = 0;
let mouseStartY = 0;
let startWidth = 0;
let startHeight = 0;
let deltaX = 0;
let deltaY = 0;

const apps = {
    musicApp: { row: 1, col: 0 },
    document_1: { row: 0, col: 0 },
    document_2: { row: 2, col: 1 },
    aliveFish: { row: 3, col: 4 },
    wrappedBook: { row: 3, col: 2 },
    keys: { row: null, col: null },
    messages: { row: 2, col: 0 },
    collage: { row: 3, col: 0 },
    whiteCat: { row: 3, col: 1 },
    minesweeper: { row: null, col: null },
    closedFolder: { row: 1, col: 1 },
    present: { row: null, col: null }
};

windows.forEach(win => {

    win.addEventListener("mousedown", function (event) {

        const rect = this.getBoundingClientRect();

        const nearRight = event.clientX >= rect.right - 16;
        const nearBottom = event.clientY >= rect.bottom - 16;

        if (!(nearRight && nearBottom)) return;

        event.preventDefault();

        resizeWindow = this;

        startMouseX = event.clientX;
        startMouseY = event.clientY;

        startWidth = this.offsetWidth;
        startHeight = this.offsetHeight;

    });

});

document.addEventListener("mousemove", function (event) {

    if (!resizeWindow) return;

    resizeWindow.style.width =
        startWidth + (event.clientX - startMouseX) + "px";

    resizeWindow.style.height =
        startHeight + (event.clientY - startMouseY) + "px";

});

document.addEventListener("mouseup", function () {

    resizeWindow = null;

});


topBars.forEach(bar => {
    bar.addEventListener("mousedown", function (event) {
        event.preventDefault();
        activeWindow = this.parentElement;
        console.log(activeWindow.id);
        const rect = activeWindow.getBoundingClientRect();
        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
    });
});

const notebook = document.getElementById("notebookWindow");

notebook.addEventListener("mousedown", function (event) {

    const rect = this.getBoundingClientRect();

    // Only drag when clicking the top 35px
    if (event.clientY > rect.top + 35) return;

    // Don't interfere with other controls
    if (event.target.closest("button")) return;

    event.preventDefault();

    activeWindow = this;

    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;

});

document.addEventListener("mousemove", function (event) {
    if (activeWindow == null) return;

    activeWindow.style.left = (event.clientX - offsetX) + "px";
    activeWindow.style.top = (event.clientY - offsetY) + "px";
});

document.addEventListener("mouseup", function (event) {
    if (activeWindow == null) return;

    activeWindow.style.left = (event.clientX - offsetX) + "px";
    activeWindow.style.top = (event.clientY - offsetY) + "px";

    console.log("finished");

    activeWindow = null;
})

function moveIcon(iconId) {
    const icon = document.getElementById(iconId);

    icon.style.left = apps[iconId].col * GRID_SIZE + "px";
    icon.style.top = apps[iconId].row * GRID_SIZE + "px";
};

for (const appName of Object.keys(apps)) {
    moveIcon(appName);
};

icons.forEach(icon => {
    icon.addEventListener("mousedown", function (event) {
        event.preventDefault();
        dragging = icon;
        const rect = icon.getBoundingClientRect();
        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
        startRow = apps[dragging.id].row;
        startCol = apps[dragging.id].col;
    });
});

document.addEventListener("mousemove", function (event) {
    if (dragging == null) return;

    dragging.style.left = (event.clientX - offsetX) + "px";
    dragging.style.top = (event.clientY - offsetY) + "px";
});

document.addEventListener("mouseup", function (event) {
    console.log("mouseup");
    if (dragging == null) return;
    const snapX = Math.round((event.clientX - offsetX) / GRID_SIZE) * GRID_SIZE;
    const snapY = Math.round((event.clientY - offsetY) / GRID_SIZE) * GRID_SIZE;

    const newRow = snapY / GRID_SIZE;
    const newCol = snapX / GRID_SIZE;

    let occupied = false;

    for (const appName of Object.keys(apps)) {

        if (appName == dragging.id) continue;
        if (
            apps[appName].row == newRow && apps[appName].col == newCol
        ) {
            occupied = true;
            break;
        }
    }
    if (occupied) {
        apps[dragging.id].row = startRow;
        apps[dragging.id].col = startCol;
    } else {
        apps[dragging.id].row = newRow;
        apps[dragging.id].col = newCol;
    }

    dragging.style.left = apps[dragging.id].col * GRID_SIZE + "px";
    dragging.style.top = apps[dragging.id].row * GRID_SIZE + "px";

    if (dragging.id == "aliveFish" && newCol == apps.whiteCat.col && newRow == apps.whiteCat.row) {
        console.log("fish found cat");

        let kitty;
        let fishy;

        kitty = document.getElementById("whiteCat");
        fishy = document.getElementById("aliveFish");

        kitty.remove();
        fishy.remove();

        delete apps.whiteCat;
        delete apps.aliveFish;

        newKeys = document.getElementById("keys");
        newKeys.style.display = "block";

        apps.keys.row = newRow;
        apps.keys.col = newCol;
        moveIcon("keys");

        keys.classList.remove("pop");

        void keys.offsetWidth;

        keys.classList.add("pop");
    };

    if (dragging.id == "whiteCat" && newCol == apps.aliveFish.col && newRow == apps.aliveFish.row) {
        console.log("cat found fish");

        let kitty;
        let fishy;

        kitty = document.getElementById("whiteCat");
        fishy = document.getElementById("aliveFish");

        kitty.remove();
        fishy.remove();

        delete apps.whiteCat;
        delete apps.aliveFish;

        newKeys = document.getElementById("keys");
        newKeys.style.display = "block";

        apps.keys.row = newRow;
        apps.keys.col = newCol;
        moveIcon("keys");

        keys.classList.remove("pop");

        void keys.offsetWidth;

        keys.classList.add("pop");
    };

    if (dragging.id == "keys" && newCol == apps.closedFolder.col && newRow == apps.closedFolder.row) {
        console.log("key found folder");

        let folder;
        let key;

        folder = document.getElementById("closedFolder");
        key = document.getElementById("keys");

        folder.remove();
        key.remove();

        delete apps.closedFolder;
        delete apps.keys;

        newMinesweeper = document.getElementById("minesweeper");
        newMinesweeper.style.display = "block";

        apps.minesweeper.row = newRow;
        apps.minesweeper.col = newCol;
        moveIcon("minesweeper");

        minesweeper.classList.remove("pop");

        void minesweeper.offsetWidth;

        minesweeper.classList.add("pop");
    };

    if (dragging.id == "closedFolder" && newCol == apps.keys.col && newRow == apps.keys.row) {
        console.log("folder found key");

        let folder;
        let key;

        folder = document.getElementById("closedFolder");
        key = document.getElementById("keys");

        folder.remove();
        key.remove();

        delete apps.closedFolder;
        delete apps.keys;

        newMinesweeper = document.getElementById("minesweeper");
        newMinesweeper.style.display = "block";

        apps.minesweeper.row = newRow;
        apps.minesweeper.col = newCol;
        moveIcon("minesweeper");

        minesweeper.classList.remove("pop");

        void minesweeper.offsetWidth;

        minesweeper.classList.add("pop");
    };

    console.log("finished");

    dragging = null;
});


const mineROWS = 16;
const mineCOLS = 16;
const mineBOMBS = 40;

let actualBombs = 0;
let board = [];


let minesweeperStage = 1;
let completedMineStages = [false, false];
let lastBuiltMineStage = 0;

function revealZeros(row, col, tiles) {
    if (
        row < 0 || row >= mineROWS ||
        col < 0 || col >= mineCOLS
    ) {
        return 0;
    }

    const index = row * mineCOLS + col;
    const tile = tiles[index];

    if (
        tile.dataset.revealed === "true" ||
        tile.dataset.flagged === "true"
    ) {
        return 0;
    }

    if (board[row][col] === -1) {
        return 0;
    }

    tile.dataset.revealed = "true";
    tile.style.backgroundColor = "pink";
    tile.textContent = board[row][col];

    let revealed = 1;

    if (board[row][col] !== 0) {
        return revealed;
    }

    for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
            if (r === 0 && c === 0) {
                continue;
            }

            revealed += revealZeros(
                row + r,
                col + c,
                tiles
            );
        }
    }

    return revealed;
}


const blinkFrames = [
    "images/eye1.PNG",
    "images/eye2.PNG",
    "images/eye3.PNG",
    "images/eye4.PNG",
    "images/eye3.PNG",
    "images/eye2.PNG",
    "images/eye1.PNG"
];

blinkFrames.forEach(src => {
    const img = new Image();
    img.src = src;
});

let eyeBlinkInterval;
let eyeBlinkTimeout;

function upgradeMinesweeperIcon() {
    const minesweeper = document.getElementById("minesweeper");
    const oldImage = minesweeper.querySelector("img");

    if (!oldImage || minesweeper.querySelector(".eye-tracker")) {
        return;
    }

    // Create the layered eye
    const eye = document.createElement("div");
    eye.className = "eye-tracker";

    eye.innerHTML = `
    <img src="images/iris.PNG" class="eye-x">
    <img src="images/eyeball.PNG" class="eye-iris">
    <img src="images/white.PNG" class="eye-white">
    <img src="images/eye1.PNG" class="eye-blink">
    `;

    oldImage.replaceWith(eye);

    // Start mouse tracking
    startEyeTracking(eye);
    blinkMinesweeperIcon();
}


function startEyeTracking(eye) {

    document.addEventListener("mousemove", function (event) {

        const rect = eye.getBoundingClientRect();
        
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        let dx = (event.clientX - centerX) / 250;
        let dy = (event.clientY - centerY) / 250;

        dx = Math.max(-1, Math.min(1, dx));
        dy = Math.max(-1, Math.min(1, dy));

        const whiteX = dx * 2;
        const whiteY = dy * 2;

        const irisX = dx * 6;
        const irisY = dy * 6;

        const xX = dx * 8;
        const xY = dy * 8;

        eye.style.setProperty("--white-x", whiteX + "px");
        eye.style.setProperty("--white-y", whiteY + "px");

        eye.style.setProperty("--iris-x", irisX + "px");
        eye.style.setProperty("--iris-y", irisY + "px");

        eye.style.setProperty("--x-x", xX + "px");
        eye.style.setProperty("--x-y", xY + "px");
    });
}

function blinkMinesweeperIcon() {
    clearTimeout(eyeBlinkTimeout);

    const eye = document.querySelector("#minesweeper .eye-tracker");
    if (!eye) return;

    const blink = eye.querySelector(".eye-blink");

    let frame = 0;

    blink.src = blinkFrames[0];

    function playBlink() {
        frame = 0;

        const animate = () => {
            blink.src = blinkFrames[frame];
            frame++;

            if (frame < blinkFrames.length) {
                eyeBlinkInterval = setTimeout(animate, 50);
            } else {
                blink.src = blinkFrames[0];

                eyeBlinkTimeout = setTimeout(
                    playBlink,
                    3000 + Math.random() * 3000
                );
            }
        };

        animate();
    }

    eyeBlinkTimeout = setTimeout(
        playBlink,
        3000 + Math.random() * 3000
    );
}

function completeMinesweeperStage(stage) {
    if (completedMineStages[stage - 1]) {
        return;
    }

    completedMineStages[stage - 1] = true;

    if (stage === 1) {
        console.log("STAGE 1 COMPLETE!");

        upgradeMinesweeperIcon();
        minesweeperStage = 2;

        openApp("mineNote1Window");

    } else {
        console.log("STAGE 2 COMPLETE!");

        document.getElementById("minesweeperWindow").style.display = "none";

        revealPresentIcon();
    }
}

function minesweeperBoard() {
    console.log("Building Minesweeper Stage " + minesweeperStage);

    const stage = minesweeperStage;
    lastBuiltMineStage = stage;

    let gameStatus = true;
    let tilesRevealed = 0;

    board = [];
    actualBombs = 0;

    const list = document.getElementById("minesweeperContainer");
    list.innerHTML = "";

    for (let row = 0; row < mineROWS; row++) {
        const newRow = [];

        for (let col = 0; col < mineCOLS; col++) {
            newRow.push(0);

            const div = document.createElement("div");
            div.classList.add("minecell");

            div.dataset.revealed = "false";
            div.dataset.flagged = "false";

            div.addEventListener("click", function () {
                if (
                    !gameStatus ||
                    minesweeperStage !== stage ||
                    div.dataset.revealed === "true" ||
                    div.dataset.flagged === "true"
                ) {
                    return;
                }

                const value = board[row][col];

                if (value === -1) {
                    div.style.backgroundColor = "red";
                    div.textContent = "💣";
                    gameStatus = false;
                    console.log("BOOM! Game over.");
                    return;
                }

                const tiles = list.querySelectorAll(".minecell");

                if (value === 0) {
                    tilesRevealed += revealZeros(row, col, tiles);
                } else {
                    div.dataset.revealed = "true";
                    div.style.backgroundColor = "pink";
                    div.textContent = value;
                    tilesRevealed++;
                }

                if (
                    tilesRevealed ===
                    mineROWS * mineCOLS - actualBombs
                ) {
                    gameStatus = false;
                    completeMinesweeperStage(stage);
                }
            });

            div.addEventListener("contextmenu", function (event) {
                event.preventDefault();

                if (
                    !gameStatus ||
                    minesweeperStage !== stage ||
                    stage !== 1 ||
                    div.dataset.revealed === "true"
                ) {
                    return;
                }

                const isFlagged = div.dataset.flagged === "true";

                div.dataset.flagged = String(!isFlagged);
                div.textContent = isFlagged ? "" : "🚩";
                div.style.backgroundColor = isFlagged ? "gray" : "#ffd966";
            });

            list.appendChild(div);
        }

        board.push(newRow);
    }

    while (actualBombs < mineBOMBS) {
        const randomRow = Math.floor(Math.random() * mineROWS);
        const randomCol = Math.floor(Math.random() * mineCOLS);

        if (board[randomRow][randomCol] === -1) {
            continue;
        }

        board[randomRow][randomCol] = -1;
        actualBombs++;
    }

    for (let row = 0; row < mineROWS; row++) {
        for (let col = 0; col < mineCOLS; col++) {
            if (board[row][col] === -1) {
                continue;
            }

            let bombsFound = 0;

            for (let r = -1; r <= 1; r++) {
                for (let c = -1; c <= 1; c++) {
                    const neighbourRow = row + r;
                    const neighbourCol = col + c;

                    if (
                        neighbourRow >= 0 &&
                        neighbourRow < mineROWS &&
                        neighbourCol >= 0 &&
                        neighbourCol < mineCOLS &&
                        board[neighbourRow][neighbourCol] === -1
                    ) {
                        bombsFound++;
                    }
                }
            }

            board[row][col] = bombsFound;
        }
    }

    console.log("Board ready. Bombs:", actualBombs);
}

const minesweeperIcon = document.getElementById("minesweeper");

if (minesweeperIcon) {
    minesweeperIcon.addEventListener("dblclick", function () {
        if (
            lastBuiltMineStage !== minesweeperStage &&
            !completedMineStages[minesweeperStage - 1]
        ) {
            minesweeperBoard();
        }
    });
}

minesweeperBoard();

function revealPresentIcon() {
    const minesweeper = document.getElementById("minesweeper");

    if (!minesweeper) return;

    clearInterval(eyeBlinkInterval);
    clearTimeout(eyeBlinkTimeout);

    const presentImage = document.createElement("img");
    presentImage.src = "images/PresentIcon.png";
    presentImage.alt = "Present";

    const oldImage = minesweeper.querySelector(".eye-tracker") ||
        minesweeper.querySelector("img");

    if (oldImage) {
        oldImage.replaceWith(presentImage);
    } else {
        minesweeper.prepend(presentImage);
    }

    const label = minesweeper.querySelector("div");

    if (label) {
        label.textContent = "Last Message!";
    }

    minesweeper.ondblclick = function () {
        openApp("presentWindow");
    };
}


const notebookPages = [
    `
        <h2>Rin's Yearly Wrapped</h2>
        <p>Strap up Rin (literally)</p>
        <p>So far, a total of 0 people have opened THIS wrapped.</p>
        <p>So congratulations on being the first!</p>
        <p>Now, let's see what YOU did this entire year...</p>
    `,

    `
        <h2>Starting off strong!</h2>
        <p>You decided to BAKA up in February</p>
        <img src="images/1.jpg">
        <p>Have you no shame rin?</p>
    `,

    `
        <h2>Not sure what made you say this...</h2>
        <p>Guess you couldn't stop being strange for 1 year, huh?</p>
        <img src="images/2.jpg">
        <p>This made things...</p>
        <img src="images/2.1.jpg">
        <p>LOLOOLOOLOOL!!@@^@!</p>
    `,
    `
        <h2>Apparently you were a pretty fake friend too</h2>
        <img src="images/fake.png">
        <p>Can't even recognize a friend?</p>
        <p>I expected better from you bro...</p>
    `,
    `
        <h2>Very cold-hearted</h2>
        <p>I can't believe you aren't willing to fight for the people!!</p>
        <img src="images/4.jpg">
        <p>That was the least you could've done</p>
    `,
    `
        <h2>No one told me...</h2>
        <p>That I would have to deal with miss drama queen</p>
        <img src="images/9.jpg">
    `,
    `
        <h2>Let's consolidate</h2>
        <p>This year, you have...</p>
        <p>Tried to act cute too many times.</p>
        <img src="images/10.jpg">
        <img src="images/12.jpg">
        <p>Did it work?</p>
        <p>No.</p>
        <p>But we both know, you'll continue to do it anyways.</p>
        <br><br>
        <p>You also tried being funny</p>
        <img src="images/7.jpg">
        <img src="images/7.1.jpg">
        <p>You didn't succeed, as per usual.</p>
        <br><br>
        <p>You have tried to use me for money one too many times</p>
        <img src="images/11.jpg">
        <p>Text me when you get your 6-figure salary for US to start spending <3</p>
        <br><br>
        <p>You also failed to destroy me in games. Every. Single. Time.</p>
        <p>Here's a picture of your latest loss:</p>
        <img src="images/win.png">
        <p>+ An image of my failed attempt</p>
        <img src="images/fail.png">
        <br><br>
        <p>Finally, you tried to lump US together the moment I turned 19...</p>
        <img src="images/5.jpg">
        <p>We are no longer 19 buddies little rinnery... You've grown old.</p>
        <p>Heh, enjoy your new age for awhile before we become 20 yr old buddies again</p>
    `,
    `
        <h2>Last Page</h2>
        <p>Those were just a few pictures of what you've done over the year.</p>
        <p>I hope you will look back and work on self-improvement next year rinnery.</p>
        <img src="images/congrats.png">
    `
];

let currentNotebookPage = 0;

function displayNotebookPage() {
    document.getElementById("notebookPage").innerHTML =
        notebookPages[currentNotebookPage];

    document.getElementById("pageNumber").textContent =
        `${currentNotebookPage + 1} / ${notebookPages.length}`;
}

function nextPage() {
    if (currentNotebookPage < notebookPages.length - 1) {
        currentNotebookPage++;
        displayNotebookPage();
    }
}

function previousPage() {
    if (currentNotebookPage > 0) {
        currentNotebookPage--;
        displayNotebookPage();
    }
}

displayNotebookPage();
