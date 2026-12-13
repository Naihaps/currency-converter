/* =========================================
   CURRENCYX - CURRENCY CONVERTER
   Rates: Frankfurter reference-rate API
========================================= */

"use strict";

const API_URL = "https://api.frankfurter.dev/v2/rate";
const HISTORY_KEY = "currencyXHistory";

const currencies = {
  INR: { name: "Indian Rupee", flag: "🇮🇳", image: "india.webp" },
  USD: { name: "US Dollar", flag: "🇺🇸", image: "us.webp" },
  EUR: { name: "Euro", flag: "🇪🇺", image: "eur.webp" },
  GBP: { name: "British Pound", flag: "🇬🇧", image: "uk.webp" },
  JPY: { name: "Japanese Yen", flag: "🇯🇵", image: "japan.webp" },
  AUD: { name: "Australian Dollar", flag: "🇦🇺", image: "Australia.webp" },
  CAD: { name: "Canadian Dollar", flag: "🇨🇦", image: "Canada.webp" },
  CHF: { name: "Swiss Franc", flag: "🇨🇭", image: "switz.webp" },
  CNY: { name: "Chinese Yuan", flag: "🇨🇳", image: "China.webp" },
  AED: { name: "UAE Dirham", flag: "🇦🇪", image: "UAE.webp" }
};

const $ = (selector) => document.querySelector(selector);
const amountInput = $("#amt");
const fromSelect = $("#from");
const toSelect = $("#to");
const leftImage = $("#leftimage");
const rightImage = $("#rightimage");
const convertButton = $("#btn");
const swapButton = $("#swap");
const resultBox = $("#result");
const rateStatus = $("#rate-status");
const historyContainer = $("#history");
const clearHistoryButton = $("#clear-history");
const currencySearch = $("#currencySearch");
const searchResults = $("#currencySearchResults");

function formatNumber(value, maximumFractionDigits = 2) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits }).format(value);
}

function showMessage(title, message) {
  if (!resultBox) return;
  resultBox.replaceChildren();

  const label = document.createElement("span");
  label.className = "small-label";
  label.textContent = "CURRENCYX RESULT";

  const heading = document.createElement("h2");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  resultBox.append(label, heading, paragraph);
}

function updateFlags() {
  if (leftImage && fromSelect) {
    leftImage.src = currencies[fromSelect.value]?.image || "";
    leftImage.alt = `${fromSelect.value} flag`;
  }
  if (rightImage && toSelect) {
    rightImage.src = currencies[toSelect.value]?.image || "";
    rightImage.alt = `${toSelect.value} flag`;
  }
}

function getHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("Conversion history could not be saved.", error);
  }
}

function addToHistory(amount, from, converted, to, rateDate = "") {
  const history = getHistory();
  history.unshift({
    amount, from, converted, to, rateDate,
    createdAt: new Date().toLocaleString()
  });
  saveHistory(history.slice(0, 10));
  displayHistory();
}

