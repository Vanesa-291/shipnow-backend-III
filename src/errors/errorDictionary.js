import {
  HTTP_STATUS,
  USER_ROLES,
  ORDER_STATUS,
  MOCK_ENTITIES,
  MOCK_LIMITS,
} from '../constants/index.js';

// Códigos de error de la API. Cada caso esperado tiene el suyo.
export const ERROR_CODES = Object.freeze({
  // Generales
  INVALID_JSON: 'INVALID_JSON',
  PAYLOAD_TOO_LARGE: 'PAYLOAD_TOO_LARGE',
  ROUTE_NOT_FOUND: 'ROUTE_NOT_FOUND',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  // Productos
  PRODUCT_NAME_REQUIRED: 'PRODUCT_NAME_REQUIRED',
  INVALID_PRICE: 'INVALID_PRICE',
  INVALID_STOCK: 'INVALID_STOCK',
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  // Usuarios
  USER_NAME_REQUIRED: 'USER_NAME_REQUIRED',
  INVALID_EMAIL: 'INVALID_EMAIL',
  INVALID_ROLE: 'INVALID_ROLE',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  // Pedidos (definidos para las rutas de pedidos, que todavía no están expuestas)
  ORDER_NOT_FOUND: 'ORDER_NOT_FOUND',
  INVALID_ORDER_STATUS: 'INVALID_ORDER_STATUS',
  // Mocks
  INVALID_QTY: 'INVALID_QTY',
  NEGATIVE_QTY: 'NEGATIVE_QTY',
  QTY_OUT_OF_RANGE: 'QTY_OUT_OF_RANGE',
  INVALID_MOCK_ENTITY: 'INVALID_MOCK_ENTITY',
  MOCK_DATA_MISSING: 'MOCK_DATA_MISSING',
  MOCK_EMAIL_COLLISION: 'MOCK_EMAIL_COLLISION',
  MOCK_SEED_FAILED: 'MOCK_SEED_FAILED',
});

// Diccionario: para cada código, el código HTTP y el mensaje que ve el cliente.
// Si el mensaje necesita datos del caso, es una función que los recibe.
export const ERROR_DICTIONARY = Object.freeze({
  [ERROR_CODES.INVALID_JSON]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El JSON enviado no es válido',
  },
  [ERROR_CODES.PAYLOAD_TOO_LARGE]: {
    status: HTTP_STATUS.PAYLOAD_TOO_LARGE,
    message: 'El cuerpo del pedido es demasiado grande',
  },
  [ERROR_CODES.ROUTE_NOT_FOUND]: {
    status: HTTP_STATUS.NOT_FOUND,
    message: ({ method, url }) => `Ruta no encontrada: ${method} ${url}`,
  },
  [ERROR_CODES.INTERNAL_ERROR]: {
    status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message: 'Error interno del servidor',
  },

  [ERROR_CODES.PRODUCT_NAME_REQUIRED]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El nombre es obligatorio',
  },
  [ERROR_CODES.INVALID_PRICE]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El precio debe ser un número mayor o igual a 0',
  },
  [ERROR_CODES.INVALID_STOCK]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El stock debe ser un número entero mayor o igual a 0',
  },
  [ERROR_CODES.PRODUCT_NOT_FOUND]: {
    status: HTTP_STATUS.NOT_FOUND,
    message: 'Producto no encontrado',
  },

  [ERROR_CODES.USER_NAME_REQUIRED]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El nombre es obligatorio',
  },
  [ERROR_CODES.INVALID_EMAIL]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'El email no es válido',
  },
  [ERROR_CODES.INVALID_ROLE]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: () => `El rol debe ser uno de: ${Object.values(USER_ROLES).join(', ')}`,
  },
  [ERROR_CODES.USER_NOT_FOUND]: {
    status: HTTP_STATUS.NOT_FOUND,
    message: 'Usuario no encontrado',
  },
  [ERROR_CODES.EMAIL_ALREADY_EXISTS]: {
    status: HTTP_STATUS.CONFLICT,
    message: 'Ya existe un usuario con ese email',
  },

  [ERROR_CODES.ORDER_NOT_FOUND]: {
    status: HTTP_STATUS.NOT_FOUND,
    message: 'Pedido no encontrado',
  },
  [ERROR_CODES.INVALID_ORDER_STATUS]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: () => `El estado debe ser uno de: ${Object.values(ORDER_STATUS).join(', ')}`,
  },

  [ERROR_CODES.INVALID_QTY]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'qty debe ser un número entero',
  },
  [ERROR_CODES.NEGATIVE_QTY]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: 'qty no puede ser un número negativo',
  },
  [ERROR_CODES.QTY_OUT_OF_RANGE]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: `qty debe estar entre 1 y ${MOCK_LIMITS.MAX_QTY}`,
  },
  [ERROR_CODES.INVALID_MOCK_ENTITY]: {
    status: HTTP_STATUS.BAD_REQUEST,
    message: () => `entity debe ser uno de: ${Object.values(MOCK_ENTITIES).join(', ')}`,
  },
  [ERROR_CODES.MOCK_DATA_MISSING]: {
    status: HTTP_STATUS.CONFLICT,
    message: ({ missing, entity }) =>
      `No hay ${missing}. Primero cargalos con POST /api/mocks/seed?entity=${entity}`,
  },
  [ERROR_CODES.MOCK_EMAIL_COLLISION]: {
    status: HTTP_STATUS.CONFLICT,
    message: 'Un email generado ya existe en la base, probá de nuevo',
  },
  [ERROR_CODES.MOCK_SEED_FAILED]: {
    status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message: 'No se pudieron guardar los datos de prueba en la base de datos',
  },
});
