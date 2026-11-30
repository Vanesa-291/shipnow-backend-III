# ShipNow

API desarrollada con Node.js, Express y MongoDB, organizada en capas (Controller, Service y Repository).

Comisión 102160 - Programación Backend III: Testing y Escalabilidad.

## Estado

Pre-entrega Módulo 1 en desarrollo. Listo: configuración de entorno, constantes y conexión a la base de datos.

## Cómo correr el proyecto

1. Instalar dependencias: `npm install`
2. Crear el archivo `.env` a partir del ejemplo (Windows): `copy .env.example .env`
3. Completar las variables:

| Variable | Qué es |
|---|---|
| `PORT` | Puerto del servidor, por ejemplo `8080` |
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas |
| `NODE_ENV` | `development` o `production` |

4. Levantar el servidor: `npm run dev`

Si falta alguna variable, la aplicación muestra cuál es y no arranca.
