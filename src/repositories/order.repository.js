import { OrderModel } from '../models/order.model.js';

export const OrderRepository = {
  async createMany(orders) {
    const created = await OrderModel.insertMany(orders);
    return { count: created.length, collection: OrderModel.collection.name };
  },

  // Pedidos con alguno de esos estados, sin contar los ids excluidos
  async getByStatuses(statuses, excludedIds, limit) {
    return OrderModel.find({ status: { $in: statuses }, _id: { $nin: excludedIds } })
      .select('_id status')
      .limit(limit)
      .lean();
  },
};
