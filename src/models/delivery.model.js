import mongoose from 'mongoose';
import { DELIVERY_STATUS } from '../constants/index.js';

const deliverySchema = new mongoose.Schema(
  {
    // Cada pedido tiene como máximo una entrega
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
    // Repartidor (usuario con rol COURIER); queda vacío hasta que se asigna
    courier: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    status: {
      type: String,
      enum: Object.values(DELIVERY_STATUS),
      default: DELIVERY_STATUS.PENDING,
    },
    deliveredAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false }
);

export const DeliveryModel = mongoose.model('Delivery', deliverySchema);
