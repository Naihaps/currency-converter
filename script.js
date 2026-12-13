
// ======================================
// CURRENCYX - INTERACTIVE WEBSITE
// ======================================

const API_URL = "https://api.frankfurter.dev/v2/rate";

const currencies = [
    { code: "INR", name: "Indian Rupee", flag: "india.webp" },
    { code: "USD", name: "US Dollar", flag: "us.webp" },
    { code: "EUR", name: "Euro", flag: "eur.webp" },
    { code: "GBP", name: "British Pound", flag: "uk.webp" },
    { code: "JPY", name: "Japanese Yen", flag: "japan.webp" },
    { code: "AUD", name: "Australian Dollar", flag: "Australia.webp" },
    { code: "CAD", name: "Canadian Dollar", flag: "Canada.webp" },
    { code: "CHF", name: "Swiss Franc", flag: "switz.webp" },
    { code: "CNY", name: "Chinese Yuan", flag: "China.webp" },
    { code: "AED", name: "UAE Dirham", flag: "UAE.webp" }
];

const flags = Object.fromEntries(
    currencies.map(currency => [currency.code, currency.flag])
);

// ======================================
// SAFE LOCAL STORAGE HELPERS
// ======================================

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Unable to save data:", error);
    }
}

// ======================================
// THEME - LIGHT / DARK
// ======================================

const themeToggle = document.getElementById("theme-toggle");
const featureTheme = document.getElementById("feature-theme");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeToggle) {
        themeToggle.textContent = isDark
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    }

    writeStorage("currencyTheme", theme);
}

function toggleTheme() {
    const isDark = document.body.classList.contains("dark-mode");
    applyTheme(isDark ? "light" : "dark");
}

const savedTheme = readStorage("currencyTheme", "light");
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle?.addEventListener("click", toggleTheme);
featureTheme?.addEventListener("click", toggleTheme);

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }
    });
});

// ======================================
// CONVERTER ELEMENTS
// ======================================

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

const searchInput = document.getElementById("currency-search");
const searchResults = document.getElementById("currency-results");
const favoritesList = document.getElementById("favorites-list");

// ======================================
// UPDATE FLAGS
// ======================================

function updateFlags() {
    if (!fromSelect || !toSelect) return;

    if (leftImage) {
        leftImage.src = flags[fromSelect.value] || "";
        leftImage.alt = fromSelect.value + " flag";
    }

    if (rightImage) {
        rightImage.src = flags[toSelect.value] || "";
        rightImage.alt = toSelect.value + " flag";
    }
}

// ======================================
// CURRENCY CONVERSION
// ======================================

async function convertCurrency() {
    if (!amountInput || !fromSelect || !toSelect) return;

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

        rateStatus.textContent = "Enter an amount to continue.";
        amountInput.focus();
        return;
    }

    if (from === to) {
        const formattedAmount = amount.toLocaleString("en-IN", {
            maximumFractionDigits: 4
        });

        resultElement.textContent =
            `${formattedAmount} ${from} = ${formattedAmount} ${to}`;

        rateStatus.textContent = "Exchange rate: 1";

        saveHistory(amount, from, amount, to);
        return;
    }

    convertButton.disabled = true;
    convertButton.textContent = "Fetching rate...";
    resultElement.textContent = "Loading...";
    rateStatus.textContent = "Connecting to exchange rate service...";

    try {
        const url = `${API_URL}/${from}/${to}`;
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

        resultElement.textContent =
            `${amount.toLocaleString("en-IN")} ${from} = ` +
            `${convertedAmount.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 4
            })} ${to}`;

        rateStatus.textContent =
            `1 ${from} = ${exchangeRate.toFixed(6)} ${to} | Rate date: ${data.date}`;

        saveHistory(amount, from, convertedAmount, to);

    } catch (error) {
        console.error("Conversion error:", error);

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
    if (!fromSelect || !toSelect) return;

    const previousFrom = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;

    updateFlags();

    if (amountInput.value.trim() !== "") {
        convertCurrency();
    }
}

// ======================================
// CONVERSION HISTORY
// ======================================

function getHistory() {
    const history = readStorage("currencyHistory", []);
    return Array.isArray(history) ? history : [];
}

function saveHistory(amount, from, converted, to) {
    const history = getHistory();

    history.unshift({
        amount,
        from,
        converted,
        to,
        date: new Date().toLocaleString()
    });

    writeStorage("currencyHistory", history.slice(0, 10));
    displayHistory();
}

