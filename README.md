# 🌍 CurrencyX | Beyond Borders

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-CURRENCYX-7657FF?style=for-the-badge" alt="CurrencyX">
  <img src="https://img.shields.io/badge/STATUS-LIVE-16A34A?style=for-the-badge" alt="Live Status">
  <img src="https://img.shields.io/badge/DEPLOYMENT-VERCEL-000000?style=for-the-badge&logo=vercel" alt="Vercel">
</p>

<h3 align="center">A Modern Currency Conversion Experience</h3>

<p align="center">
  Convert currencies. Explore exchange rates. Go beyond borders.
</p>

<p align="center">
  <a href="https://currency-converter-sage-mu.vercel.app/">
    <img src="https://img.shields.io/badge/🚀_EXPLORE_LIVE_DEMO-7657FF?style=for-the-badge" alt="Live Demo">
  </a>
  <a href="https://github.com/Naihaps/CurrencyX">
    <img src="https://img.shields.io/badge/VIEW_SOURCE_CODE-181717?style=for-the-badge&logo=github" alt="Source Code">
  </a>
</p>

---

## 📌 Project Overview

**CurrencyX** is a responsive web-based currency converter built to simplify international currency conversion through a clean, intuitive, and interactive interface.

The application integrates exchange-rate data through an external API and combines it with useful features such as currency search, favourites, currency swapping, and conversion history.

The project focuses on delivering a user-friendly experience while demonstrating practical front-end development and API integration skills.

## 🌐 Live Application

<details>
<summary><b>🚀 Open CurrencyX</b></summary>

Visit the deployed application:

https://currency-converter-sage-mu.vercel.app/

</details>

