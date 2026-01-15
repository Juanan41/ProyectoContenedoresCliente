# Ejercicio 2 – Chuck Norris Jokes con Docker

## 1. Introducción
En este ejercicio se ha desarrollado una aplicación web que consume la **API pública Chuck Norris Jokes** mediante **JavaScript y Fetch API**.  
La aplicación permite mostrar chistes de forma dinámica y realizar búsquedas, cumpliendo los requisitos funcionales indicados en el enunciado.

Además, la aplicación se ejecuta dentro de un **contenedor Docker**, lo que permite realizar pruebas locales sin necesidad de servidores externos.

---

## 2. Tecnologías utilizadas
Para la realización del ejercicio se han utilizado las siguientes tecnologías:

- **HTML5**: estructura de la aplicación web.
- **CSS3**: estilos y presentación visual.
- **JavaScript**: lógica de la aplicación.
- **Fetch API**: consumo de la API REST.
- **Docker**: contenedorización de la aplicación.
- **Nginx**: servidor web utilizado dentro del contenedor Docker.

---

## 3. Descripción de la aplicación
La aplicación web permite:

- Mostrar un **chiste aleatorio**.
- Mostrar la **fecha de actualización** del chiste.
- Mostrar la **categoría** a la que pertenece el chiste.
- Mostrar una **lista de categorías disponibles**.
- Obtener un chiste aleatorio a partir de una **búsqueda por texto**.

Los datos se obtienen en formato **JSON** desde la API Chuck Norris Jokes y se procesan dinámicamente en el navegador.

---

## 4. Consumo de la API Chuck Norris Jokes

### 4.1 Endpoints utilizados

- Chiste aleatorio:
https://api.chucknorris.io/jokes/random


- Listado de categorías:
https://api.chucknorris.io/jokes/categories


- Búsqueda de chistes por texto:
https://api.chucknorris.io/jokes/search



La aplicación selecciona un chiste aleatorio de los resultados obtenidos en las búsquedas.

---

## 5. Uso de Fetch API
Las peticiones HTTP se realizan mediante **Fetch API**, gestionando las respuestas de forma asíncrona.

Se procesan correctamente:
- Los datos devueltos por la API.
- La actualización dinámica del contenido HTML.
- El manejo básico de errores en caso de que no se obtengan resultados.

---

## 6. Arquitectura Docker

### 6.1 Estructura del proyecto

Ejercicio2-chuckNorris

├── css/
│ └── styles.css
├── js/
│ └── app.js
└── memoria/
  └── memoria.md
├── docker-compose.yml
├── Dockerfile
├── index.html  



---

### 6.2 Dockerfile
La aplicación se ejecuta dentro de un contenedor Docker utilizando **Nginx** como servidor web.

## Docker Compose
Para facilitar la ejecución del contenedor se utiliza Docker Compose, exponiendo el puerto del contenedor al sistema local.


http://localhost:8082

Para ejecutar la aplicación desde Docker se siguen los siguientes pasos:

Abrir una terminal en la carpeta del proyecto.



Acceder desde el navegador a:

http://localhost:8082

De esta forma se realizan pruebas locales utilizando Docker.

## Conclusión
La aplicación desarrollada cumple con los objetivos del ejercicio:

Consumo correcto de una API REST externa.

Uso de Fetch API para realizar peticiones asíncronas.

Actualización dinámica del contenido web.

Ejecución de la aplicación desde un contenedor Docker.


