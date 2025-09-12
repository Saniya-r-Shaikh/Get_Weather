document.addEventListener('DOMContentLoaded', () => {
  let input = document.getElementById("city");
  let button = document.getElementById("btn");
  let data = document.getElementById("weather-data");
  let name = document.getElementById("city-name");
  let temperature=document.getElementById("temperature")
  let description = document.getElementById("description");
  


  const API_KEY = "dbb593b15e674d94ba8152442252508";

  button.addEventListener('click', async () => {
    let city = input.value.trim();
    if (!city) return;
    
    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    }
    catch(error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`;
    const response = await fetch(url);
    const data = response.json();
    return data;
  }

  async function displayWeatherData(data) {
    console.log(data);
    const { current, location } = data;
    name.textContent = `${location.name} , ${location.region}`;
    temperature.textContent = `Temperature: ${current.temp_c}°C`;
    description.innerHTML = `Weather: ${current.condition.text}`;
  }


















})