const API_KEY = "c1a33505630f4b489a753847252310";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const updateTime = document.getElementById("updateTime");
async function getWeather(city) {
  try {
    const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    const res = await fetch(url);

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    cityName.textContent = `${data.location.name}, ${data.location.country}`;
    temperature.textContent = `${data.current.temp_c}°C`;
    humidity.textContent = `${data.current.humidity}%`;
    wind.textContent = `${data.current.wind_kph} km/h`;
    updateTime.textContent = `Updated: ${data.location.localtime}`;
    weatherIcon.src = "https:" + data.current.condition.icon;

  } catch (err) {
    console.error(err);
    alert("⚠️ " + err.message);
  }
}
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
  else alert("Please enter a city name!");
});
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
window.addEventListener("load", () => getWeather("London"));
