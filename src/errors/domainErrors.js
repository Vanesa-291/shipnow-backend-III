import { AppError } from './appError.js';
import { ERROR_CODES } from './errorDictionary.js';

// Un error por cada caso del dominio. Cada uno solo dice qué pasó (su código);
// el mensaje y el código HTTP salen del diccionario.

// ---- Generales ----
export class InvalidJsonError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_JSON);
  }
}

export class PayloadTooLargeError extends AppError {
  constructor() {
    super(ERROR_CODES.PAYLOAD_TOO_LARGE);
  }
}

export class RouteNotFoundError extends AppError {
  constructor(method, url) {
    super(ERROR_CODES.ROUTE_NOT_FOUND, { method, url });
  }
}

// Error inesperado: guarda el original para registrarlo, pero no se lo muestra al cliente
export class InternalError extends AppError {
  constructor(cause) {
    super(ERROR_CODES.INTERNAL_ERROR, {}, { cause });
  }
}

// ---- Productos ----
export class ProductNameRequiredError extends AppError {
  constructor() {
    super(ERROR_CODES.PRODUCT_NAME_REQUIRED);
  }
}

export class InvalidPriceError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_PRICE);
  }
}

export class InvalidStockError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_STOCK);
  }
}

export class ProductNotFoundError extends AppError {
  constructor() {
    super(ERROR_CODES.PRODUCT_NOT_FOUND);
  }
}

// ---- Usuarios ----
export class UserNameRequiredError extends AppError {
  constructor() {
    super(ERROR_CODES.USER_NAME_REQUIRED);
  }
}

export class InvalidEmailError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_EMAIL);
  }
}

export class InvalidRoleError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_ROLE);
  }
}

export class UserNotFoundError extends AppError {
  constructor() {
    super(ERROR_CODES.USER_NOT_FOUND);
  }
}

export class EmailAlreadyExistsError extends AppError {
  constructor() {
    super(ERROR_CODES.EMAIL_ALREADY_EXISTS);
  }
}

// ---- Pedidos ----
// Listos para las rutas de pedidos; todavía no hay ninguna que los use
export class OrderNotFoundError extends AppError {
  constructor() {
    super(ERROR_CODES.ORDER_NOT_FOUND);
  }
}

export class InvalidOrderStatusError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_ORDER_STATUS);
  }
}

// ---- Mocks ----
export class InvalidQuantityError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_QTY);
  }
}

export class NegativeQuantityError extends AppError {
  constructor() {
    super(ERROR_CODES.NEGATIVE_QTY);
  }
}

export class QuantityOutOfRangeError extends AppError {
  constructor() {
    super(ERROR_CODES.QTY_OUT_OF_RANGE);
  }
}

export class InvalidMockEntityError extends AppError {
  constructor() {
    super(ERROR_CODES.INVALID_MOCK_ENTITY);
  }
}

export class MockDataMissingError extends AppError {
  constructor(missing, entity) {
    super(ERROR_CODES.MOCK_DATA_MISSING, { missing, entity });
  }
}

export class MockEmailCollisionError extends AppError {
  constructor() {
    super(ERROR_CODES.MOCK_EMAIL_COLLISION);
  }
}

// Falló algo al guardar los datos de prueba (por ejemplo, MongoDB no respondió)
export class MockSeedFailedError extends AppError {
  constructor(cause) {
    super(ERROR_CODES.MOCK_SEED_FAILED, {}, { cause });
  }
}
