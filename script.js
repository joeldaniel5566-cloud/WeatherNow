
const cityInput = document.getElementById("cityInput");
let currentLocation = { city: "Mumbai" };
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const currentDate = document.getElementById("currentDate");
const temperature = document.getElementById("temperature");
const weatherDesc = document.getElementById("weatherDesc");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");

const forecastContainer = document.getElementById("forecastContainer");
const lastUpdated = document.getElementById("lastUpdated");
const refreshBtn = document.getElementById("refreshBtn");
const errorMessage = document.getElementById("errorMessage");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const suggestionsList = document.getElementById("suggestionsList");
const searchInput = document.getElementById("cityInput");

const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);

const API_KEY = isLocal ? window.LOCAL_OPENWEATHER_API_KEY : "";

const BASE_URL = isLocal
    ? "https://api.openweathermap.org/data/2.5/weather"
    : "/api/weather";

const FORECAST_BASE_URL = isLocal
    ? "https://api.openweathermap.org/data/2.5/forecast"
    : "/api/forecast";

const GEOCODE_URL = isLocal
    ? "https://api.openweathermap.org/geo/1.0/direct"
    : "/api/geocode";

let searchTimeout;
let selectedSuggestion = -1;
let currentSuggestions = [];

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.remove("light-theme");
    themeIcon.textContent = "☀️";
} else {
    document.body.classList.add("light-theme");
    themeIcon.textContent = "🌙";
}

searchBtn.addEventListener("click",() => getWeather());

function getWeather(locationOverride = null) {

    let locationData;

    if (locationOverride && typeof locationOverride === "object") {
        locationData = locationOverride;
    } else {
        locationData = {
            city: typeof locationOverride === "string"
                ? locationOverride
                : cityInput.value.trim()
        };
    }

    const hasCoordinates =
        locationData.lat != null && locationData.lon != null;

    const city = locationData.name
        ? `${locationData.name}, ${locationData.country}`
        : locationData.city;

    if (!city) {
        errorMessage.textContent = "Search bar is empty !!";
        return;
    }

    errorMessage.textContent = "";

    const locationQuery = hasCoordinates
        ? `lat=${locationData.lat}&lon=${locationData.lon}`
        : isLocal
            ? `q=${encodeURIComponent(city)}`
            : `city=${encodeURIComponent(city)}`;

    const weatherURL = isLocal
        ? `${BASE_URL}?${locationQuery}&appid=${API_KEY}&units=metric`
        : `${BASE_URL}?${locationQuery}`;    
    fetch(weatherURL)
    .then(response => {
        if(!response.ok){
            throw new Error("City not found");
        }
        errorMessage.textContent="";
        return response.json();
    })
    .then(data => {
        currentLocation = locationData;
        cityName.textContent=`${data.name}, ${data.sys.country}`;
        temperature.textContent=`${data.main.temp}°C`;
        weatherDesc.textContent=data.weather[0].description.toUpperCase();
        feelsLike.textContent=`Feels like ${data.main.feels_like}°C`;
        
        const weatherId=data.weather[0].id;
        const iconCode=data.weather[0].icon;

        const dateOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        };

        const timeOptions = {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        };
        lastUpdated.textContent = `Last Updated: ${new Date().toLocaleTimeString('en-IN',timeOptions)}`;


        const date=new Date().toLocaleDateString(`en-${data.sys.country}`,dateOptions);

        const time=new Date().toLocaleTimeString(`en-${data.sys.country}`,timeOptions);

        currentDate.textContent = `${date} · ${time}`;

        humidity.textContent=`${data.main.humidity} %`;
        windSpeed.textContent=`${data.wind.speed} m/s`;
        pressure.textContent=`${data.main.pressure} hPa`;

        weatherIcon.src= getWeatherIcon(weatherId,iconCode);

        getForecast(locationData);

    })
    .catch(error => {
        errorMessage.textContent=error.message;
        console.error(error);
        cityInput.focus();
    });
}


window.addEventListener("DOMContentLoaded", () => {
    cityInput.value = "Mumbai";
    getWeather();
});

function getForecast(locationData) {

    const hasCoordinates =
        locationData.lat != null && locationData.lon != null;

    const city = locationData.name
        ? `${locationData.name}, ${locationData.country}`
        : locationData.city;

    const locationQuery = hasCoordinates
        ? `lat=${locationData.lat}&lon=${locationData.lon}`
        : isLocal
            ? `q=${encodeURIComponent(city)}`
            : `city=${encodeURIComponent(city)}`;

    const forecastURL = isLocal
        ? `${FORECAST_BASE_URL}?${locationQuery}&appid=${API_KEY}&units=metric`
        : `${FORECAST_BASE_URL}?${locationQuery}`;

    fetch(forecastURL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Forecast unavailable");
        }
        return response.json();
    })
    .then(data => {
        
        forecastContainer.innerHTML = "";

        const groupedForecast={};

        data.list.forEach(item =>{
            const date=item.dt_txt.split(" ")[0];

            if(!groupedForecast[date]){
                groupedForecast[date]=[];
            }

            groupedForecast[date].push(item);

        });

            Object.keys(groupedForecast).forEach(date => {
                const dailyData = groupedForecast[date];
                const temperatures = dailyData.map(item => item.main.temp);
                
                const min=Math.min(...temperatures);
                const max=Math.max(...temperatures);
                console.log(date, "Maximum:", max, "Minimum:", min);
                const dateOption = {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                };

            const forecastDate = new Date(date).toLocaleDateString("en-IN",dateOption);

            const item = dailyData.find(item =>
                item.dt_txt.includes("12:00:00")
            ) || dailyData[0];       

            const desc=item.weather[0].description.toUpperCase();
            const wid=item.weather[0].id;
            const icon=item.weather[0].icon;
            
            const forecastIcon = getWeatherIcon(wid,icon);

            forecastContainer.innerHTML += `
                <div class="forecast-card">
                    <p>${forecastDate}</p>
                    <img src="${forecastIcon}" alt="">
                    <div class="temp">
                        <h2 class="maximum">${max}° </h2>
                        <h2 class="minimum">/ ${min}°</h2>
                    </div>
                    <p>${desc}</p>
                </div>`;
        });
    })
    .catch(error => {
        console.error("Forecast error:", error);

        forecastContainer.innerHTML =
            "<p>Forecast is currently unavailable.</p>";
    });

            
    }

