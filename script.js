
// ======================================
// CURRENCY X - LIVE CURRENCY CONVERTER
// ======================================

const API_URL = "https://api.frankfurter.dev/v2/rate";

const flags = {
    INR: "india.webp",
    USD: "us.webp",
    EUR: "eur.webp",
    GBP: "uk.webp",
    JPY: "japan.webp",
    AUD: "Australia.webp",
    CAD: "Canada.webp",
    CHF: "switz.webp",
    CNY: "China.webp",
    AED: "UAE.webp"
};


// HTML ELEMENTS

const amountInput = document.getElementById("amt");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");

const resultElement = document.getElementById("result");
const convertButton = document.getElementById("btn");
const swapButton = document.getElementById("swap");

const leftImage = document.getElementById("leftimage");
const rightImage = document.getElementById("rightimage");

const historyElement = document.getElementById("history");
const clearButton = document.getElementById("clear-history");
const rateStatus = document.getElementById("rate-status");


// ======================================
// UPDATE FLAGS
// ======================================

function updateFlags() {

    leftImage.src = flags[fromSelect.value];
    leftImage.alt = fromSelect.value + " flag";

    rightImage.src = flags[toSelect.value];
    rightImage.alt = toSelect.value + " flag";
}


// ======================================
// CURRENCY CONVERSION
// ======================================

async function convertCurrency() {

    const amountText = amountInput.value.trim();
    const amount = Number(amountText);

    const from = fromSelect.value;
    const to = toSelect.value;

    if (
        amountText === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        resultElement.textContent =
            "Please enter a valid amount greater than zero.";

        return;
    }


    // SAME CURRENCY

    if (from === to) {

        resultElement.textContent =
            `${amount.toLocaleString("en-IN")} ${from} = ${amount.toLocaleString("en-IN")} ${to}`;

        rateStatus.textContent = "Exchange rate: 1";

        saveHistory(amount, from, amount, to);

        return;
    }


    // LOADING

    convertButton.disabled = true;
    convertButton.textContent = "Fetching exchange rate...";

    resultElement.textContent = "Loading...";

    rateStatus.textContent = "Connecting to exchange rate service...";


    try {

        const url =
            `${API_URL}/${from.toLowerCase()}/${to.toLowerCase()}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Exchange rate unavailable.");
        }

        const data = await response.json();

        const exchangeRate = Number(data.rate);

        if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
            throw new Error("Invalid exchange rate.");
        }

        const convertedAmount = amount * exchangeRate;


        // DISPLAY RESULT

        resultElement.textContent =
            `${amount.toLocaleString("en-IN")} ${from} = ${convertedAmount.toLocaleString(
                "en-IN",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 4
                }
            )} ${to}`;


        // RATE DETAILS

        rateStatus.textContent =
            `1 ${from} = ${exchangeRate.toFixed(6)} ${to} | Rate date: ${data.date}`;


        // SAVE HISTORY

        saveHistory(amount, from, convertedAmount, to);


    } catch (error) {

        console.error(error);

        resultElement.textContent =
            "Unable to fetch exchange rates. Please try again.";

        rateStatus.textContent =
            "Check your internet connection or try another currency pair.";

    } finally {

        convertButton.disabled = false;
        convertButton.textContent = "Convert Currency →";

    }

}


// ======================================
// SWAP CURRENCIES
// ======================================

function swapCurrencies() {

    const previousFrom = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;

    updateFlags();

    if (amountInput.value.trim() !== "") {
        convertCurrency();
    }

}


// ======================================
// GET HISTORY
// ======================================

function getHistory() {

    try {

        const history = JSON.parse(
            localStorage.getItem("currencyHistory")
        );

        return Array.isArray(history) ? history : [];

    } catch (error) {

        return [];

    }

}


// ======================================
// SAVE HISTORY
// ======================================

function saveHistory(amount, from, converted, to) {

    let history = getHistory();

    history.unshift({

        amount: amount,
        from: from,
        converted: converted,
        to: to,
        date: new Date().toLocaleString()

    });

    history = history.slice(0, 10);

    try {

        localStorage.setItem(
            "currencyHistory",
            JSON.stringify(history)
        );

    } catch (error) {

        console.error("Unable to save history:", error);

    }

    displayHistory();

}


// ======================================
// DISPLAY HISTORY
// ======================================

function displayHistory() {

    if (!historyElement) return;

    const history = getHistory();

    historyElement.innerHTML = "";

    if (history.length === 0) {

        historyElement.textContent =
            "No conversion history yet.";

        return;

    }

    history.forEach(item => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.textContent =
            `${item.amount} ${item.from} → ${Number(item.converted).toFixed(2)} ${item.to} | ${item.date}`;

        historyElement.appendChild(div);

    });

}


// ======================================
// CLEAR HISTORY
// ======================================

function clearHistory() {

    localStorage.removeItem("currencyHistory");

    displayHistory();

    resultElement.textContent =
        "Conversion history cleared.";

    rateStatus.textContent = "";

}


// ======================================
// EVENT LISTENERS
// ======================================

convertButton.addEventListener("click", convertCurrency);

fromSelect.addEventListener("change", updateFlags);

toSelect.addEventListener("change", updateFlags);

swapButton.addEventListener("click", swapCurrencies);

clearButton.addEventListener("click", clearHistory);


// ======================================
// INITIALIZE
// ======================================

updateFlags();

displayHistory();
// DARK MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

        localStorage.setItem("currencyTheme", isDark ? "dark" : "light");
    });

    if (localStorage.getItem("currencyTheme") === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light Mode";
    }
}