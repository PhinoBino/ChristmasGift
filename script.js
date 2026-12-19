/* Settings */

const PASSWORD = "Querencia";

const FIRST_DAY = 20;
const LAST_DAILY_MESSAGE = 30;
const FINAL_LETTER_DATE = 31;

// TEMPORARY TEST MODE
// Keep true while testing.
// Change to false before sharing the website with Tony.
const TEST_MODE = false;


/* HTML elements */

const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");

const passwordScreen = document.getElementById("password-screen");
const dailyScreen = document.getElementById("daily-screen");
const noteScreen = document.getElementById("note-screen");
const finalLetterScreen = document.getElementById("final-letter-screen");

const daysContainer = document.getElementById("days-container");

const noteDate = document.getElementById("note-date");
const noteTitle = document.getElementById("note-title");
const noteVerse = document.getElementById("note-verse");
const noteReference = document.getElementById("note-reference");
const noteText = document.getElementById("note-text");

const noteBackButton = document.getElementById("note-back-button");
const noteBackBottom = document.getElementById("note-back-bottom");
const letterBackButton = document.getElementById("letter-back-button");


/* Date functions */

function getToday() {
    const now = new Date();

    return new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );
}

function isDecember2026() {
    const today = getToday();

    return (
        today.getFullYear() === 2026 &&
        today.getMonth() === 11
    );
}


/* Screen navigation */

function showScreen(screenToShow) {

    const screens = [
        passwordScreen,
        dailyScreen,
        noteScreen,
        finalLetterScreen
    ];

    screens.forEach(screen => {

        const shouldHide = screen !== screenToShow;

        screen.hidden = shouldHide;
        screen.classList.toggle("hidden", shouldHide);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Password check */

passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === PASSWORD) {

        passwordError.textContent = "";

        showScreen(dailyScreen);

        displayAvailableDays();

        startCountdown();

    } else {

        passwordError.textContent =
            "Not quite! Try again, handsome. 🤍";

        passwordInput.value = "";

        passwordInput.focus();

    }

});


/* Create calendar */

function displayAvailableDays() {

    daysContainer.innerHTML = "";

    const today = getToday();
    const currentDay = today.getDate();
    const correctYear = isDecember2026();

    for (let day = FIRST_DAY; day <= LAST_DAILY_MESSAGE; day++) {

        const button = document.createElement("button");

        button.classList.add("day-button");

        // TEST MODE opens every daily message.
        const isAvailable =
            TEST_MODE || (correctYear && currentDay >= day);

        button.innerHTML = `
            <span class="day-number">${day}</span>

            <span class="day-month">DECEMBER</span>

            <span class="day-status">
                ${isAvailable ? "♡ OPEN" : "✧ LOCKED"}
            </span>
        `;

        button.disabled = !isAvailable;

        if (isAvailable) {

            button.addEventListener("click", function() {

                displayNote(day);

            });

        }

        daysContainer.appendChild(button);

    }


    // Final letter - December 31

    const letterButton = document.createElement("button");

    letterButton.classList.add("day-button", "final-day");

    const isLetterAvailable =
        TEST_MODE || (correctYear && currentDay >= FINAL_LETTER_DATE);

    letterButton.innerHTML = `
        <span class="day-number">31</span>

        <span class="day-month">DECEMBER</span>

        <span class="day-status">
            ${isLetterAvailable ? "♡ OPEN" : "✧ LOCKED"}
        </span>
    `;

    letterButton.disabled = !isLetterAvailable;

    if (isLetterAvailable) {

        letterButton.addEventListener("click", function() {

            showScreen(finalLetterScreen);

        });

    }

    daysContainer.appendChild(letterButton);

}


/* Open daily message */

function displayNote(day) {

    const message = dailyMessages[day];

    if (!message) {
        console.error(`Message for day ${day} was not found.`);
        return;
    }

    noteDate.textContent =
        `DECEMBER ${day}, 2026`;

    noteTitle.textContent =
        message.title;

    // Hide the verse area when a message has no Bible verse.
    noteVerse.hidden = !message.verse;
    noteReference.hidden = !message.reference;

    noteVerse.textContent =
        message.verse ? `"${message.verse}"` : "";

    noteReference.textContent =
        message.reference || "";

    noteText.textContent =
        message.text;

    showScreen(noteScreen);

}


/* Back to calendar */

function goBackToCalendar() {

    showScreen(dailyScreen);

    displayAvailableDays();

}

noteBackButton.addEventListener("click", goBackToCalendar);

noteBackBottom.addEventListener("click", goBackToCalendar);

letterBackButton.addEventListener("click", goBackToCalendar);


/* Countdown */

let countdownInterval = null;

function startCountdown() {

    // Prevent multiple countdown intervals.

    if (countdownInterval !== null) {
        clearInterval(countdownInterval);
    }

    function updateCountdown() {

        const now = new Date();

        const targetDate = new Date(
            2026,
            11,
            31,
            0,
            0,
            0
        );

        let difference = targetDate.getTime() - now.getTime();

        if (difference < 0) {
            difference = 0;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        document.getElementById("countdown-days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("countdown-hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("countdown-minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("countdown-seconds").textContent =
            String(seconds).padStart(2, "0");

    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);

}


/* Initial Page */

showScreen(passwordScreen);