function getWeatherIcon(id, iconCode) {
    if (id === 800 && iconCode.endsWith("d")) {
        return "images/Clear Sky.png";
    }
    else if (id === 800 && iconCode.endsWith("n")) {
        return "images/Clear Night.png";
    }
    else if (id === 801) {
        return "images/Few Clouds.png";
    }
    else if (id === 802) {
        return "images/Scattered Clouds.png";
    }
    else if (id === 803 || id === 804) {
        return "images/Overcast Clouds.png";
    }
    else if (id >= 200 && id < 300) {
        return "images/Thunderstorm.png";
    }
    else if (id >= 300 && id < 600) {
        return "images/Rain.png";
    }
    else if (id >= 600 && id < 700) {
        return "images/Snow.png";
    }
    else if (id >= 700 && id < 800) {
        return "images/Mist.png";
    }
    else {
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }
}

refreshBtn.addEventListener("click", () => {
    cityInput.value = currentLocation.name
        ? `${currentLocation.name}, ${currentLocation.country}`
        : currentLocation.city;

    refreshBtn.classList.add("loading");

    getWeather(currentLocation);
});

refreshBtn.addEventListener("animationend", () => {
    refreshBtn.classList.remove("loading");
});

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {
        themeIcon.textContent = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        themeIcon.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    }
});

cityInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);

    const query = cityInput.value.trim();

    errorMessage.textContent = "";
    selectedSuggestion = -1;

    if (query.length < 3) {
        hideSuggestions();
        return;
    }

    searchTimeout = setTimeout(() => {
        getCitySuggestions(query);
    }, 50);
});

async function getCitySuggestions(query) {
    try {
        const suggestionURL = isLocal
            ? `${GEOCODE_URL}?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
            : `${GEOCODE_URL}?city=${encodeURIComponent(query)}`;

        const response = await fetch(suggestionURL);

        if (!response.ok) {
            throw new Error("Unable to load suggestions");
        }

        const data = await response.json();

        if (cityInput.value.trim() !== query) return;

        currentSuggestions = data;
        suggestionsList.innerHTML = "";

        if (data.length === 0) {
            suggestionsList.innerHTML = `
                <div class="suggestion-item">
                    No matching cities found
                </div>
            `;

            suggestionsList.style.display = "block";
            return;
        }

        data.forEach((city, index) => {
            const suggestion = document.createElement("div");

            suggestion.className = "suggestion-item";

            suggestion.textContent = [
                city.name,
                city.state,
                city.country
            ].filter(Boolean).join(", ");

            suggestion.addEventListener("click", () => {
                selectCity(index);
            });

            suggestionsList.appendChild(suggestion);
        });

        suggestionsList.style.display = "block";

    } catch (error) {
        console.error("Suggestion error:", error);
        hideSuggestions();
    }
}

function selectCity(index) {

    const selectedCity = currentSuggestions[index];

    if (!selectedCity) return;

    cityInput.value = `${selectedCity.name}, ${selectedCity.country}`;

    hideSuggestions();

    getWeather(selectedCity);
}

cityInput.addEventListener("keydown", (event) => {

    const items = suggestionsList.querySelectorAll(".suggestion-item");

    if (event.key === "ArrowDown" && items.length > 0) {
        event.preventDefault();

        selectedSuggestion++;

        if (selectedSuggestion >= items.length) {
            selectedSuggestion = 0;
        }

        updateSelectedSuggestion(items);
    }

    else if (event.key === "ArrowUp" && items.length > 0) {
        event.preventDefault();

        selectedSuggestion--;

        if (selectedSuggestion < 0) {
            selectedSuggestion = items.length - 1;
        }

        updateSelectedSuggestion(items);
    }

    else if (event.key === "Enter") {
        event.preventDefault();

        if (selectedSuggestion >= 0) {
            selectCity(selectedSuggestion);
        } else {
            hideSuggestions();
            getWeather();
        }
    }

    else if (event.key === "Escape") {
        hideSuggestions();
    }
});

function updateSelectedSuggestion(items) {
    items.forEach((item, index) => {
        item.classList.toggle(
            "active",
            index === selectedSuggestion
        );
    });
}

function hideSuggestions() {
    suggestionsList.style.display = "none";
    selectedSuggestion = -1;
}

document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-input-wrapper")) {
        hideSuggestions();
    }
});
