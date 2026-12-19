import crypto from 'node:crypto';
import { fakerES as faker } from '@faker-js/faker';
import { USER_ROLES, ORDER_STATUS, ORDER_PRIORITY, DELIVERY_STATUS } from '../constants/index.js';

// Fabrica los datos falsos. No toca la base de datos: solo arma objetos.

// Los roles se reparten de a uno, así siempre hay clientes y repartidores
const ROLE_CYCLE = [USER_ROLES.USER, USER_ROLES.COURIER, USER_ROLES.ADMIN];

// Estados que puede tener la entrega según el estado de su pedido.
// Un pedido cancelado no tiene entrega, por eso no aparece.
const DELIVERY_STATUS_BY_ORDER_STATUS = Object.freeze({
  [ORDER_STATUS.PENDING]: [DELIVERY_STATUS.PENDING, DELIVERY_STATUS.ASSIGNED],
  [ORDER_STATUS.IN_TRANSIT]: [DELIVERY_STATUS.IN_TRANSIT],
  [ORDER_STATUS.DELIVERED]: [DELIVERY_STATUS.DELIVERED],
});

// Estados de pedido que pueden tener una entrega
export const DELIVERABLE_ORDER_STATUSES = Object.keys(DELIVERY_STATUS_BY_ORDER_STATUS);

// Estados con los que se guardan los pedidos de prueba. Un pedido en tránsito o entregado
// necesita su entrega, así que quedan afuera: acá van solo los que pueden existir sin ella.
export const SEEDED_ORDER_STATUSES = Object.freeze([ORDER_STATUS.PENDING, ORDER_STATUS.CANCELLED]);

// Id con formato de ObjectId de MongoDB (24 caracteres hexadecimales)
export function newId() {
  return crypto.randomBytes(12).toString('hex');
}

// Lista de ids inventados, para los datos que no se guardan en la base
export function newIds(qty) {
  return Array.from({ length: qty }, newId);
}

// Toma la primera palabra, la pasa a minúsculas y le saca tildes y símbolos (para el email)
function toSlug(text) {
  return text
    .split(' ')[0]
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

// Si no se indica un rol, se reparten todos los roles válidos
export function buildUsers(qty, role) {
  const usedEmails = new Set();

  return Array.from({ length: qty }, (_, index) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    // Las letras del final evitan que dos emails salgan iguales
    let email;
    do {
      const suffix = faker.string.alphanumeric({ length: 5, casing: 'lower' });
      email = `${toSlug(firstName)}.${toSlug(lastName)}.${suffix}@test.com`;
    } while (usedEmails.has(email));
    usedEmails.add(email);

    return {
      _id: newId(),
      name: `${firstName} ${lastName}`,
      email,
      role: role ?? ROLE_CYCLE[index % ROLE_CYCLE.length],
    };
  });
}

// Cada pedido pertenece a uno de los usuarios de `userIds`
export function buildOrders(qty, userIds, statuses = Object.values(ORDER_STATUS)) {
  return Array.from({ length: qty }, () => ({
    _id: newId(),
    user: faker.helpers.arrayElement(userIds),
    description: faker.commerce.productName(),
    address: `${faker.location.streetAddress()}, ${faker.location.city()}`,
    status: faker.helpers.arrayElement(statuses),
    priority: faker.helpers.arrayElement(Object.values(ORDER_PRIORITY)),
  }));
}

// Una entrega por pedido; los pedidos cancelados se saltean.
// Si la entrega ya no está pendiente, lleva un repartidor de `courierIds`.
export function buildDeliveries(orders, courierIds) {
  return orders
    .filter((order) => DELIVERY_STATUS_BY_ORDER_STATUS[order.status])
    .map((order) => {
      const status = faker.helpers.arrayElement(DELIVERY_STATUS_BY_ORDER_STATUS[order.status]);

      return {
        _id: newId(),
        order: order._id,
        courier: status === DELIVERY_STATUS.PENDING ? null : faker.helpers.arrayElement(courierIds),
        status,
        deliveredAt: status === DELIVERY_STATUS.DELIVERED ? faker.date.recent({ days: 30 }) : null,
      };
    });
}
