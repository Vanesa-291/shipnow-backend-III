# ShipNow

API REST de productos y usuarios hecha con Node.js, Express y MongoDB (Mongoose), organizada en capas.

Pre-entrega Módulo 1 - Comisión 102160, Programación Backend III: Testing y Escalabilidad.

Repositorio: https://github.com/Vanesa-291/shipnow-backend3

## Cómo correr el proyecto

Se necesita Node.js 20 o superior y una base en MongoDB Atlas.

1. Clonar el repositorio e instalar dependencias:

```bash
git clone https://github.com/Vanesa-291/shipnow-backend3.git
cd shipnow-backend3
npm install
```

2. Crear el archivo `.env` a partir del ejemplo:

```bash
copy .env.example .env
```

En Mac o Linux: `cp .env.example .env`

3. Completar las variables:

| Variable | Qué es |
|---|---|
| `PORT` | Puerto del servidor, por ejemplo `8080` |
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas |
| `NODE_ENV` | `development` o `production` |

4. Levantar el servidor:

```bash
npm run dev
```

También se puede usar `npm start`. Si falta alguna variable, la aplicación muestra cuál es y no arranca.

## Estructura

```
src/
├── config/         Variables de entorno validadas y conexión a la base
├── constants/      Roles de usuario y estados de producto
├── controllers/    Reciben el pedido HTTP y responden
├── services/       Reglas de negocio
├── repositories/   Acceso a los datos
├── models/         Esquemas de Mongoose
├── routes/         Conectan cada ruta con su controller
├── middlewares/    Manejo de errores
├── utils/          Utilidades
├── app.js
└── server.js
```

El recorrido de un pedido es: **Route → Controller → Service → Repository → Model**.

## Endpoints

Base: `http://localhost:8080`

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/products` | Lista los productos con stock |
| GET | `/api/products/:id` | Busca un producto |
| POST | `/api/products` | Crea un producto |
| GET | `/api/users` | Lista los usuarios |
| GET | `/api/users/:id` | Busca un usuario |
| POST | `/api/users` | Crea un usuario |

### Crear un producto

```json
{
  "name": "Caja mediana",
  "price": 1500,
  "stock": 10
}
```

El estado se asigna solo: `AVAILABLE` si hay stock y `OUT_OF_STOCK` si es 0.

### Crear un usuario

```json
{
  "name": "Ana Pérez",
  "email": "ana@mail.com",
  "role": "ADMIN"
}
```

`role` es opcional (`ADMIN` o `USER`). Si no se envía, queda `USER`. En esta etapa no hay autenticación.

### Códigos de respuesta

| Código | Cuándo |
|---|---|
| 200 | Consulta correcta |
| 201 | Registro creado |
| 400 | Datos inválidos |
| 404 | No encontrado |
| 409 | Email repetido |
| 500 | Error interno |

## Por qué separé Service y Repository

El **Repository** es la capa que habla con la base de datos. Define qué campos se devuelven, en qué orden y cómo se busca. También resuelve detalles propios de MongoDB, como un id con formato inválido o un email duplicado.

El **Service** toma las decisiones del negocio: valida los datos, define el estado de un producto según su stock, muestra en el listado solo los productos disponibles y evita usuarios repetidos.

Así, si cambia una regla, toco el Service, y si cambia la forma de guardar o consultar, toco el Repository. El Controller no sabe nada de la base de datos: solo recibe el pedido, llama al Service y responde con el código que corresponde.
