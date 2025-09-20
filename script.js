document.addEventListener("DOMContentLoaded", function() {
    const quoteDisplay = document.getElementById("quoteDisplay");
    const submitBtn = document.getElementById("submitBtn");
    const resetBtn = document.getElementById("resetBtn");
    const userEnteredInput = document.getElementById("quoteInput");
    const result = document.getElementById("result");
    const timer = document.getElementById("timer");
    const spinner = document.getElementById("spinner");
    const startBtn = document.getElementById("startBtn");

    let time = 0;
    let timeInterval = null;

    function fetchQuote() {
        const url = "https://apis.ccbp.in/random-quote";
        fetch(url)
            .then(response => response.json())
            .then(data => {
                quoteDisplay.textContent = data.content;
            });
        resetTimer();
    }

    function resetTimer() {
        clearInterval(timeInterval);
        time = 0;
        timer.textContent = time;
        userEnteredInput.value = "";
        result.textContent = "";
        spinner.classList.add("d-none");
    }

    function startTimer() {
        if (timeInterval) return; // prevent multiple intervals
        timeInterval = setInterval(() => {
            time += 1;
            timer.textContent = time;
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timeInterval);
        timeInterval = null;
    }

    userEnteredInput.addEventListener("keydown", startTimer);

    startBtn.addEventListener("click", fetchQuote);

    submitBtn.addEventListener("click", function() {
        spinner.classList.remove("d-none");
        if (quoteDisplay.textContent.trim() === userEnteredInput.value.trim()) {
            stopTimer();
            result.textContent = `You typed the sentence in ${time} seconds.`;
            result.className = "color-success";
        } else {
            result.textContent = "Your typing is incorrect. Try again.";
            result.className = "color-error";
        }
        spinner.classList.add("d-none");
    });

    resetBtn.addEventListener("click", fetchQuote);

    fetchQuote();
});