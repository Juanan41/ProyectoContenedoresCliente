const btnConsultar = document.getElementById("btnConsultar");
const resultado = document.getElementById("resultado");

const API_KEY = "0a46245763b97bd741b09829da72d76a"; // OpenWeather
const FECHA_2021 = 1626307200; // 15 julio 2021 (timestamp)

btnConsultar.addEventListener("click", obtenerTiempo);

function obtenerTiempo() {
    const ciudad = document.getElementById("ciudad").value;

    if (ciudad === "") {
        resultado.textContent = "Por favor, introduce una ciudad.";
        return;
    }

    //  Obtener coordenadas de la ciudad
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`)
        .then(res => res.json())
        .then(datosActuales => {
            const lat = datosActuales.coord.lat;
            const lon = datosActuales.coord.lon;

            mostrarDatosHoy(datosActuales);

            // 2️⃣ Obtener datos históricos (15 julio 2021)
            obtenerDatosHistoricos(lat, lon);
        })
        .catch(() => {
            resultado.textContent = "Error al obtener los datos.";
        });
}

// DATOS DE HOY
function mostrarDatosHoy(datos) {
    resultado.innerHTML = `
        <h2>Tiempo actual</h2>
        <p><strong>Ciudad:</strong> ${datos.name}</p>
        <p><strong>Descripción:</strong> ${datos.weather[0].description}</p>
        <p><strong>Temperatura:</strong> ${datos.main.temp} ºC</p>
        <p><strong>Humedad:</strong> ${datos.main.humidity}%</p>
        <p><strong>Presión atmosférica:</strong> ${datos.main.pressure} hPa</p>
        <p><strong>Nubosidad:</strong> ${datos.clouds.all}%</p>
        <hr>
    `;
}

// DATOS 15 JULIO 2021
function obtenerDatosHistoricos(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/onecall/timemachine?lat=${lat}&lon=${lon}&dt=${FECHA_2021}&appid=${API_KEY}&units=metric&lang=es`)
        .then(res => {
            if (!res.ok) {
                throw new Error("Datos históricos no disponibles");
            }
            return res.json();
        })
        .then(datos => {
            const clima = datos.current;

            resultado.innerHTML += `
                <h2>Tiempo el 15 de julio de 2021</h2>
                <p><strong>Descripción:</strong> ${clima.weather[0].description}</p>
                <p><strong>Temperatura:</strong> ${clima.temp} ºC</p>
                <p><strong>Humedad:</strong> ${clima.humidity}%</p>
                <p><strong>Presión atmosférica:</strong> ${clima.pressure} hPa</p>
                <p><strong>Nubosidad:</strong> ${clima.clouds}%</p>
            `;
        })
        .catch(() => {
            resultado.innerHTML += `
                <h2>Tiempo el 15 de julio de 2021</h2>
                <p>No disponible en el plan gratuito de OpenWeather.</p>
            `;
        });
}

