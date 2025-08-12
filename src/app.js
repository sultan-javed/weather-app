let API_KEY = "a8e71c9932b20c4ceb0aed183e6a83bb";
let cityinput = document.querySelector("#city-input");
let btncity = document.querySelector("#btncity");
let cityname = document.querySelector("#city-name");
let weathertype = document.querySelector("#weather-type");
let temp = document.querySelector("#temp");
let mintemp = document.querySelector("#min-temp");
let maxtemp = document.querySelector("#max-temp");
let windspeed = document.querySelector("#wind-speed");
let weathericon = document.querySelector("#weather-icon");

let getweather = (city) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  ).then((res) => res.json());
};

btncity.addEventListener("click", () => {
  let city = cityinput.value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }

  getweather(city)
    .then((data) => {
      if (data.cod !== 200) {
        alert(data.message);
        return;
      }
      showweatherdata(data);
    })
    .catch((error) => {
      console.error(error);
      alert("Network issue, please try again later...");
    });
});

let showweatherdata = (data) => {
  cityname.innerHTML = data.name;
  weathertype.innerHTML = data.weather[0].main;
  temp.innerHTML = `${Math.round(data.main.temp)}°C`;
  mintemp.innerHTML = `${Math.round(data.main.temp_min)}°C`;
  maxtemp.innerHTML = `${Math.round(data.main.temp_max)}°C`;
  windspeed.innerHTML = `${data.wind.speed} m/s`;

  let iconCode = data.weather[0].icon;
  let iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weathericon.src = iconUrl;
  weathericon.alt = data.weather[0].description;  
};
