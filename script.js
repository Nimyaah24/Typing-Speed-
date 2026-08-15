// ==============================
// SENTENCES
// ==============================

const sentences = [

    "The quick brown fox jumps over the lazy dog.",

    "Practice makes progress when you stay consistent.",

    "Great things take time and patience to achieve.",

    "Learning to type faster can improve your productivity.",

    "Focus on accuracy first and speed will follow.",

    "Every small improvement brings you closer to your goal.",

    "Technology becomes powerful when creativity meets logic.",

    "Never stop learning because every day is a new opportunity.",

    "Simple practice every day can create amazing results."

];


// ==============================
// ELEMENTS
// ==============================

const textDisplay =
    document.getElementById("textDisplay");

const typingInput =
    document.getElementById("typingInput");

const timerElement =
    document.getElementById("timer");

const wpmElement =
    document.getElementById("wpm");

const accuracyElement =
    document.getElementById("accuracy");

const progressElement =
    document.getElementById("progress");

const progressText =
    document.getElementById("progressText");

const restartBtn =
    document.getElementById("restartBtn");

const resultCard =
    document.getElementById("resultCard");

const finalWpm =
    document.getElementById("finalWpm");

const finalAccuracy =
    document.getElementById("finalAccuracy");

const finalTime =
    document.getElementById("finalTime");

const tryAgainBtn =
    document.getElementById("tryAgainBtn");

const statusText =
    document.querySelector(".status");


// ==============================
// VARIABLES
// ==============================

let currentSentence = "";

let startTime = null;

let timerInterval = null;

let testStarted = false;

let finished = false;


// ==============================
// RANDOM SENTENCE
// ==============================

function getRandomSentence() {

    const randomIndex =
        Math.floor(
            Math.random() * sentences.length
        );

    return sentences[randomIndex];
}


// ==============================
// LOAD SENTENCE
// ==============================

function loadSentence() {

    currentSentence =
        getRandomSentence();

    textDisplay.innerHTML = "";


    currentSentence
        .split("")
        .forEach((character, index) => {

            const span =
                document.createElement("span");

            span.textContent =
                character;

            if (index === 0) {

                span.classList.add(
                    "current"
                );
            }

            textDisplay.appendChild(span);

        });
}


// ==============================
// START TIMER
// ==============================

function startTimer() {

    startTime =
        Date.now();


    timerInterval =
        setInterval(() => {

            const elapsed =
                Date.now() - startTime;


            const seconds =
                Math.floor(
                    elapsed / 1000
                );


            timerElement.textContent =
                String(seconds)
                    .padStart(2, "0");


            calculateStats();

        }, 100);

}


// ==============================
// CALCULATE STATS
// ==============================

function calculateStats() {

    if (!startTime) {

        return;
    }


    const typed =
        typingInput.value;


    const elapsed =
        (Date.now() - startTime) / 1000;


    if (elapsed <= 0) {

        return;
    }


    // WPM

    const words =
        typed.length / 5;


    const minutes =
        elapsed / 60;


    const wpm =
        Math.round(
            words / minutes
        );


    wpmElement.textContent =
        Number.isFinite(wpm)
            ? wpm
            : 0;


    // ACCURACY

    let correct = 0;


    for (
        let i = 0;
        i < typed.length;
        i++
    ) {

        if (
            typed[i] ===
            currentSentence[i]
        ) {

            correct++;

        }

    }


    const accuracy =
        typed.length === 0
            ? 100
            : Math.round(
                (correct / typed.length) * 100
            );


    accuracyElement.textContent =
        accuracy + "%";


    // PROGRESS

    const progress =
        Math.min(
            100,
            Math.round(
                (typed.length /
                    currentSentence.length) *
                100
            )
        );


    progressElement.style.width =
        progress + "%";


    progressText.textContent =
        progress + "%";
}


// ==============================
// UPDATE TEXT COLORS
// ==============================

function updateTextDisplay() {

    const typed =
        typingInput.value;


    const spans =
        textDisplay.querySelectorAll(
            "span"
        );


    spans.forEach(
        (span, index) => {

            span.classList.remove(
                "correct",
                "incorrect",
                "current"
            );


            if (
                index < typed.length
            ) {

                if (
                    typed[index] ===
                    currentSentence[index]
                ) {

                    span.classList.add(
                        "correct"
                    );

                } else {

                    span.classList.add(
                        "incorrect"
                    );
                }

            }


            if (
                index === typed.length
            ) {

                span.classList.add(
                    "current"
                );
            }

        }
    );
}


// ==============================
// INPUT EVENT
// ==============================

typingInput.addEventListener(
    "input",
    function() {

        if (finished) {

            return;
        }


        // Start timer on first character

        if (
            !testStarted &&
            typingInput.value.length > 0
        ) {

            testStarted = true;

            startTimer();

            statusText.innerHTML =
                `
                <span class="status-dot"></span>
                Typing...
                `;
        }


        updateTextDisplay();

        calculateStats();


        // Finish when sentence completed

        if (
            typingInput.value.length >=
            currentSentence.length
        ) {

            finishTest();
        }

    }
);


// ==============================
// FINISH TEST
// ==============================

function finishTest() {

    if (finished) {

        return;
    }


    finished = true;


    clearInterval(
        timerInterval
    );


    typingInput.disabled =
        true;


    calculateStats();


    const finalTimeValue =
        Math.max(
            1,
            Math.floor(
                (Date.now() - startTime) /
                1000
            )
        );


    finalWpm.textContent =
        wpmElement.textContent;


    finalAccuracy.textContent =
        accuracyElement.textContent;


    finalTime.textContent =
        finalTimeValue + "s";


    resultCard.classList.remove(
        "hidden"
    );


    statusText.innerHTML =
        `
        <span class="status-dot"></span>
        Complete
        `;


    resultCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ==============================
// RESET TEST
// ==============================

function resetTest() {

    clearInterval(
        timerInterval
    );


    startTime = null;

    timerInterval = null;

    testStarted = false;

    finished = false;


    typingInput.value = "";

    typingInput.disabled = false;


    timerElement.textContent =
        "00";

    wpmElement.textContent =
        "0";

    accuracyElement.textContent =
        "100%";


    progressElement.style.width =
        "0%";

    progressText.textContent =
        "0%";


    resultCard.classList.add(
        "hidden"
    );


    statusText.innerHTML =
        `
        <span class="status-dot"></span>
        Ready
        `;


    loadSentence();


    typingInput.focus();

}


// ==============================
// BUTTONS
// ==============================

restartBtn.addEventListener(
    "click",
    resetTest
);


tryAgainBtn.addEventListener(
    "click",
    resetTest
);


// ==============================
// INITIAL LOAD
// ==============================

loadSentence();