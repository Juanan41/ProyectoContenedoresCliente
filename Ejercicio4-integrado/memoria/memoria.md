# Aplicación integrada con Docker

## 1. Introducción
En este ejercicio se ha desarrollado una **aplicación web integrada** que consume dos APIs REST externas mediante **Fetch API**:
- **Chuck Norris Jokes API**
- **OpenWeather API**

La aplicación se ejecuta dentro de un **contenedor Docker**, lo que permite realizar **pruebas locales** sin necesidad de servidores externos, cumpliendo con los requisitos indicados por el tutor.

---

## 2. Tecnologías utilizadas
Para el desarrollo del ejercicio se han empleado las siguientes tecnologías:

- **HTML5**: estructura de la aplicación.
- **CSS3**: estilos y presentación visual.
- **JavaScript**: lógica de la aplicación.
- **Fetch API**: consumo de APIs REST.
- **Docker**: contenedorización de la aplicación.
- **Nginx**: servidor web dentro del contenedor Docker.

---

## 3. Estructura del proyecto

La estructura del proyecto es la siguiente:

Ejercicio4-integrado/

├── css/
│ └── styles.css
├── js/
│ └── app.js
└── memoria/
  └── memoria.md
├── docker-compose.yml
├── Dockerfile
├── index.html


Esta organización permite separar claramente la lógica, los estilos, la estructura y la documentación.

---

## 4. Arquitectura Docker

### 4.1 Dockerfile
La aplicación se ejecuta dentro de un contenedor Docker utilizando **Nginx** como servidor web.  
El `Dockerfile` copia todos los archivos del proyecto al directorio servido por Nginx.

Dockerfile utilizado:

```dockerfile
FROM nginx:alpine

COPY . /usr/share/nginx/html

EXPOSE 80

Para facilitar la ejecución del contenedor se ha utilizado Docker Compose, exponiendo el puerto del contenedor al sistema local.

La aplicación se accede desde el navegador mediante la URL:

http://localhost:8084