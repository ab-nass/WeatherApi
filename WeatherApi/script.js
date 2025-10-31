// const apiKey = ""; // Replace with your OpenWeatherMap API key
// const city = "New Delhi";

// // Fetch weather data
// async function getWeather() {
//   const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;
//   const geoRes = await fetch(geoUrl);
//   const geoData = await geoRes.json();

//   const { lat, lon } = geoData[0];

//   const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,hourly,alerts&appid=${apiKey}`;
//   const weatherRes = await fetch(weatherUrl);
//   const weatherData = await weatherRes.json();

//   // Current Weather
//   document.getElementById("temperature").innerText = `${Math.round(weatherData.current.temp)} °C`;
//   document.getElementById("description").innerText = weatherData.current.weather[0].description;

//   // 7-Day Forecast
//   const forecastContainer = document.getElementById("forecast");
//   forecastContainer.innerHTML = "";

//   weatherData.daily.slice(0, 7).forEach(day => {
//     const date = new Date(day.dt * 1000);
//     const options = { weekday: 'short' };
//     const dayName = date.toLocaleDateString('en-US', options);

//     const div = document.createElement("div");
//     div.classList.add("forecast-item");
//     div.innerHTML = `
//       <p><strong>${dayName}</strong></p>
//       <p>${Math.round(day.temp.day)} °C</p>
//       <p>${day.weather[0].main}</p>
//     `;
//     forecastContainer.appendChild(div);
//   });
// }

// // Show live date & time
// function updateDateTime() {
//   const now = new Date();
//   document.getElementById("datetime").innerText = now.toLocaleString();
// }
// setInterval(updateDateTime, 1000);

// // Initialize
// getWeather();
// updateDateTime();


// 🔑 Replace this with your own OpenWeatherMap API key
// const apiKey = "845fd4b9e97b016ddcb166fa5e564f53"; 
// const city = "New Delhi";

// // Fetch city coordinates (latitude & longitude)
// async function getCoordinates(cityName) {
//   const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${apiKey}`;
//   const response = await fetch(geoUrl);
//   const data = await response.json();

//   if (!data || data.length === 0) {
//     alert("City not found! Please check the name.");
//     throw new Error("City not found");
//   }

//   return { lat: data[0].lat, lon: data[0].lon, name: data[0].name };
// }

// // Fetch weather data using One Call API 3.0
// async function getWeatherData(lat, lon) {
//   const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&units=metric&appid=${apiKey}`;
//   const response = await fetch(weatherUrl);
//   if (!response.ok) throw new Error("Failed to fetch weather data");
//   return await response.json();
// }

// // Render current weather
// function displayCurrentWeather(weatherData, cityName) {
//   const tempElement = document.getElementById("temperature");
//   const descElement = document.getElementById("description");
//   const locationElement = document.getElementById("location");

//   const { temp, humidity } = weatherData.current;
//   const { description, icon } = weatherData.current.weather[0];

//   tempElement.innerHTML = `${Math.round(temp)} °C`;
//   descElement.innerHTML = `${description}<br>💧 ${humidity}% humidity`;
//   locationElement.innerHTML = `${cityName}`;
// }

// // Render 7-day forecast
// function displayForecast(weatherData) {
//   const forecastContainer = document.getElementById("forecast");
//   forecastContainer.innerHTML = "";

//   weatherData.daily.slice(0, 7).forEach((day) => {
//     const date = new Date(day.dt * 1000);
//     const options = { weekday: "short" };
//     const dayName = date.toLocaleDateString("en-US", options);

//     const { day: dayTemp } = day.temp;
//     const { main, icon } = day.weather[0];

//     const div = document.createElement("div");
//     div.classList.add("forecast-item");
//     div.innerHTML = `
//       <p><strong>${dayName}</strong></p>
//       <img src="https://openweathermap.org/img/wn/${icon}.png" alt="${main}" width="40">
//       <p>${Math.round(dayTemp)} °C</p>
//       <p>${main}</p>
//     `;
//     forecastContainer.appendChild(div);
//   });
// }

// // Show live date and time
// function updateDateTime() {
//   const now = new Date();
//   document.getElementById("datetime").innerText = now.toLocaleString();
// }
// setInterval(updateDateTime, 1000);

// // Main function to load weather
// async function loadWeather() {
//   try {
//     const { lat, lon, name } = await getCoordinates(city);
//     const weatherData = await getWeatherData(lat, lon);
//     displayCurrentWeather(weatherData, name);
//     displayForecast(weatherData);
//   } catch (error) {
//     console.error(error);
//     alert("Unable to load weather data. Please check API key or city name.");
//   }
// }

// // Initialize
// updateDateTime();
// loadWeather();



const apiKey = "3a3faf4c137d4736be380a39084da222"; // 🔑 Replace with your OpenWeather API key

// Fetch city coordinates
async function getCoordinates(cityName) {
  const geoUrl = `https://api.openweathermap.org/geo/3.0/direct?q=${cityName}&limit=1&appid=${apiKey}`;
  const response = await fetch(geoUrl);
  if (!response.ok) throw new Error("Failed to fetch coordinates");
  const data = await response.json();

  if (!data || data.length === 0) {
    alert("City not found! Please check the name.");
    throw new Error("City not found");
  }

  return { lat: data[0].lat, lon: data[0].lon, name: data[0].name };
}

// Fetch weather data (One Call 3.0)
async function getWeatherData(lat, lon) {
  const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&units=metric&appid=${apiKey}`;
  const response = await fetch(weatherUrl);
  if (!response.ok) throw new Error("Failed to fetch weather data");
  return await response.json();
}

// Display current weather
function displayCurrentWeather(weatherData, cityName) {
  const tempElement = document.getElementById("temperature");
  const descElement = document.getElementById("description");
  const locationElement = document.getElementById("location");

  const { temp, humidity } = weatherData.current;
  const { description, icon } = weatherData.current.weather[0];

  tempElement.innerHTML = `${Math.round(temp)} °C`;
  descElement.innerHTML = `${description}<br>💧 ${humidity}% humidity`;
  locationElement.innerHTML = `${cityName}`;
}

// Display 7-day forecast
function displayForecast(weatherData) {
  const forecastContainer = document.getElementById("forecast");
  forecastContainer.innerHTML = "";

  weatherData.daily.slice(0, 7).forEach((day) => {
    const date = new Date(day.dt * 1000);
    const options = { weekday: "short" };
    const dayName = date.toLocaleDateString("en-US", options);

    const { day: dayTemp } = day.temp;
    const { main, icon } = day.weather[0];

    const div = document.createElement("div");
    div.classList.add("forecast-item");
    div.innerHTML = `
      <p><strong>${dayName}</strong></p>
      <img src="https://openweathermap.org/img/wn/${icon}.png" alt="${main}" width="40">
      <p>${Math.round(dayTemp)} °C</p>
      <p>${main}</p>
    `;
    forecastContainer.appendChild(div);
  });
}

// Update live date and time
function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").innerText = now.toLocaleString();
}
setInterval(updateDateTime, 1000);

// Main function
async function loadWeather() {
  try {
    const cityInput = document.getElementById("city-input").value.trim();
    const city = cityInput || "New Delhi"; // Default city

    const { lat, lon, name } = await getCoordinates(city);
    const weatherData = await getWeatherData(lat, lon);
    displayCurrentWeather(weatherData, name);
    displayForecast(weatherData);
  } catch (error) {
    console.error(error);
    alert("Unable to load weather data. Check your API key or city name.");
  }
}

// Initialize app
updateDateTime();
loadWeather();
