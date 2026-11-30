import { isValidObjectId } from 'mongoose';
import { ProductModel } from '../models/product.model.js';

// Campos que se devuelven en las consultas
const DEFAULT_FIELDS = 'name price stock status createdAt';

export const ProductRepository = {
  // Los más nuevos primero
  async getAll() {
    return ProductModel.find().select(DEFAULT_FIELDS).sort({ createdAt: -1 }).lean();
  },

  async getById(id) {
    // Un id con formato inválido no puede existir en la base
    if (!isValidObjectId(id)) return null;
    return ProductModel.findById(id).select(DEFAULT_FIELDS).lean();
  },

  async create(data) {
    const product = await ProductModel.create(data);
    return product.toObject();
  },
};
