# 📦 ShipNow — API de Productos y Usuarios

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-8.x-880000?style=flat-square&logo=mongoose&logoColor=white)
![ESM](https://img.shields.io/badge/Módulos-ESM-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

API REST construida con Node.js, Express y MongoDB, organizada en una arquitectura de tres capas (**Controller → Service → Repository**) y con la configuración de entorno validada al arrancar.

> **Pre-entrega Módulo 1** · Programación Backend III: Testing y Escalabilidad · Comisión 102160

---

## 📑 Contenido

- [Descripción](#-descripción)
- [Tecnologías utilizadas](#️-tecnologías-utilizadas)
- [Instalación](#-instalación)
- [Variables de entorno](#-variables-de-entorno)
- [Cómo ejecutar](#️-cómo-ejecutar)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Arquitectura en capas](#-arquitectura-en-capas)
- [Rutas disponibles](#-rutas-disponibles)
- [Productos](#-productos)
- [Usuarios](#-usuarios)
- [Casos para probar](#-casos-para-probar)

---

## 📋 Descripción

ShipNow es un proyecto desarrollado desde cero durante el curso. Esta primera versión construye su estructura inicial y permite:

- **Crear, listar y consultar productos**, con el estado asignado según el stock.
- **Crear, listar y consultar usuarios**, con roles `ADMIN` y `USER` y sin emails repetidos.
- **Validar la configuración** al iniciar: si falta una variable crítica o tiene un valor inválido, la aplicación no arranca y explica el motivo en una sola línea.
- **Responder los errores** de sus rutas, y también las rutas que no existen, con un formato único y el código HTTP que corresponde.
- **Evitar valores sueltos** con constantes congeladas para roles, estados de producto, entornos y códigos HTTP.

Todavía no incluye autenticación.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js (ESM) | Entorno de ejecución |
| Express | Servidor HTTP y rutas |
| MongoDB Atlas | Base de datos |
| Mongoose | Modelado de datos |
| dotenv | Variables de entorno |

---

## 🚀 Instalación

**Requisitos:** Node.js 20 o superior y una base de datos en MongoDB Atlas.

```bash
git clone https://github.com/Vanesa-291/shipnow-backend-III.git
cd shipnow-backend-III
npm install
```

---

## 🔐 Variables de entorno

Copiá el archivo de ejemplo:

```bash
copy .env.example .env     # Windows
cp .env.example .env       # Mac o Linux
```

Y completá `.env` con tus propios valores:

```env
PORT=8080
NODE_ENV=development
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/shipnow
```

Los signos `<` y `>` indican qué reemplazar: no se escriben.

| Variable | Descripción |
|---|---|
| `PORT` | Puerto en el que corre el servidor: un número entero entre 1 y 65535 |
| `NODE_ENV` | Entorno de ejecución: `development`, `production` o `test` |
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas |

Las tres son obligatorias y se validan al arrancar. Si falta alguna, la aplicación no inicia y muestra un error como este:

```
No se pudo iniciar la aplicación: Faltan variables de entorno: MONGODB_URI. Revisá tu archivo .env (podés guiarte con .env.example).
```

Lo mismo pasa si `PORT` o `NODE_ENV` tienen un valor que no sirve (por ejemplo `PORT=ocho mil` o `NODE_ENV=pepito`):

```
No se pudo iniciar la aplicación: Variables de entorno con valores inválidos: PORT debe ser un número entero entre 1 y 65535 (recibido: "ocho mil"). Revisá tu archivo .env.
```

El archivo `.env` está excluido en `.gitignore` y nunca se sube al repositorio.

---

## ▶️ Cómo ejecutar

```bash
npm start       # modo normal
npm run dev     # se reinicia al guardar cambios en el código
```

Si todo está bien, la consola muestra:

```
Conexión a MongoDB establecida correctamente.
ShipNow escuchando en http://localhost:8080 (development)
```

---

## 📁 Estructura del proyecto

```
shipnow-backend-III/
├── src/
│   ├── config/
│   │   ├── env.config.js          # valida las variables de entorno
│   │   ├── index.js               # punto de entrada de la configuración
│   │   └── db.js                  # conexión a MongoDB
│   ├── constants/
│   │   └── index.js               # roles, estados de producto, entornos y códigos HTTP
│   ├── routes/
│   │   ├── product.routes.js
│   │   └── user.routes.js
│   ├── controllers/
│   │   ├── product.controller.js
│   │   └── user.controller.js
│   ├── services/
│   │   ├── product.service.js     # reglas de negocio de productos
│   │   └── user.service.js        # reglas de negocio de usuarios
│   ├── repositories/
│   │   ├── product.repository.js  # acceso a los datos de productos
│   │   └── user.repository.js     # acceso a los datos de usuarios
│   ├── models/
│   │   ├── product.model.js
│   │   └── user.model.js
│   ├── middlewares/
│   │   ├── notFoundHandler.js     # respuesta para rutas que no existen
│   │   └── errorHandler.js        # respuestas de error
│   ├── utils/
│   │   ├── appError.js            # error con código HTTP (lo usa el Service)
│   │   ├── duplicateEmailError.js # email repetido (lo lanza el Repository, sin HTTP)
│   │   └── constants.js           # reexporta las constantes
│   ├── app.js                     # configuración de Express
│   └── server.js                  # conecta la base y levanta el servidor
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

---

## 🧱 Arquitectura en capas

```
Route → Controller → Service → Repository → Model (Mongoose)
```

| Capa | Responsabilidad |
|---|---|
| **Route** | Conecta cada path con un método del Controller |
| **Controller** | Única puerta de entrada HTTP: recibe el pedido y responde. No conoce la base de datos |
| **Service** | Lógica de negocio: validaciones, reglas y códigos HTTP de error |
| **Repository** | Acceso a los datos: consultas, campos devueltos y orden. No conoce HTTP |
| **Model** | Esquema de cada entidad |

### ¿Por qué separé Service y Repository?

El **Repository** es la capa que consulta y guarda en la base de datos. Define qué campos se devuelven, en qué orden y cómo se busca. También resuelve detalles propios de MongoDB, como un id con formato inválido o un email duplicado. Pero solo avisa lo que pasó: cuando MongoDB rechaza un email repetido, lanza un `DuplicateEmailError` y nada más, porque un código HTTP no es asunto de la capa de datos.

El **Service** toma las decisiones del negocio: valida los datos, define el estado de un producto según su stock, muestra en el listado solo los productos disponibles y evita usuarios repetidos. Además traduce los avisos del Repository: el `DuplicateEmailError` se convierte en un `409` recién acá.

Así, si cambia una regla, modifico el Service, y si cambia la forma de guardar o consultar, modifico el Repository. Y si algún día el Repository se usa fuera de una API, el `409` no viaja con él. El Controller solo recibe el pedido, llama al Service y responde con el código que corresponde.

---

## 🧭 Rutas disponibles

Base: `http://localhost:8080`

| Método | Ruta | Descripción | Éxito | Errores |
|---|---|---|---|---|
| GET | `/api/products` | Lista los productos con stock | 200 | 500 |
| GET | `/api/products/:id` | Busca un producto | 200 | 404, 500 |
| POST | `/api/products` | Crea un producto | 201 | 400, 500 |
| GET | `/api/users` | Lista los usuarios | 200 | 500 |
| GET | `/api/users/:id` | Busca un usuario | 200 | 404, 500 |
| POST | `/api/users` | Crea un usuario | 201 | 400, 409, 500 |

Cualquier otra ruta responde `404` con el mismo formato de error:

```json
{
  "status": "error",
  "message": "Ruta no encontrada: GET /api/nada"
}
```

---

## 🛒 Productos

| Campo | Tipo | Regla |
|---|---|---|
| `name` | texto | Obligatorio |
| `price` | número | Obligatorio, mayor o igual a 0 |
| `stock` | número entero | Obligatorio, mayor o igual a 0 |
| `status` | texto | Automático: `AVAILABLE` con stock, `OUT_OF_STOCK` sin stock |

**Petición** — `POST /api/products`

```json
{
  "name": "Caja mediana",
  "price": 1500,
  "stock": 10
}
```

**Respuesta 201**

```json
{
  "status": "success",
  "payload": {
    "_id": "6b0dfb50c27ab07cfb4befac",
    "name": "Caja mediana",
    "price": 1500,
    "stock": 10,
    "status": "AVAILABLE",
    "createdAt": "2026-11-30T22:40:16.166Z",
    "updatedAt": "2026-11-30T22:40:16.166Z"
  }
}
```

---

## 👤 Usuarios

| Campo | Tipo | Regla |
|---|---|---|
| `name` | texto | Obligatorio |
| `email` | texto | Obligatorio, con formato válido y sin repetir |
| `role` | texto | Opcional: `ADMIN` o `USER` (por defecto `USER`) |

**Petición** — `POST /api/users`

```json
{
  "name": "Ana Perez",
  "email": "ana@mail.com",
  "role": "ADMIN"
}
```

**Respuesta de error 409** (email repetido)

```json
{
  "status": "error",
  "message": "Ya existe un usuario con ese email"
}
```

---

## 🧪 Casos para probar

Con Thunder Client o cualquier cliente HTTP:

| # | Caso | Resultado esperado |
|---|---|---|
| 1 | Crear un producto con stock | `201` y `AVAILABLE` |
| 2 | Crear un producto con stock `0` | `201` y `OUT_OF_STOCK` |
| 3 | Listar productos | `200`, sin los productos agotados |
| 4 | Buscar un producto por id | `200` |
| 5 | Crear un producto sin nombre | `400` |
| 6 | Crear un usuario | `201` |
| 7 | Repetir el mismo email | `409` |
| 8 | Listar usuarios | `200` |
| 9 | Iniciar sin `MONGODB_URI` | La app no arranca y explica el motivo en una línea |
| 10 | Iniciar con `PORT=ocho mil` | La app no arranca y explica que el puerto debe ser un número |
| 11 | Iniciar con `NODE_ENV=pepito` | La app no arranca y lista los valores permitidos |
| 12 | Pedir una ruta que no existe, por ejemplo `GET /api/nada` | `404` con `{ "status": "error", "message": ... }` |

---

Desarrollado por **Vanesa Feris** · [GitHub](https://github.com/Vanesa-291)