| Resource | Access |
|---|---|
| Live Application | [Launch CurrencyX](https://currency-converter-sage-mu.vercel.app/) |
| GitHub Repository | [Explore Source Code](https://github.com/Naihaps/CurrencyX) |
| Deployment Platform | [Vercel](https://vercel.com/) |
| Exchange Rate API | [Frankfurter API](https://frankfurter.dev/) |

## ✨ Core Features

<table>
<tr>
<td width="50%">

### 💱 Currency Conversion

Convert amounts between supported international currencies using exchange-rate data.

</td>
<td width="50%">

### 🔄 Currency Swap

Switch source and destination currencies instantly.

</td>
</tr>
<tr>
<td>

### ⭐ Favourite Currencies

Quickly select frequently used currencies.

</td>
<td>

### 🔎 Currency Search

Search for currencies using their names or currency codes.

</td>
</tr>
<tr>
<td>

### 📊 Exchange Rate Information

Display conversion rates and available rate dates.

</td>
<td>

### 🕘 Conversion History

Access previous conversions stored in the browser.

</td>
</tr>
<tr>
<td>

### 🗑️ History Management

Clear previously saved conversion records.

</td>
<td>

### 📱 Responsive Experience

Designed to adapt to desktop, tablet, and mobile screens.

</td>
</tr>
</table>

## 🖥️ User Experience

CurrencyX is designed around three main principles:

- **Simplicity:** Easy-to-understand currency conversion workflow.
- **Accessibility:** Responsive layouts and clearly organised interface elements.
- **Convenience:** Search, favourites, swapping, and locally saved history.

## 🛠️ Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,git,github,vscode,vercel" alt="Technologies">
</p>

| Technology | Implementation |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Responsive styling and visual design |
| JavaScript | Application logic and DOM interactions |
| Frankfurter API | Exchange-rate data retrieval |
| Fetch API | External API communication |
| Browser Local Storage | Conversion history persistence |
| Git & GitHub | Version control and source management |
| Vercel | Hosting and deployment |

## 🏗️ Application Architecture

The application follows a lightweight client-side architecture.

```mermaid
flowchart TD
    A[User Interface] --> B[JavaScript Application]
    B --> C[Currency Selection]
    B --> D[Input Validation]
    C --> E[Frankfurter API]
    D --> E
    E --> F[Exchange Rate Response]
    F --> G[Conversion Calculation]
    G --> H[Display Result]
    H --> I[Conversion History]
    I --> J[Browser Local Storage]
```

### Application Workflow

1. User selects the source and target currencies.
2. User enters the amount to convert.
3. JavaScript validates the input.
4. The application requests exchange-rate data from the API.
5. The conversion result is calculated and displayed.
6. Conversion history is stored locally in the browser.

## 🌍 API Integration

CurrencyX uses the **Frankfurter API** for exchange-rate information.

**API Documentation:** https://frankfurter.dev/

The application retrieves available reference exchange rates and uses them to calculate currency conversions.

> Important: Reference exchange rates are not guaranteed to represent real-time foreign exchange trading prices.

## 📂 Project Structure

```text
CurrencyX/
│
├── index.html
├── converter.html
├── style.css
├── script.js
│
├── india.webp
├── us.webp
├── eur.webp
├── uk.webp
├── japan.webp
├── Australia.webp
├── Canada.webp
├── switz.webp
├── China.webp
└── UAE.webp
```

## ⚙️ Installation & Setup

Run CurrencyX on your local machine.

**Prerequisites**
- Git
- Visual Studio Code
- VS Code Live Server extension
- Internet connection for exchange-rate API requests

**Step 1 — Clone the repository**

```bash
git clone https://github.com/Naihaps/CurrencyX.git
```

**Step 2 — Navigate to the project**

```bash
cd CurrencyX
```

**Step 3 — Open the project in VS Code**

```bash
code .
```

**Step 4 — Launch the application**

Open `index.html` using the Live Server extension.

No backend server or database setup is required for the current client-side implementation.

## 🔐 Data Handling & Limitations

- Conversion history is stored in browser Local Storage.
- Local Storage data belongs to the current browser and device.
- Exchange-rate requests require an internet connection.
- API availability and supported currency pairs depend on the external provider.
- The application does not currently provide financial trading or payment services.

## 📸 Application Preview

Screenshots help recruiters and developers understand the application without opening the live website.

Add your actual screenshots to an `assets/screenshots/` folder and then replace the placeholders below.

| Landing Page | Converter Page |
|---|---|
| `assets/screenshots/home.png` | `assets/screenshots/converter.png` |

<!-- Once screenshots are added, replace this section with:
<p align="center">
  <img src="assets/screenshots/home.png" width="48%" alt="CurrencyX Home Page">
  <img src="assets/screenshots/converter.png" width="48%" alt="CurrencyX Converter">
</p>
-->

## 🧠 Engineering Skills Demonstrated

This project demonstrates practical experience in:

- Responsive front-end development.
- JavaScript programming and DOM manipulation.
- REST API integration and asynchronous requests.
- Client-side data persistence.
- User input validation and event handling.
- Git-based version control.
- Deployment and hosting using Vercel.

## 🗺️ Development Roadmap

Potential future enhancements:

- [ ] Historical exchange-rate charts.
- [ ] Additional currency support.
- [ ] Dark and light theme options.
- [ ] Downloadable conversion reports.
- [ ] Improved accessibility.
- [ ] Automated testing.
- [ ] Enhanced error handling and loading states.

## 👩‍💻 Developer

<p align="center">
  <img src="https://img.shields.io/badge/DEVELOPED_BY-Naiha%20P%20S-7657FF?style=for-the-badge" alt="Developer">
</p>

<h3 align="center">Naiha P S</h3>

<p align="center">
  B.Tech Information Technology Student
</p>

<p align="center">
  <a href="https://github.com/Naihaps">
    <img src="https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github" alt="GitHub Profile">
  </a>
  <a href="https://currency-converter-sage-mu.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Project-CurrencyX-7657FF?style=for-the-badge&logo=vercel" alt="Live Project">
  </a>
</p>

---

<p align="center">
  <b>⭐ If you find this project interesting, consider giving it a star!</b>
</p>

<p align="center">
  <i>CurrencyX — Money Moves. So Should You. 🌍</i>
</p>
