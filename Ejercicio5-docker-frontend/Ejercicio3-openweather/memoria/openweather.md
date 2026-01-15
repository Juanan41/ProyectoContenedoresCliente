# Ejercicio 3 – OpenWeather con Docker

## 1. Introducción
En este ejercicio se ha desarrollado una aplicación web sencilla que consume la
**API REST de OpenWeather** mediante **JavaScript y Fetch API**.  
La aplicación permite consultar información meteorológica de una ubicación
introducida por el usuario y mostrar los datos obtenidos de forma dinámica.

La aplicación se ejecuta dentro de un **contenedor Docker**, lo que permite
realizar pruebas locales sin necesidad de servidores externos, cumpliendo los
requisitos indicados en el enunciado.

---

## 2. Tecnologías utilizadas
Para la realización del ejercicio se han empleado las siguientes tecnologías:

- **HTML5**: estructura de la aplicación web.
- **CSS3**: estilos y presentación visual.
- **JavaScript**: lógica de la aplicación.
- **Fetch API**: consumo de la API REST.
- **Docker**: contenedorización de la aplicación.
- **Nginx**: servidor web utilizado dentro del contenedor Docker.
- **OpenWeather API**: servicio externo de información meteorológica.

---

## 3. Estructura del proyecto

Ejercicio3-openweather/

├── css/
│ └── styles.css
├── js/
│ └── app.js
└── memoria/
  └── openweather.md
├── docker-compose.yml
├── Dockerfile
├── index.html


La estructura del proyecto permite separar claramente la lógica, los estilos,
la estructura HTML y la configuración de Docker.

---

## 4. Arquitectura Docker

### 4.1 Dockerfile
La aplicación se ejecuta dentro de un contenedor Docker utilizando **Nginx**
como servidor web. El `Dockerfile` copia los archivos del proyecto al directorio
servido por Nginx.

Para facilitar la ejecución del contenedor se ha utilizado Docker Compose,
exponiendo el puerto del contenedor al sistema local.

La aplicación se accede desde el navegador mediante la URL:
http://localhost:8083

Funcionamiento de la aplicación

La aplicación dispone de un campo de texto para introducir el nombre de una
ciudad y un botón para realizar la consulta meteorológica.

El flujo de funcionamiento es el siguiente:

El usuario introduce una ciudad.

Se realiza una petición HTTP al endpoint /data/2.5/weather.

Se muestran los datos meteorológicos actuales.

A partir de las coordenadas obtenidas, se intenta realizar una consulta
histórica correspondiente al 15 de julio de 2021.

6. Datos meteorológicos mostrados
6.1 Datos actuales

Para la fecha actual se muestran los siguientes datos:

Nombre de la ciudad.

Descripción del estado del tiempo.

Temperatura.

Humedad.

Presión atmosférica.

Porcentaje de nubosidad.

Estos datos se obtienen mediante el endpoint: 
/data/2.5/weather

Limitación del servicio

Durante la implementación se ha comprobado que el endpoint
/data/2.5/onecall/timemachine no está disponible en el plan gratuito de
OpenWeather, devolviendo un error HTTP 401 (Unauthorized) aunque la API Key
sea válida.

Esta limitación impide mostrar los datos meteorológicos correspondientes al
15 de julio de 2021, ya que el acceso a dicha información requiere un plan de
pago.

La aplicación gestiona correctamente esta situación mostrando un mensaje
informativo al usuario, evitando errores en la ejecución.

Manejo de errores y CORS

Se ha implementado control de errores en las peticiones HTTP para evitar fallos
en la aplicación.

Algunas cabeceras HTTP no son accesibles desde JavaScript debido a las
políticas CORS del navegador, por lo que la información mostrada corresponde
a la hora local del sistema en el momento de recepción de la respuesta.
