const API_KEY = "TU_API_KEY_OPENWEATHER";

// ELEMENTOS
const jokeResult = document.getElementById("jokeResult");
const jokeHttp = document.getElementById("jokeHttp");
const weatherResult = document.getElementById("weatherResult");
const weatherHttp = document.getElementById("weatherHttp");
const ultimaActualizacion = document.getElementById("ultimaActualizacion");
const btnJoke = document.getElementById("btnJoke");

// EVENTO CHISTE
btnJoke.addEventListener("click", obtenerChiste);

// CHISTE ALEATORIO
function obtenerChiste() {
    fetch("https://api.chucknorris.io/jokes/random")
        .then(res => {
            jokeHttp.innerHTML = `
                <p>Status HTTP: ${res.status}</p>
                <p>Fecha: ${new Date().toLocaleString("es-ES")}</p>

            `;
            return res.json();
        })
        .then(datos => {
            jokeResult.innerHTML = `<p>${datos.value}</p>`;
        });
}

// TIEMPO (CIUDAD FIJA)
function obtenerTiempo() {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=Madrid&appid=${API_KEY}&units=metric&lang=es`)
        .then(res => {
            weatherHttp.innerHTML = `
                <p>Status HTTP: ${res.status}</p>
                <p>Fecha: ${new Date().toLocaleString("es-ES")}</p>

            `;
            return res.json();
        })
        .then(datos => {
            weatherResult.innerHTML = `
                <p><strong>Descripción:</strong> ${datos.weather[0].description}</p>
                <p><strong>Temperatura:</strong> ${datos.main.temp} ºC</p>
                <p><strong>Humedad:</strong> ${datos.main.humidity}%</p>
            `;

            ultimaActualizacion.textContent =
                "Última actualización: " + new Date().toLocaleString("es-ES");
        });
}

// ACTUALIZACIÓN AUTOMÁTICA CADA 20 SEGUNDOS
obtenerTiempo();
setInterval(obtenerTiempo, 20000);