function displayHistory() {
  if (!historyContainer) return;
  const history = getHistory();
  historyContainer.replaceChildren();

  if (!history.length) {
    const empty = document.createElement("p");
    empty.className = "empty-history";
    empty.textContent = "Your recent conversions will appear here.";
    historyContainer.appendChild(empty);
    return;
  }

  history.forEach((item) => {
    const row = document.createElement("article");
    row.className = "history-item";

    const details = document.createElement("div");
    const conversion = document.createElement("strong");
    conversion.textContent = `${formatNumber(Number(item.amount))} ${item.from} → ${formatNumber(Number(item.converted))} ${item.to}`;
    const date = document.createElement("span");
    date.textContent = item.rateDate
      ? `${item.createdAt} · Rate date: ${item.rateDate}`
      : (item.createdAt || "");
    details.append(conversion, date);

    const repeat = document.createElement("button");
    repeat.type = "button";
    repeat.className = "history-repeat";
    repeat.textContent = "Use";
    repeat.setAttribute("aria-label", `Use ${item.from} to ${item.to} again`);
    repeat.addEventListener("click", () => {
      amountInput.value = item.amount;
      fromSelect.value = item.from;
      toSelect.value = item.to;
      updateFlags();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    row.append(details, repeat);
    historyContainer.appendChild(row);
  });
}

function displayConversion(amount, from, converted, to) {
  if (!resultBox) return;
  resultBox.replaceChildren();

  const label = document.createElement("span");
  label.className = "small-label";
  label.textContent = "YOUR CONVERSION RESULT";

  const heading = document.createElement("h2");
  heading.textContent = `${formatNumber(converted)} ${to}`;

  const detail = document.createElement("p");
  detail.textContent = `${formatNumber(amount)} ${from} = ${formatNumber(converted)} ${to}`;

  resultBox.append(label, heading, detail);
}

async function convertCurrency() {
  const rawAmount = amountInput?.value.trim() ?? "";
  const amount = Number(rawAmount);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
    showMessage("Invalid amount", "Enter an amount greater than zero.");
    if (rateStatus) rateStatus.textContent = "Please check the amount and try again.";
    amountInput?.focus();
    return;
  }

  if (from === to) {
    displayConversion(amount, from, amount, to);
    if (rateStatus) rateStatus.textContent = "Same currency selected. The rate is 1.";
    addToHistory(amount, from, amount, to);
    return;
  }

  convertButton.disabled = true;
  convertButton.textContent = "Converting...";
  showMessage("Please wait...", "Fetching the latest available reference rate.");
  if (rateStatus) rateStatus.textContent = "Connecting to the exchange-rate service...";

  try {
    const response = await fetch(`${API_URL}/${encodeURIComponent(from)}/${encodeURIComponent(to)}`);
    if (!response.ok) throw new Error("The exchange-rate service could not provide this rate.");

    const data = await response.json();
    if (!Number.isFinite(data.rate) || data.rate <= 0) {
      throw new Error("The service returned an invalid exchange rate.");
    }

    const converted = amount * data.rate;
    displayConversion(amount, from, converted, to);

    const rateText = formatNumber(data.rate, 6);
    if (rateStatus) {
      rateStatus.textContent = `1 ${from} = ${rateText} ${to}${data.date ? ` · Rate date: ${data.date}` : ""}`;
    }

    addToHistory(amount, from, converted, to, data.date || "");
  } catch (error) {
    showMessage("Conversion failed", error.message || "Something went wrong.");
    if (rateStatus) rateStatus.textContent = "Check your internet connection and try again.";
  } finally {
    convertButton.disabled = false;
    convertButton.innerHTML = 'Convert Currency <span>↗</span>';
  }
}

function selectCurrency(code) {
  if (!currencies[code]) return;
  fromSelect.value = code;
  toSelect.value = code === "INR" ? "USD" : "INR";
  updateFlags();
  document.querySelectorAll(".favorite-btn").forEach((button) => {
    button.classList.toggle("active-favorite", button.dataset.currency === code);
  });
  if (rateStatus) rateStatus.textContent = `${code} selected. Enter an amount and convert.`;
  showMessage("Currency selected", `${currencies[code].name} is ready to use.`);
}

function renderCurrencySearch(query) {
  if (!searchResults) return;
  searchResults.replaceChildren();

  const term = query.trim().toLowerCase();
  if (!term) return;

  const matches = Object.entries(currencies).filter(([code, info]) =>
    code.toLowerCase().includes(term) || info.name.toLowerCase().includes(term)
  );

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "No matching currency found.";
    searchResults.appendChild(empty);
    return;
  }

  matches.forEach(([code, info]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "search-currency-btn";
    button.setAttribute("role", "option");
    button.textContent = `${info.flag}  ${code} — ${info.name}`;
    button.addEventListener("click", () => {
      selectCurrency(code);
      currencySearch.value = "";
      searchResults.replaceChildren();
    });
    searchResults.appendChild(button);
  });
}

fromSelect?.addEventListener("change", updateFlags);
toSelect?.addEventListener("change", updateFlags);

swapButton?.addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  updateFlags();
  showMessage("Currencies swapped", `${fromSelect.value} ⇄ ${toSelect.value}`);
  if (rateStatus) rateStatus.textContent = "Selections updated. Convert again to refresh the result.";
});

convertButton?.addEventListener("click", convertCurrency);
amountInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") convertCurrency();
});

clearHistoryButton?.addEventListener("click", () => {
  saveHistory([]);
  displayHistory();
});

document.querySelectorAll(".favorite-btn").forEach((button) => {
  button.addEventListener("click", () => selectCurrency(button.dataset.currency));
});

currencySearch?.addEventListener("input", () => renderCurrencySearch(currencySearch.value));

document.addEventListener("click", (event) => {
  if (searchResults && currencySearch &&
      !searchResults.contains(event.target) && event.target !== currencySearch) {
    searchResults.replaceChildren();
  }
});

updateFlags();
displayHistory();
