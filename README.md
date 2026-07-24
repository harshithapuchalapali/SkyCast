# <picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/SkyCast-☁️-667eea?style=flat-square&labelColor=020B2D">
  <img src="https://img.shields.io/badge/SkyCast-☁️-667eea?style=flat-square&labelColor=ffffff" alt="SkyCast" height="30">
</picture>

> **Your Daily Weather Companion** — A modern, fully-featured weather dashboard with real-time forecasts, interactive charts, AI-powered assistance, and a beautiful glass-morphism UI.

[![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0+-000000?style=flat-square&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-EA6D1A?style=flat-square&logo=openweathermap&logoColor=white)](https://openweathermap.org/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?style=flat-square&logo=chart.js&logoColor=white)](https://www.chartjs.org/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Purpose](#-purpose)
- [✨ Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ Setup & Installation](#️-setup--installation)
- [🔑 Configuration](#-configuration)
- [🚀 Usage](#-usage)
- [🧠 Architecture & Process](#-architecture--process)
- [🌐 API Endpoints](#-api-endpoints)
- [📱 PWA Support](#-pwa-support)
- [🧪 Running Locally](#-running-locally)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🙏 Acknowledgments](#-acknowledgments)

---

## 📖 Overview

**SkyCast** is a sophisticated weather dashboard application that provides real-time weather data, 5-day forecasts, interactive temperature/rainfall charts, air quality indexing, sun & moon tracking, and an **AI Weather Assistant** — all wrapped in a stunning glass-morphism UI with a dynamic day/night sky background.

The application is built with a **Python/Flask** backend that proxies requests to the [OpenWeatherMap API](https://openweathermap.org/), and a **vanilla JavaScript** frontend that delivers a rich, interactive experience without any heavy frontend framework.

## 🎯 Purpose

The primary goals of the SkyCast project are:

1. **Deliver Beautiful, Actionable Weather Data** — Present weather information in a visually stunning, easy-to-understand dashboard that helps users make informed daily decisions.

2. **Demonstrate Modern Web Development** — Showcase a production-quality web application built with:
   - **Backend**: Flask REST API with environment-based configuration
   - **Frontend**: Vanilla JS with modular architecture & reactive DOM updates
   - **Design**: Glass-morphism, animations, responsive layout, PWA support
   - **Visualization**: Real-time charts with Chart.js
   - **AI Interaction**: Rule-based weather assistant with contextual awareness

3. **Provide a PWA-Ready Experience** — Work as a Progressive Web App with offline caching via Service Workers, installable on mobile and desktop devices.

4. **User-Centric Features** — Geolocation-based auto-detection, recent search history (persisted in localStorage), greeting messages based on time of day, and a playful interactive mascot (SkyBunny 🐰) that reacts to weather conditions and time.

## ✨ Features

### 🌤 Weather Dashboard
- **Current Conditions**: Temperature, "feels like", high/low, weather emoji, condition description
- **Detailed Metrics**: Humidity, wind speed (km/h), atmospheric pressure (hPa)
- **5-Day Forecast**: Daily high/low temperatures with weather icons
- **Sun & Moon Tracker**: Sunrise/set times with visual arc representation
- **Air Quality Index**: Visual AQI bar with color-coded status

### 📊 Interactive Charts
- **Temperature Trend Line Chart**: High/Low temperatures over 5 days (Chart.js)
- **Rainfall Probability Bar Chart**: Precipitation chance percentage per day

### 🤖 AI Weather Assistant
- Rule-based assistant that answers natural language questions about the weather
- Quick-action chips: *"Will it rain today?"*, *"Should I carry an umbrella?"*, *"Is it good for traveling?"*
- Free-text input for custom weather queries
- Context-aware responses based on current weather conditions

### 🎨 Immersive UI/UX
- **Dynamic Sky Background**: Gradient transitioning from sunrise → day → sunset → night with animated sun, moon, and twinkling stars
- **Glass-morphism Cards**: Frosted glass panels with backdrop blur effects
- **SkyBunny Mascot**: An interactive bunny character that:
  - Wears sunglasses in the afternoon ☀️😎
  - Sleeps with floating "z"s at night 🌙💤
  - Changes accessories based on time of day
  - Shows speech bubbles with weather/timely tips on hover
  - Blinks and wiggles its ears

### 📱 PWA & Offline Support
- Installable as a standalone app (manifest.json)
- Service Worker caching for offline access
- API requests cached via network-first strategy

### 🌍 Geolocation & Search
- **Auto-detect location** via browser geolocation API
- **City search** with autocomplete-ready input
- **Recent searches** stored locally for quick access

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| [Python 3.8+](https://www.python.org/) | Core programming language |
| [Flask 3.0+](https://flask.palletsprojects.com/) | Web framework & REST API |
| [requests](https://docs.python-requests.org/) | HTTP client for OpenWeatherMap API |
| [python-dotenv](https://pypi.org/project/python-dotenv/) | Environment variable management |
| [OpenWeatherMap API](https://openweathermap.org/api) | Weather, forecast, and geocoding data |

### Frontend
| Technology | Purpose |
|------------|---------|
| **Vanilla JavaScript (ES6+)** | Interactive UI logic & DOM manipulation |
| **CSS3** | Glass-morphism styling, animations, responsive design |
| **HTML5** | Semantic markup & template structure |
| [Chart.js 4.4](https://www.chartjs.org/) | Interactive weather charts |
| **Service Workers** | Offline caching & PWA support |
| **Web Manifest** | PWA installability |
| **Geolocation API** | Browser-based location detection |
| **localStorage** | Persistent recent search history |

---

## 📁 Project Structure

```
SkyCast/
├── app.py                    # Flask application entry point
├── server.js                 # Node.js static file server (alternative)
├── requirements.txt          # Python dependencies
├── README.md                 # Project documentation
│
├── static/                   # Static assets (served by Flask)
│   ├── style.css             # Complete CSS with glass-morphism UI
│   ├── script.js             # Frontend application logic
│   ├── manifest.json         # PWA manifest
│   ├── sw.js                 # Service Worker for offline caching
│   └── assets/
│       └── icons/            # PWA icons (SVG)
│           ├── icon-192.svg
│           └── icon-512.svg
│
├── templates/                # Flask Jinja2 templates
│   └── index.html            # Main HTML template
│
├── sw.js                     # Alternate Service Worker (legacy)
├── manifest.json             # Alternate manifest (legacy)
├── script.js                 # Alternate script (legacy root version)
└── style.css                 # Alternate stylesheet (legacy root version)
```

> **Note:** The root-level `sw.js`, `manifest.json`, `script.js`, and `style.css` are legacy files from an earlier iteration. The primary application serves assets from the `static/` directory via Flask.

---

## ⚙️ Setup & Installation

### Prerequisites

- **Python 3.8+** installed on your system
- **OpenWeatherMap API key** ([get one free](https://openweathermap.org/appid))
- (Optional) Node.js if using the `server.js` static server

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/SkyCast.git
cd SkyCast
```

### 2. Set Up Virtual Environment (Recommended)

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
OWM_API_KEY=your_openweathermap_api_key_here
PORT=3000
```

> Get your free API key at [https://openweathermap.org/appid](https://openweathermap.org/appid)

### 5. Run the Application

```bash
python app.py
```

The app will be available at **http://localhost:3000**

### Alternative: Using Node.js Static Server

If you prefer a simpler static server (no weather API):

```bash
node server.js
# Serves at http://localhost:3000
```

> ⚠️ The node server only serves static files. The weather features require the Flask backend.

---

## 🔑 Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OWM_API_KEY` | ✅ Yes | — | OpenWeatherMap API key |
| `PORT` | ❌ No | `3000` | Server port |

### Environment Files

The app uses `python-dotenv` to load variables from a `.env` file in the project root. This file is **not committed** to version control (add it to `.gitignore`).

---

## 🚀 Usage

1. **Open the app** in your browser at `http://localhost:3000`
2. **Search for a city** using the search bar (e.g., "London", "Tokyo", "New York")
3. **Click "Use My Location"** to auto-detect your current location
4. **View weather data**: current conditions, metrics, 5-day forecast, charts
5. **Ask the AI assistant**: Click quick-chips or type your own weather question
6. **Install as PWA**: On supported browsers, use the "Install" prompt in the address bar

### Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Focus search | Click search bar |
| Submit search | `Enter` |
| Send AI query | `Enter` (when AI input is focused) |

---

## 🧠 Architecture & Process

### How It Works

```
┌─────────────────────────────────────────────────────┐
│                    Browser (Client)                  │
│  ┌──────────────────────────────────────────────┐   │
│  │  index.html  ◄──  style.css (glass UI)      │   │
│  │              ◄──  script.js (app logic)      │   │
│  │              ◄──  sw.js (service worker)     │   │
│  └──────────────────────────────────────────────┘   │
│                       │                              │
│          Fetch API calls (AJAX)                      │
│                       │                              │
├───────────────────────┼─────────────────────────────┤
│              ┌────────┴────────┐                    │
│              │   Flask Server  │                    │
│              │   (app.py)      │                    │
│              └────────┬────────┘                    │
│                       │                              │
│           HTTP requests (requests library)           │
│                       │                              │
│              ┌────────┴────────┐                    │
│              │ OpenWeatherMap  │                    │
│              │ API             │                    │
│              └─────────────────┘                    │
└─────────────────────────────────────────────────────┘
```

### Request Flow

1. **User searches** for a city or uses geolocation
2. **Frontend** sends fetch requests to Flask backend endpoints
3. **Flask** proxies requests to OpenWeatherMap API with the server-side API key
4. **OpenWeatherMap** returns JSON weather data (current + 5-day/3-hour forecast)
5. **Flask** sends the combined response back to the frontend
6. **Frontend** processes the data:
   - Aggregates 3-hour forecast into daily summaries (high/low temps, rain probability)
   - Maps weather condition codes to emojis and descriptions
   - Updates the DOM with animations
   - Renders Chart.js visualizations
   - Updates SkyBunny mood and accessories

### Key Design Decisions

- **Server-side API Key**: The OWM API key is stored server-side only, preventing exposure to clients
- **No Frontend Framework**: Vanilla JS keeps the bundle lightweight and demonstrates core JavaScript skills
- **Glass-morphism Design**: Modern frosted-glass aesthetic with `backdrop-filter: blur()` for depth
- **PWA-first**: Service Worker enables offline access and installability
- **Data Aggregation**: The 3-hour forecast data is aggregated into daily summaries for cleaner presentation
- **Rule-based AI**: The "AI" assistant uses rule-based logic rather than external LLM APIs, making it self-contained

---

## 🌐 API Endpoints

| Endpoint | Method | Parameters | Description |
|----------|--------|------------|-------------|
| `/` | GET | — | Serves the main HTML page |
| `/sw.js` | GET | — | Serves the Service Worker |
| `/api/geo` | GET | `q` (city name) | Geocoding: search for a city |
| `/api/geo-reverse` | GET | `lat`, `lon` | Reverse geocoding: coordinates → city name |
| `/api/weather` | GET | `lat`, `lon` | Current weather + 5-day forecast |

### Example API Call

```bash
# Search for a city
curl "http://localhost:3000/api/geo?q=London&limit=5"

# Get weather for coordinates
curl "http://localhost:3000/api/weather?lat=51.5074&lon=-0.1278"
```

---

## 📱 PWA Support

SkyCast is a fully installable Progressive Web App:

- **Web Manifest**: Defines app name, icons, theme colors, display mode
- **Service Worker**: Caches static assets and API responses for offline use
- **Standalone Mode**: Runs in its own window when installed, without browser chrome

### Cache Strategy

| Resource Type | Strategy |
|---------------|----------|
| Static assets (CSS, JS, HTML) | Cache-first (offline available) |
| API responses (`/api/*`) | Network-first with cache fallback |

---

## 🧪 Running Locally

```bash
# 1. Activate virtual environment
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS/Linux

# 2. Start the Flask server
python app.py

# 3. Open in browser
# http://localhost:3000
```

For development, the Flask server runs in **debug mode** with auto-reload enabled.

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Tips

- The frontend is pure vanilla JS — no build step needed
- CSS changes are immediately reflected with Flask's debug mode
- Test geolocation features using Chrome DevTools' sensor emulation
- Use the network tab to inspect API response payloads

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **[OpenWeatherMap](https://openweathermap.org/)** for providing the comprehensive weather API
- **[Chart.js](https://www.chartjs.org/)** for the beautiful interactive charts
- **[Flask](https://flask.palletsprojects.com/)** for the lightweight yet powerful Python web framework
- **[Inter](https://rsms.me/inter/)** & **[Poppins](https://fonts.google.com/specimen/Poppins)** font families by Rasmus Andersson and Indian Type Foundry
- Inspired by modern glassmorphism design trends and weather app aesthetics

---

> ☁️ **SkyCast** — Making weather beautiful, one forecast at a time.
>
> Built with ❤️ by the SkyCast team
