let apiKey = "f3e87f257d307faf937ab1b52d1ee3ee";

document.getElementById('getWeather').addEventListener("click", async function () {
    let city = document.getElementById("cityInput").value;

    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        let data = await response.json();
        console.log("This is api data :",data)

        let result = `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
        `;

        document.getElementById('weatherResult').innerHTML = result;
    } catch (error) {
        document.getElementById('weatherResult').innerHTML = "City not found!";
    }
});

