
const cityInput = document.getElementById("cityInput");
let currentCity = "Mumbai";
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


const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);

const API_KEY = isLocal ? window.LOCAL_OPENWEATHER_API_KEY : "";

const BASE_URL = isLocal
    ? "https://api.openweathermap.org/data/2.5/weather"
    : "/api/weather";

const FORECAST_BASE_URL = isLocal
    ? "https://api.openweathermap.org/data/2.5/forecast"
    : "/api/forecast";

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.remove("light-theme");
    themeIcon.textContent = "☀️";
} else {
    document.body.classList.add("light-theme");
    themeIcon.textContent = "🌙";
}

searchBtn.addEventListener("click",() => getWeather());

cityInput.addEventListener("input", () => {
    const searchText = cityInput.value.trim().toLowerCase();

    suggestionsList.innerHTML = "";
    selectedSuggestion = -1;

    if (searchText.length < 2) {
        hideSuggestions();
        return;
    }

    currentSuggestions = allCities
        .filter(city =>
            city.name.toLowerCase().startsWith(searchText)
        )
        .slice(0, 10);

    if (currentSuggestions.length === 0) {
        hideSuggestions();
        return;
    }

    currentSuggestions.forEach((city, index) => {
        const item = document.createElement("div");

        item.classList.add("suggestion-item");
        item.textContent = `${city.name}, ${city.country}`;

        item.addEventListener("click", () => {
            selectCity(index);
        });

        suggestionsList.appendChild(item);
    });

    suggestionsList.style.display = "block";
});



let allCities = [];

fetch("cities.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load city database");
        }
        return response.json();
    })
    .then(data => {
        allCities = data;
        console.log("Cities loaded:", allCities.length);
    })
    .catch(error => {
        console.error("City database error:", error);
    });


const suggestionsList = document.getElementById("suggestionsList");
let selectedSuggestion = -1;
let currentSuggestions = [];

cityInput.addEventListener("input", () => {
    const searchText = cityInput.value.trim().toLowerCase();

    suggestionsList.innerHTML = "";

    if (searchText.length < 2) {
        suggestionsList.style.display = "none";
        return;
    }

    const matches = allCities
        .filter(city =>
            city.name.toLowerCase().startsWith(searchText)
        )
        .slice(0, 10);

    if (matches.length === 0) {
        suggestionsList.style.display = "none";
        return;
    }

    matches.forEach(city => {
        const item = document.createElement("div");

        item.classList.add("suggestion-item");
        item.textContent = `${city.name}, ${city.country}`;

        item.addEventListener("click", () => {
            cityInput.value = `${city.name}, ${city.country}`;
            suggestionsList.style.display = "none";

            // We'll connect the selected city to weather data next.
        });

        suggestionsList.appendChild(item);
    });

    suggestionsList.style.display = "block";
});


function getWeather(){
    const city=cityInput.value.trim();
    currentCity=city;
    if(!city){
        errorMessage.textContent="Search bar is empty !!";
        return;
    }
    errorMessage.textContent="";

    const weatherURL = isLocal
        ? `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        : `${BASE_URL}?city=${encodeURIComponent(city)}`;    
    fetch(weatherURL)
    .then(response => {
        if(!response.ok){
            throw new Error("City not found");
        }
        errorMessage.textContent="";
        return response.json();
    })
    .then(data => {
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

        getForecast(city);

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

function getForecast(city){
    const forecastURL = isLocal
        ? `${FORECAST_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        : `${FORECAST_BASE_URL}?city=${encodeURIComponent(city)}`;    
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
    cityInput.value = currentCity;
    refreshBtn.classList.add("loading");
    getWeather();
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


function selectCity(index) {
    const city = currentSuggestions[index];

    if (!city) return;

    cityInput.value = `${city.name}, ${city.country}`;

    currentCity = cityInput.value;

    hideSuggestions();

    getWeather();
}
