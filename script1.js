document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info"); // matches your HTML
  const cityNameDisplay = document.getElementById("city-name");
  const temperaturedisplay = document.getElementById("temperature");
  const descriptiondisplay = document.getElementById("description");
  const errormessage = document.getElementById("error-message");

  const API_KEY = "a33c08923e29791adedeb5aa3f4cf0fe"; // your API key
  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;
    // it may throw an error
    // server/database is always in another continent
    try {
      const weatherdata = await fetchwatherdata(city);
      displayweatherdata(weatherdata);
    } catch (error) {
      showerror();
    }
  });
  async function fetchwatherdata(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    console.log(typeof response);
    console.log("RESPONSE", response);
    if (!response.ok) {
      throw new Error("city not found");
    }
    const data = await response.json();
    return data;
  }
  function displayweatherdata(data) {
    console.log(data);
    const { name, main, weather } = data;
    cityNameDisplay.textContent = name;
    temperaturedisplay.textContent = `Temperature:${main.temp}`;
    descriptiondisplay.textContent = `Weather:${weather[0].description}`;

    // unlock thr display
    weatherInfo.classList.remove("hidden");
    errormessage.classList.add("hidden");
  }
  function showerror() {
    weatherInfo.classList.add("hidden");
    errormessage.classList.remove("hidden");
  }
});
