import { DeliveryModel } from '../models/delivery.model.js';

export const DeliveryRepository = {
  async createMany(deliveries) {
    const created = await DeliveryModel.insertMany(deliveries);
    return { count: created.length, collection: DeliveryModel.collection.name };
  },

  // Ids de los pedidos que ya tienen una entrega
  async getOrderIds() {
    return DeliveryModel.distinct('order');
  },
};
