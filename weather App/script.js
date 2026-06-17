const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");

const API_KEY = "6e94e9bb2af8ad1cfc6915f9bc464000";

searchBtn.addEventListener("click", function () {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
        .then((response) => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then((data) => {
            temp.innerText = `Temperature: ${data.main.temp}°C`;
            condition.innerText = `Condition: ${data.weather[0].description}`;
            humidity.innerText = `Humidity: ${data.main.humidity}%`;
        })
        .catch((error) => {
            alert(error.message);
            console.log(error);
        });
});