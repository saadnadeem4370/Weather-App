const api = "https://api.open-meteo.com/v1/forecast";

async function getWeatherByCoords(lat, lon, cityName="Your Location") {
  const res = await fetch(`${api}?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`);
  const data = await res.json();

  const w = data.current_weather;

  document.getElementById("city").innerText = cityName;
  document.getElementById("temp").innerText = w.temperature + "°C";
  document.getElementById("wind").innerText = w.windspeed;

  document.getElementById("humidity").innerText =
    data.hourly.relativehumidity_2m[0];

  // icon
  document.getElementById("icon").innerText =
    w.weathercode === 0 ? "☀️" :
    w.weathercode < 3 ? "🌤" :
    w.weathercode < 7 ? "☁️" : "🌧";

  document.getElementById("desc").innerText = "Live Weather";
}

// CITY SEARCH
async function getWeather() {
  const city = document.getElementById("cityInput").value;

  const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
  const gdata = await geo.json();

  if (!gdata.results) return alert("City not found");

  const { latitude, longitude, name } = gdata.results[0];

  getWeatherByCoords(latitude, longitude, name);
}

// GPS LOCATION
function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    getWeatherByCoords(lat, lon, "My Location");
  });
}

// DARK MODE
function toggleMode() {
  document.body.classList.toggle("dark");
}