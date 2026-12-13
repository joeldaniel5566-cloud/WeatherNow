# WeatherNow 🌤️

**A real-time weather dashboard with current weather conditions and a five-day forecast.**

**Live Website:** https://jdweathernow.vercel.app/

## About the Project

WeatherNow is a responsive weather dashboard designed to provide real-time weather information for cities around the world. It displays essential weather details through a clean interface with a glassmorphism-inspired design.

The application uses the OpenWeatherMap API to retrieve weather data and present it in an easy-to-understand format.

## Features

- **Live Weather Updates** – Get current weather information for different cities.
- **City Search** – Search for weather conditions by city name.
- **Five-Day Forecast** – View upcoming weather conditions and temperature ranges.
- **Weather Details** – Displays temperature, feels-like temperature, humidity, wind speed, and atmospheric pressure.
- **Dynamic Weather Icons** – Weather icons change according to current conditions.
- **Light & Dark Themes** – Switch between two visual themes.
- **Refresh Functionality** – Refresh weather information whenever needed.
- **Responsive Design** – Optimized for desktop, tablet, and mobile screens.
- **Glassmorphism UI** – Features translucent panels and a visually engaging background.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, animations, and responsiveness |
| JavaScript | Functionality and API integration |
| OpenWeatherMap API | Weather and forecast data |
| Vercel | Deployment and serverless API endpoints |
| GitHub | Version control and project hosting |

## Project Structure

```text
WeatherNow/
│
├── index.html
├── style.css
├── script.js
├── images/
│
├── api/
│   ├── weather.js
│   └── forecast.js
│
└── .gitignore
```

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Create a local configuration file named `local-config.js` containing your OpenWeatherMap API key:

```javascript
window.LOCAL_OPENWEATHER_API_KEY = "YOUR_API_KEY";
```

4. Make sure `local-config.js` is loaded before `script.js` in `index.html`.
5. Add `local-config.js` to `.gitignore` so your API key is not committed to GitHub.
6. Run the project using Live Server.

For Vercel deployment, configure `OPENWEATHER_API_KEY` as an environment variable. The serverless API endpoints use this variable to retrieve weather information.

## API Integration

WeatherNow uses the OpenWeatherMap API:

- Current Weather API – Retrieves current weather conditions.
- Weekly Forecast API – Provides forecast data used to generate the weekly outlook.

## Live Demo

Explore WeatherNow:

**https://jdweathernow.vercel.app/**

## Author

**Joel Daniel**

Developed as a personal project to explore frontend development, JavaScript, API integration, and responsive web design.
