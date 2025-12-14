function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "c36f4acca2e7188a5260a471aa206e86";

  if (city === "") {
    document.getElementById("result").innerHTML = "Enter a city name";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data);

      if (data.cod === 200) {
        if (data.cod === 200) {

  const weatherMain = data.weather[0].main.toLowerCase();
  const body = document.body;

  // Reset background
  body.className = "";

  // Apply weather-based background
  if (weatherMain.includes("clear")) {
    body.classList.add("sunny");
  } else if (weatherMain.includes("cloud")) {
    body.classList.add("cloudy");
  } else if (weatherMain.includes("rain") || weatherMain.includes("drizzle")) {
    body.classList.add("rainy");
  } else if (weatherMain.includes("snow")) {
    body.classList.add("cold");
  }

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById("result").innerHTML = `
    <h3>${data.name}</h3>
    <img src="${iconUrl}">
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Condition: ${data.weather[0].description}</p>
  `;
}
      } else {
        document.getElementById("result").innerHTML = data.message;
      }
    })
    .catch(err => {
      document.getElementById("result").innerHTML = "Error connecting to API";
      console.log(err);
    });
}