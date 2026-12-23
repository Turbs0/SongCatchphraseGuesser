// Replace these example names and filenames with your five bands.
const bands = [
    { name: "Queen", image: "assets/images/band1.png", song: "assets/songs/band1.mp3" },
    { name: "Status Quo", image: "assets/images/band2.png", song: "assets/songs/band2.mp3" },
    { name: "The Beatles", image: "assets/images/band3.png", song: "assets/songs/band3.mp3" },
    { name: "Dire Straits", image: "assets/images/band4.png", song: "assets/songs/band4.mp3" },
    { name: "Steel Eye Span", image: "assets/images/band5.png", song: "assets/songs/band5.mp3" }
];

const totalSquares = 8;

let currentRound = 0;
let boxesRemaining = totalSquares;
let roundWon = false;
let songStarted = false;

const bandImage = document.getElementById("band-image");
const tilesContainer = document.getElementById("tiles");
const boxesLeft = document.getElementById("boxes-left");
const roundNumber = document.getElementById("round-number");
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const message = document.getElementById("message");
const nextButton = document.getElementById("next-button");
const bandSong = document.getElementById("band-song");

function startRound() {
    const band = bands[currentRound];

    boxesRemaining = totalSquares;
    roundWon = false;
    songStarted = false;

    bandImage.style.display = "block";
    tilesContainer.style.display = "grid";
    guessInput.style.display = "inline-block";
    guessButton.style.display = "inline-block";

    bandImage.src = band.image;

    bandSong.pause();
    bandSong.currentTime = 0;
    bandSong.src = band.song;
    bandSong.load();

    roundNumber.textContent = `Round ${currentRound + 1} of ${bands.length}`;
    boxesLeft.textContent = `Boxes left: ${boxesRemaining}`;
    message.textContent = "Who is the band?";

    guessInput.value = "";
    guessInput.disabled = false;
    guessButton.disabled = false;
    nextButton.hidden = true;

    tilesContainer.innerHTML = "";

    for (let i = 0; i < totalSquares; i++) {
        const tile = document.createElement("div");
        tile.classList.add("tile");

        tile.addEventListener("click", function () {
            if (roundWon || tile.classList.contains("revealed")) return;

            tile.classList.add("revealed");
            boxesRemaining--;
            boxesLeft.textContent = `Boxes left: ${boxesRemaining}`;

            // Start the band's song when only two boxes remain.
            if (boxesRemaining === 2 && !songStarted) {
                songStarted = true;
                bandSong.volume = 0.4;
                bandSong.play().catch(() => {
                    message.textContent = "The song couldn't play. Check the audio file.";
                });
            }
        });

        tilesContainer.appendChild(tile);
    }
}

function checkGuess() {
    if (roundWon) return;

    const guess = guessInput.value.trim().toLowerCase();
    const answer = bands[currentRound].name.toLowerCase();

    if (!guess) {
        message.textContent = "Type a band name first!";
        return;
    }

    if (guess === answer) {
        roundWon = true;
        message.textContent = "CORRECT! WELL DONE!";
        guessInput.disabled = true;
        guessButton.disabled = true;
        bandSong.pause();

        nextButton.textContent = currentRound === bands.length - 1 ? "FINISH" : "NEXT ROUND";
        nextButton.hidden = false;
    } else {
        message.textContent = "Not quite! Have another guess...";
        guessInput.value = "";
        guessInput.focus();
    }
}

function nextRound() {
    if (currentRound === bands.length - 1) {
        message.textContent = "YOU'VE COMPLETED THE GAME!";
        roundNumber.textContent = "GAME OVER";
        nextButton.hidden = true;
        bandImage.style.display = "none";
        tilesContainer.style.display = "none";
        boxesLeft.textContent = "";
        guessInput.style.display = "none";
        guessButton.style.display = "none";
        bandSong.pause();
        return;
    }

    currentRound++;
    startRound();
}

guessButton.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") checkGuess();
});

nextButton.addEventListener("click", nextRound);

startRound();
