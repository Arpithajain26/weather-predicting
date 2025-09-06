document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("wather-info"); // matches your HTML
  const cityNameEl = document.getElementById("city-name");
  const tempEl = document.getElementById("temperature");
  const descEl = document.getElementById("description");
  const errorEl = document.getElementById("error-message");

  const API_KEY = "a33c08923e29791adedeb5aa3f4cf0fe"; // your API key

  // events
  getWeatherBtn.addEventListener("click", fetchAndShowWeather);
  cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") fetchAndShowWeather();
  });

  async function fetchAndShowWeather() {
    const city = cityInput.value.trim();
    if (!city) {
      showError("Please enter a city name.");
      return;
    }

    clearError();
    // loading state
    const originalBtnText = getWeatherBtn.textContent;
    getWeatherBtn.disabled = true;
    getWeatherBtn.textContent = "Loading...";

    try {
      const data = await fetchWeather(city);
      displayWeather(data);
    } catch (err) {
      showError(err?.message || "Unable to fetch weather. Please try again.");
    } finally {
      getWeatherBtn.disabled = false;
      getWeatherBtn.textContent = originalBtnText;
    }
  }

  async function fetchWeather(city) {
    const q = encodeURIComponent(city);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${q}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);
    if (!res.ok) {
      // try to read API error message
      let body = {};
      try {
        body = await res.json();
      } catch (_) {}
      const msg =
        body && body.message ? capitalize(body.message) : `HTTP ${res.status}`;
      throw new Error(capitalize(msg));
    }
    return res.json();
  }

  function displayWeather(data) {
    if (!data || !data.main || !Array.isArray(data.weather)) {
      throw new Error("Invalid data from API.");
    }

    errorEl.classList.add("hidden");
    weatherInfo.classList.remove("hidden");

    const country = data.sys && data.sys.country ? `, ${data.sys.country}` : "";
    cityNameEl.textContent = `${data.name}${country}`;

    const temp =
      typeof data.main.temp === "number" ? Math.round(data.main.temp) : "-";
    tempEl.textContent = `🌡️ ${temp} °C`;

    const desc =
      data.weather[0] && data.weather[0].description
        ? capitalize(data.weather[0].description)
        : "";
    descEl.textContent = `🌥️ ${desc}`;
  }

  function showError(message = "City not found. Please try again.") {
    weatherInfo.classList.add("hidden");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }

  function clearError() {
    errorEl.classList.add("hidden");
    errorEl.textContent = "";
  }

  function capitalize(s) {
    if (!s) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
});
