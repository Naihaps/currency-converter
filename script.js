
/* =========================================
   CURRENCYX - CURRENCY CONVERTER
========================================= */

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

const amountInput = document.getElementById("amt");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");

const leftImage = document.getElementById("leftimage");
const rightImage = document.getElementById("rightimage");

const convertButton = document.getElementById("btn");
const swapButton = document.getElementById("swap");

const resultBox = document.getElementById("result");
const rateStatus = document.getElementById("rate-status");

const historyContainer = document.getElementById("history");
const clearHistoryButton = document.getElementById("clear-history");

const HISTORY_KEY = "currencyHistory";

/* SAFE LOCAL STORAGE */

function getHistory() {
    try {
        const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        return Array.isArray(history) ? history : [];
    } catch (error) {
        return [];
    }
}

function saveHistory(history) {
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
        console.error("Unable to save history:", error);
    }
}

/* UPDATE FLAGS */

function updateFlags() {
    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    leftImage.src = flags[fromCurrency] || "";
    rightImage.src = flags[toCurrency] || "";

    leftImage.alt = fromCurrency + " flag";
    rightImage.alt = toCurrency + " flag";
}

fromSelect.addEventListener("change", updateFlags);
toSelect.addEventListener("change", updateFlags);

/* SWAP CURRENCIES */

swapButton.addEventListener("click", function () {
    const oldFrom = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = oldFrom;

    updateFlags();

    resultBox.innerHTML = `
        <span class="small-label">CURRENCIES SWAPPED</span>
        <h2>${fromSelect.value} ⇄ ${toSelect.value}</h2>
        <p>Enter an amount and convert again.</p>
    `;

    rateStatus.textContent = "Currency selection updated.";
});

/* DISPLAY RESULT */

function showMessage(title, message) {
    resultBox.innerHTML = `
        <span class="small-label">CURRENCYX RESULT</span>
        <h2>${title}</h2>
        <p>${message}</p>
    `;
}

/* CONVERT CURRENCY */

async function convertCurrency() {
    const amount = Number(amountInput.value);

    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    if (!amountInput.value.trim() || !Number.isFinite(amount) || amount <= 0) {
        showMessage("Invalid amount", "Please enter an amount greater than zero.");
        rateStatus.textContent = "Check your amount and try again.";
        return;
    }

    if (fromCurrency === toCurrency) {
        const formattedAmount = new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(amount);

        showMessage(
            `${formattedAmount} ${toCurrency}`,
            "Both selected currencies are the same."
        );

        rateStatus.textContent = "Exchange rate: 1 (same currency).";
        addToHistory(amount, fromCurrency, amount, toCurrency);
        return;
    }

    convertButton.disabled = true;
    convertButton.textContent = "Converting...";

    showMessage("Please wait...", "Getting the latest available reference rate.");
    rateStatus.textContent = "Connecting to exchange-rate service...";

    try {
        const response = await fetch(
            `${API_URL}/${fromCurrency}/${toCurrency}`
        );

        if (!response.ok) {
            throw new Error("Exchange rate is currently unavailable.");
        }

        const data = await response.json();

        if (!Number.isFinite(data.rate)) {
            throw new Error("Invalid exchange rate received.");
        }

        const convertedAmount = amount * data.rate;

        const formattedInput = new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(amount);

        const formattedOutput = new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(convertedAmount);

        const formattedRate = new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 6
        }).format(data.rate);

        resultBox.innerHTML = `
            <span class="small-label">YOUR CONVERSION RESULT</span>
            <h2>${formattedOutput} ${toCurrency}</h2>
            <p>${formattedInput} ${fromCurrency} = ${formattedOutput} ${toCurrency}</p>
        `;

        rateStatus.textContent =
            `1 ${fromCurrency} = ${formattedRate} ${toCurrency}` +
            (data.date ? ` | Rate date: ${data.date}` : "");

        addToHistory(amount, fromCurrency, convertedAmount, toCurrency);

    } catch (error) {
        showMessage("Conversion failed", error.message);
        rateStatus.textContent = "Please check your connection and try again.";
    } finally {
        convertButton.disabled = false;
        convertButton.innerHTML = 'Convert Currency <span>↗</span>';
    }
}

convertButton.addEventListener("click", convertCurrency);

/* CONVERSION HISTORY */

function addToHistory(amount, from, converted, to) {
    const history = getHistory();

    history.unshift({
        amount,
        from,
        converted,
        to,
        date: new Date().toLocaleString()
    });

    saveHistory(history.slice(0, 10));
    displayHistory();
}

function displayHistory() {
    const history = getHistory();

    if (history.length === 0) {
        historyContainer.innerHTML = `
            <p class="empty-history">
                Your recent conversions will appear here.
            </p>
        `;
        return;
    }

    historyContainer.innerHTML = "";

    history.forEach(item => {
        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const conversionText = document.createElement("strong");
        conversionText.textContent =
            `${item.amount} ${item.from} → ${Number(item.converted).toFixed(2)} ${item.to}`;

        const dateText = document.createElement("span");
        dateText.textContent = item.date;

        historyItem.append(conversionText, dateText);
        historyContainer.appendChild(historyItem);
    });
}

/* CLEAR HISTORY */

clearHistoryButton.addEventListener("click", function () {
    saveHistory([]);
    displayHistory();
});

/* INITIALIZE */

updateFlags();
displayHistory();
// FAVOURITE CURRENCY FUNCTIONALITY

document.querySelectorAll(".favorite-btn").forEach(button => {

    button.addEventListener("click", function () {

        const currency = this.dataset.currency;

        if (from) {
            from.value = currency;
        }

        if (to) {
            to.value = currency === "INR" ? "USD" : "INR";
        }

        updateFlags();

        document.querySelectorAll(".favorite-btn").forEach(btn => {
            btn.classList.remove("active-favorite");
        });

        this.classList.add("active-favorite");

    });

});