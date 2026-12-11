# WeatherNow 🌤️

**Real-Time Weather & Climate Telemetry**

WeatherNow is a responsive weather dashboard that provides real-time weather information and a five-day forecast for cities around the world.

## Features

- **Live Weather Updates:** View current temperature and weather conditions.
- **City Search:** Search for weather information by city name.
- **Five-Day Forecast:** View upcoming weather conditions and temperature ranges.
- **Weather Metrics:** Check humidity, wind speed, atmospheric pressure, and feels-like temperature.
- **Light & Dark Themes:** Switch between two visual themes.
- **Responsive Design:** Designed for desktop, tablet, and mobile devices.
- **Refresh Functionality:** Update weather information whenever needed.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- OpenWeatherMap API
- Vercel Serverless Functions
- Git and GitHub

## Project Structure

```text
WeatherNow/
│
├── api/
│   ├── weather.js
│   └── forecast.js
│
├── images/
│
├── index.html
├── style.css
├── script.js
└── .gitignore
```

## API Configuration

WeatherNow uses the OpenWeatherMap API to retrieve weather information.

The API key is stored securely as a server-side environment variable:

```text
OPENWEATHER_API_KEY
```

Configure this variable in your Vercel project under:

**Settings → Environment Variables**

Do not publish your API key in frontend JavaScript or commit it to GitHub.

## Deployment

The project is deployed using Vercel and connected to its GitHub repository.

Every new commit pushed to the connected GitHub repository can trigger a new deployment.

## Author

**Joel Daniel**

Developed as a personal web development project to explore JavaScript, API integration, responsive web design, and serverless functions.

---

*Stay Prepared. Stay Informed.*