function displayHistory() {
    if (!historyElement) return;

    const history = getHistory();
    historyElement.replaceChildren();

    if (history.length === 0) {
        historyElement.textContent = "No conversion history yet.";
        return;
    }

    history.forEach(item => {
        const div = document.createElement("div");
        div.className = "history-item";

        const conversionText = document.createElement("span");
        conversionText.textContent =
            `${Number(item.amount).toLocaleString("en-IN")} ${item.from} → ` +
            `${Number(item.converted).toLocaleString("en-IN", {
                maximumFractionDigits: 4
            })} ${item.to}`;

        const dateText = document.createElement("small");
        dateText.textContent = ` | ${item.date}`;

        div.append(conversionText, dateText);
        historyElement.appendChild(div);
    });
}

function clearHistory() {
    localStorage.removeItem("currencyHistory");
    displayHistory();

    if (resultElement) {
        resultElement.textContent = "Conversion history cleared.";
    }

    if (rateStatus) {
        rateStatus.textContent = "";
    }
}

// ======================================
// FAVOURITE CURRENCIES
// ======================================

function getFavorites() {
    const favorites = readStorage("currencyFavorites", []);
    return Array.isArray(favorites) ? favorites : [];
}

function toggleFavorite(code) {
    let favorites = getFavorites();

    if (favorites.includes(code)) {
        favorites = favorites.filter(item => item !== code);
    } else {
        favorites.push(code);
    }

    writeStorage("currencyFavorites", favorites);
    displaySearchResults(searchInput?.value || "");
    displayFavorites();
}

function displayFavorites() {
    if (!favoritesList) return;

    favoritesList.replaceChildren();

    const favorites = getFavorites();

    if (favorites.length === 0) {
        favoritesList.textContent = "No favourites saved yet.";
        return;
    }

    favorites.forEach(code => {
        const currency = currencies.find(item => item.code === code);
        if (!currency) return;

        const chip = document.createElement("div");
        chip.className = "favorite-chip";

        const selectButton = document.createElement("button");
        selectButton.type = "button";
        selectButton.className = "favorite-chip";
        selectButton.textContent = `${currency.code} - ${currency.name}`;

        selectButton.addEventListener("click", () => {
            if (!toSelect) return;

            toSelect.value = currency.code;
            updateFlags();

            if (amountInput?.value.trim()) {
                convertCurrency();
            }
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-favorite";
        removeButton.textContent = "×";
        removeButton.setAttribute("aria-label", `Remove ${code} from favourites`);

        removeButton.addEventListener("click", () => {
            toggleFavorite(code);
        });

        chip.append(selectButton, removeButton);
        favoritesList.appendChild(chip);
    });
}

// ======================================
// CURRENCY SEARCH
// ======================================

function displaySearchResults(query = "") {
    if (!searchResults) return;

    searchResults.replaceChildren();

    const normalizedQuery = query.trim().toLowerCase();

    const matches = currencies.filter(currency =>
        currency.code.toLowerCase().includes(normalizedQuery) ||
        currency.name.toLowerCase().includes(normalizedQuery)
    );

    if (matches.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "small-note";
        emptyMessage.textContent = "No matching currency found.";
        searchResults.appendChild(emptyMessage);
        return;
    }

    matches.forEach(currency => {
        const wrapper = document.createElement("div");
        wrapper.className = "search-result-item";

        const selectButton = document.createElement("button");
        selectButton.type = "button";
        selectButton.className = "currency-result";

        const strong = document.createElement("strong");
        strong.textContent = currency.code;

        selectButton.append(
            strong,
            document.createTextNode(` - ${currency.name}`)
        );

        selectButton.addEventListener("click", () => {
            if (!toSelect) return;

            toSelect.value = currency.code;
            updateFlags();

            if (amountInput?.value.trim()) {
                convertCurrency();
            }
        });

        const favoriteButton = document.createElement("button");
        favoriteButton.type = "button";
        favoriteButton.className = "favorite-chip";
        favoriteButton.textContent = getFavorites().includes(currency.code)
            ? "★ Saved"
            : "☆ Favourite";

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(currency.code);
        });

        wrapper.append(selectButton, favoriteButton);
        searchResults.appendChild(wrapper);
    });
}

// ======================================
// EVENT LISTENERS
// ======================================

convertButton?.addEventListener("click", convertCurrency);
swapButton?.addEventListener("click", swapCurrencies);

fromSelect?.addEventListener("change", updateFlags);
toSelect?.addEventListener("change", updateFlags);

clearButton?.addEventListener("click", clearHistory);

searchInput?.addEventListener("input", () => {
    displaySearchResults(searchInput.value);
});

// Press Enter to convert
amountInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        convertCurrency();
    }
});

// ======================================
// INITIALIZE
// ======================================

updateFlags();
displayHistory();
displayFavorites();
displaySearchResults("");
