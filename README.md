# 📦 ShipNow — API de envíos

![Node.js](https://img.shields.io/badge/Node.js-20.19+-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-8.x-880000?style=flat-square&logo=mongoose&logoColor=white)
![Faker](https://img.shields.io/badge/Faker-10.x-2D2D2D?style=flat-square)

API REST con Node.js, Express y MongoDB, en arquitectura de tres capas (**Controller → Service → Repository**).

> **Pre-entrega Módulo 2: Mocking y carga de datos** · Programación Backend III: Testing y Escalabilidad · Comisión 102160

---

## 📋 Qué hace

- **Productos y usuarios:** crear, listar y consultar. El estado del producto lo decide su stock y el email de un usuario no se puede repetir. Los usuarios tienen rol `ADMIN`, `USER` o `COURIER` (repartidor).
- **Mocks:** genera usuarios, repartidores, pedidos y entregas falsos con `@faker-js/faker`, para ver o para guardar en MongoDB (solo fuera de producción).
- **Configuración validada:** si falta una variable de entorno o tiene un valor inválido, la app no arranca y lo explica en una línea.
- **Errores con un solo formato:** `{ "status": "error", "message": "..." }`, también para rutas inexistentes.

---

## 🚀 Instalación y ejecución

Requisitos: Node.js 20.19 o superior y una base en MongoDB Atlas.

```bash
git clone https://github.com/Vanesa-291/shipnow-backend-III.git
cd shipnow-backend-III
npm install
copy .env.example .env     # Windows (en Mac o Linux: cp)
```

Completá `.env` con tus valores:

| Variable | Valor |
|---|---|
| `PORT` | Número entero entre 1 y 65535, por ejemplo `8080` |
| `NODE_ENV` | `development`, `production` o `test` |
| `MONGODB_URI` | Cadena de conexión de Atlas, con la base `shipnow` |

Después:

```bash
npm start       # modo normal
npm run dev     # se reinicia al guardar cambios
```

Si falta una variable o es inválida, se ve un error así:

```
No se pudo iniciar la aplicación: Faltan variables de entorno: MONGODB_URI. Revisá tu archivo .env (podés guiarte con .env.example).
```

---

## 🎲 Mocks: cómo probarlos

Todo está bajo `/api/mocks`. Con Thunder Client o cualquier cliente HTTP:

> Con `NODE_ENV=production` estas rutas no se montan y responden `404`, para no escribir datos falsos en una base real.

### Ver datos falsos (no guardan nada)

| Ruta | Devuelve |
|---|---|
| `GET /api/mocks/users?qty=2` | Usuarios con roles `USER`, `COURIER` y `ADMIN`, repartidos en ese orden |
| `GET /api/mocks/couriers?qty=2` | Solo repartidores (`COURIER`) |
| `GET /api/mocks/orders?qty=2` | Pedidos con `user`, `description`, `address`, `status` y `priority` |
| `GET /api/mocks/deliveries?qty=2` | Entregas con `order`, `courier`, `status` y `deliveredAt` |

`qty` es opcional: vale 10 si no se indica, y acepta de 1 a 100. Si no, responde `400`.

```json
{
  "status": "success",
  "payload": [
    { "_id": "6b0dfb50c27ab07cfb4befac", "name": "Mariana Ordóñez Uribe", "email": "mariana.ordonez.c8lw0@test.com", "role": "USER" },
    { "_id": "6b0dfb50c27ab07cfb4befad", "name": "Hugo Rosales Alva", "email": "hugo.rosales.iaapz@test.com", "role": "COURIER" }
  ]
}
```

### Guardar datos de prueba en MongoDB

`POST /api/mocks/seed?entity=users&qty=10` inserta los registros y responde `201`:

```json
{ "status": "success", "payload": { "insertados": 10, "coleccion": "users" } }
```

`entity` puede ser `users` (por defecto), `couriers`, `orders` o `deliveries`. Los pedidos y las entregas usan datos que **ya están guardados**, así que se cargan en este orden:

| # | Pedido | Qué guarda |
|---|---|---|
| 1 | `POST /api/mocks/seed?entity=users&qty=10` | Usuarios de los tres roles |
| 2 | `POST /api/mocks/seed?entity=couriers&qty=5` | Repartidores |
| 3 | `POST /api/mocks/seed?entity=orders&qty=20` | Pedidos `PENDING` o `CANCELLED`, cada uno de un usuario `USER` guardado |
| 4 | `POST /api/mocks/seed?entity=deliveries&qty=10` | Entregas de pedidos que todavía no tienen una |

Si falta algo, responde `409` y dice qué cargar primero. Si hay menos pedidos disponibles que `qty`, guarda solo esos y `insertados` muestra cuántos fueron.

### Reglas de los datos

- **Roles, estados y prioridades** salen de las constantes: `USER_ROLES`, `ORDER_STATUS` (`PENDING`, `IN_TRANSIT`, `DELIVERED`, `CANCELLED`), `ORDER_PRIORITY` (`LOW`, `NORMAL`, `HIGH`, `URGENT`) y `DELIVERY_STATUS` (`PENDING`, `ASSIGNED`, `IN_TRANSIT`, `DELIVERED`).
- **Pedido ↔ usuario:** todo pedido pertenece a un usuario.
- **Pedidos guardados:** quedan `PENDING` o `CANCELLED`, porque uno `IN_TRANSIT` o `DELIVERED` necesita su entrega. Esos estados solo salen en los GET, que no guardan nada.
- **Entrega ↔ pedido:** una entrega por pedido, con el estado acorde al del pedido. Los pedidos cancelados no tienen entrega.
- **Entrega ↔ repartidor:** una entrega `PENDING` no tiene repartidor; las demás llevan uno con rol `COURIER`.
- Los emails terminan en `@test.com`, para reconocer los datos de prueba. Para borrarlos, eliminá los documentos desde Atlas.

---

## 📁 Estructura

```
src/
├── config/        env.config.js (valida el entorno), index.js, db.js
├── constants/     index.js (roles, estados, prioridades, entornos, códigos HTTP)
├── routes/        product.routes.js, user.routes.js, mock.routes.js
├── controllers/   product.controller.js, user.controller.js, mock.controller.js
├── services/      product.service.js, user.service.js, mock.service.js, mock.factory.js
├── repositories/  product, user, order y delivery
├── models/        product, user, order y delivery
├── middlewares/   errorHandler.js, notFoundHandler.js
├── utils/         appError.js, duplicateEmailError.js
├── app.js         configuración de Express
└── server.js      conecta la base y levanta el servidor
```

---

## 🧱 Arquitectura en capas

```
Route → Controller → Service → Repository → Model (Mongoose)
```

| Capa | Responsabilidad |
|---|---|
| **Route** | Conecta cada path con un método del Controller |
| **Controller** | Recibe el pedido y responde. No conoce la base de datos |
| **Service** | Reglas de negocio, validaciones y códigos HTTP de error. En mocks, además, inventa los datos (`mock.factory.js`) |
| **Repository** | Único lugar que consulta y guarda en MongoDB. No conoce HTTP |
| **Model** | Esquema de cada entidad |

**¿Por qué separé Service y Repository?** Para que cada cambio toque un solo lugar: si cambia una regla, modifico el Service; si cambia cómo se guarda o se consulta, modifico el Repository. Por eso el Repository avisa un email repetido con un `DuplicateEmailError` y es el Service quien lo traduce a `409`: un código HTTP no es asunto de la capa de datos.

---

## 🧭 Rutas

| Método | Ruta | Éxito | Errores |
|---|---|---|---|
| GET | `/api/products` · `/api/products/:id` | 200 | 404, 500 |
| POST | `/api/products` | 201 | 400, 500 |
| GET | `/api/users` · `/api/users/:id` | 200 | 404, 500 |
| POST | `/api/users` | 201 | 400, 409, 500 |
| GET | `/api/mocks/users` · `couriers` · `orders` · `deliveries` | 200 | 400 |
| POST | `/api/mocks/seed` | 201 | 400, 409, 500 |

Cualquier otra ruta responde `404` con el formato de error de la API.

---

Desarrollado por **Vanesa Feris** · [GitHub](https://github.com/Vanesa-291)
