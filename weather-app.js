
 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error-msg");
const weatherResult = document.getElementById("weather-result");
const placeholder = document.getElementById("placeholder");

const cityNameEl = document.getElementById("city-name");
const dateTimeEl = document.getElementById("date-time");
const weatherIconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

searchBtn.addEventListener("click", () => {
  handleSearch();
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

function handleSearch() {
  var city = cityInput.value.trim();

  if (city === "") {
    showError("Please enter a city name.");
    return;
  }

  fetchWeather(city);
}

function fetchWeather(city) {
  var url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
  showLoading();

  fetch(url)
  .then((response) => {
    if (!response.ok) {
      throw new Error("City not found");
    }
    return response.json();
  }).then((data) => {
    if (Number(data.cod) === 200) {
      displayWeather(data);
    } else {
      showError("City not found. Please check the spelling and try again.");
    }
  }).catch((error) => {
    console.log("Fetch error:",error);
    showError("Network error. Please check your internet connection.")
  });
}

function displayWeather(data) {

  var cityName = `${data.name}, ${data.sys.country}`;
  var temperature = Math.round(data.main.temp);
  var condition = data.weather[0].description;
  var weatherCode = data.weather[0].id;
  var humidity = `${data.main.humidity}%`;
  var windSpeed = `${data.wind.speed} m/s`;

  cityNameEl.textContent = cityName;
  dateTimeEl.textContent = getCurrentDateTime();
  temperatureEl.textContent = temperature;
  conditionEl.textContent = condition;
  humidityEl.textContent = humidity;
  windSpeedEl.textContent = windSpeed;

  weatherIconEl.textContent = getWeatherEmoji(weatherCode);

  hideLoading();
  errorMsg.classList.add("hidden");
  placeholder.classList.add("hidden");
  weatherResult.classList.remove("hidden");
}

function getWeatherEmoji(code) {
    if (code >= 200 && code < 300) { return "⛈️"; }
    if (code >= 300 && code < 400) { return "🌦️"; }
    if (code >= 500 && code < 600) { 
      if (code === 511){return"🌨️";}
      return "🌧️"; 
    }
    if (code >= 600 && code < 700) { return "❄️"; }
    if (code >= 700 && code < 800) { return "🌫️"; }
    if (code === 800) { return "☀️"; }
    if (code === 801) { return "🌤️"; }
    if (code === 802) { return "⛅"; }
    if (code >= 803) { return "☁️"; }
    
    return "🌡️";
  
}

function getCurrentDateTime () {
  return dayjs().format("dddd, MMMM D, YYYY · h:mm A");
}

function showLoading() {
  loading.classList.remove("hidden");
  errorMsg.classList.add("hidden");
  weatherResult.classList.add("hidden");
  placeholder.classList.add("hidden");
  searchBtn.disabled = true;
}

function hideLoading() {
  loading.classList.add("hidden");
  searchBtn.disabled = false;
}

function showError(message) {
  hideLoading();
  errorMsg.textContent = `❌ ${message}`;
  errorMsg.classList.remove("hidden");
  weatherResult.classList.add("hidden");
  placeholder.classList.remove("hidden");
}