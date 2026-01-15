# Proyecto Enero - Contenedores Docker (DWEC)

Repositorio con ejercicios del Proyecto de Enero.

## ✅ Ejercicio 1 - JSON Server en Docker
Estructura:
- contenedor/
  - docker-compose.yml
  - Dockerfile
  - index.html
  - server.json
  - package.json
  - app/
    - usuarios.json
    - pedidos.json
    - productos.json

### ▶️ Cómo ejecutarlo
Entrar en la carpeta contenedor y lanzar Docker Compose:

```bash
cd contenedor
docker compose up --build
