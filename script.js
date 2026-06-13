const apikey = "d0dc679aad98c0b2b0e4ee267f5a3916";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let searsBox = document.querySelector(".search input");
let searsBtn = document.querySelector(".search button");
let weatherIcon = document.querySelector(".weather-icon");

async function chec(city) {
    let response = await fetch(apiUrl + city + `&appid=${apikey}`);
    
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else {
        let data = await response.json();
        console.log(data);
        
        // HTML को अपडेट करना
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
        
        // मौसम के अनुसार आइकॉन बदलना
        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "./images/clouds.png";
        }
        else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "./images/clear.png";
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "./images/rain.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "./images/drizzle.png";
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "./images/mist.png"; 
        }
        
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searsBtn.addEventListener("click", () => {
    chec(searsBox.value);
});