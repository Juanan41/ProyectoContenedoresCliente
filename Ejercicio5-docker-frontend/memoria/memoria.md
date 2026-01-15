# Ejercicio 5 – Arquitectura Docker con Fetch API

## 1. Introducción

El ejercicio 5 tiene como objetivo construir una arquitectura Docker que permita
realizar pruebas locales de los ejercicios 2, 3 y 4 desarrollados previamente,
todos ellos basados en el consumo de APIs REST públicas mediante Fetch API en
JavaScript.

Este ejercicio no consiste en desarrollar una nueva aplicación, sino en integrar
y orquestar las aplicaciones ya existentes utilizando Docker y Docker Compose.

---

## 2. Ejercicios integrados

En esta arquitectura se reutilizan los siguientes ejercicios:

- **Ejercicio 2**: Aplicación web que consume la API Chuck Norris Jokes mediante
  Fetch API para mostrar chistes aleatorios y por categorías.
- **Ejercicio 3**: Aplicación web que consume la API OpenWeather para mostrar
  información meteorológica actual y datos históricos.
- **Ejercicio 4**: Aplicación web integrada que combina el consumo de las APIs
  Chuck Norris Jokes y OpenWeather en una misma aplicación, separando la
  información en distintos componentes.

Cada ejercicio mantiene su estructura y funcionamiento de forma independiente,
pero se integran en una arquitectura común para su ejecución conjunta.

---

## 3. Estructura del proyecto

La estructura del ejercicio 5 es la siguiente:

Ejercicio5-docker-frontend/
│
├── Ejercicio2-chuckNorris/
│ ├── Dockerfile
│ ├── index.html
│ ├── css/
│ ├── js/
│
├── Ejercicio3-openweather/
│ ├── Dockerfile
│ ├── index.html
│ ├── css/
│ ├── js/
│
├── Ejercicio4-integrado/
│ ├── Dockerfile
│ ├── index.html
│ ├── css/
│ ├── js/
│
└── memoria/
    └── memoria.md
├── docker-compose.yml


Cada ejercicio contiene su propio `Dockerfile`, mientras que el ejercicio 5
incluye un `docker-compose.yml` general que orquesta todos los servicios.

---

## 4. Dockerfile

Todos los ejercicios utilizan un Dockerfile sencillo basado en Nginx, encargado
de servir la aplicación web de forma estática:


Gestión de contenedores

Para evitar conflictos de nombres, antes de ejecutar el ejercicio 5 se eliminan
los contenedores creados previamente en ejecuciones individuales de los ejercicios
2, 3 y 4. De esta forma se garantiza una correcta gestión de contenedores Docker.

Conclusión

Con este ejercicio se demuestra el uso correcto de Docker y Docker Compose para
la ejecución de aplicaciones frontend que consumen APIs REST mediante Fetch API.
La arquitectura creada permite ejecutar y probar de forma local los ejercicios 2,
3 y 4 de manera conjunta, cumpliendo todos los requisitos establecidos en el
enunciado del ejercicio.
