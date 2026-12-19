import { UserRepository } from '../repositories/user.repository.js';
import { OrderRepository } from '../repositories/order.repository.js';
import { DeliveryRepository } from '../repositories/delivery.repository.js';
import { MOCK_ENTITIES, MOCK_LIMITS, USER_ROLES } from '../constants/index.js';
import { AppError } from '../errors/appError.js';
import {
  InvalidQuantityError,
  NegativeQuantityError,
  QuantityOutOfRangeError,
  InvalidMockEntityError,
  MockDataMissingError,
  MockEmailCollisionError,
  MockSeedFailedError,
} from '../errors/domainErrors.js';
import { DuplicateEmailError } from '../errors/duplicateEmailError.js';
import {
  DELIVERABLE_ORDER_STATUSES,
  SEEDED_ORDER_STATUSES,
  buildUsers,
  buildOrders,
  buildDeliveries,
  newIds,
} from './mock.factory.js';

// Valida la cantidad pedida; si no viene, usa la cantidad por defecto
function parseQty(value) {
  if (value === undefined) return MOCK_LIMITS.DEFAULT_QTY;

  // Si qty viene repetido en la URL, llega como lista y no sirve
  if (typeof value !== 'string') throw new InvalidQuantityError();

  const qty = Number(value);
  if (value.trim() !== '' && qty < 0) throw new NegativeQuantityError();
  if (!/^\d+$/.test(value)) throw new InvalidQuantityError();
  if (qty < 1 || qty > MOCK_LIMITS.MAX_QTY) throw new QuantityOutOfRangeError();
  return qty;
}

// Cuántos ids inventar para los datos que no se guardan: se repiten entre registros
function poolSize(qty) {
  return Math.ceil(qty / 2);
}

async function insertUsers(users) {
  try {
    return await UserRepository.createMany(users);
  } catch (error) {
    // Es muy raro, pero un email generado podría coincidir con uno ya guardado
    if (error instanceof DuplicateEmailError) throw new MockEmailCollisionError();
    throw error;
  }
}

async function seedUsers(qty) {
  return insertUsers(buildUsers(qty));
}

async function seedCouriers(qty) {
  return insertUsers(buildUsers(qty, USER_ROLES.COURIER));
}

// Los pedidos necesitan usuarios que ya estén guardados.
// Se guardan PENDING o CANCELLED: los demás estados exigen una entrega.
async function seedOrders(qty) {
  const userIds = await UserRepository.getRandomIdsByRole(USER_ROLES.USER, qty);
  if (userIds.length === 0) {
    throw new MockDataMissingError(`usuarios con rol ${USER_ROLES.USER}`, MOCK_ENTITIES.USERS);
  }
  return OrderRepository.createMany(buildOrders(qty, userIds, SEEDED_ORDER_STATUSES));
}

// Las entregas necesitan pedidos sin entrega y repartidores que ya estén guardados
async function seedDeliveries(qty) {
  const courierIds = await UserRepository.getRandomIdsByRole(USER_ROLES.COURIER, qty);
  if (courierIds.length === 0) {
    const missing = `usuarios con rol ${USER_ROLES.COURIER}`;
    throw new MockDataMissingError(missing, MOCK_ENTITIES.COURIERS);
  }

  const orderIdsWithDelivery = await DeliveryRepository.getOrderIds();
  const orders = await OrderRepository.getByStatuses(
    DELIVERABLE_ORDER_STATUSES,
    orderIdsWithDelivery,
    qty
  );
  if (orders.length === 0) {
    throw new MockDataMissingError('pedidos sin entrega', MOCK_ENTITIES.ORDERS);
  }
  return DeliveryRepository.createMany(buildDeliveries(orders, courierIds));
}

const SEEDERS = {
  [MOCK_ENTITIES.USERS]: seedUsers,
  [MOCK_ENTITIES.COURIERS]: seedCouriers,
  [MOCK_ENTITIES.ORDERS]: seedOrders,
  [MOCK_ENTITIES.DELIVERIES]: seedDeliveries,
};

export const MockService = {
  // Los métodos generate* devuelven datos inventados y no guardan nada
  generateUsers(qty) {
    return buildUsers(parseQty(qty));
  },

  generateCouriers(qty) {
    return buildUsers(parseQty(qty), USER_ROLES.COURIER);
  },

  generateOrders(qty) {
    const amount = parseQty(qty);
    return buildOrders(amount, newIds(poolSize(amount)));
  },

  generateDeliveries(qty) {
    const amount = parseQty(qty);
    const orders = buildOrders(amount, newIds(poolSize(amount)), DELIVERABLE_ORDER_STATUSES);
    return buildDeliveries(orders, newIds(poolSize(amount)));
  },

  // Guarda datos de prueba en la base y cuenta lo que se insertó
  async seed({ entity = MOCK_ENTITIES.USERS, qty } = {}) {
    const amount = parseQty(qty);

    if (typeof entity !== 'string' || !SEEDERS[entity]) throw new InvalidMockEntityError();

    try {
      const { count, collection } = await SEEDERS[entity](amount);
      return { insertados: count, coleccion: collection };
    } catch (error) {
      // Los errores del dominio pasan tal cual; cualquier otra falla (por ejemplo, MongoDB)
      // se avisa como un error controlado y el original queda como causa para registrarlo
      if (error instanceof AppError) throw error;
      throw new MockSeedFailedError(error);
    }
  },
};
