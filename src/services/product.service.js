import { ProductRepository } from '../repositories/product.repository.js';
import { PRODUCT_STATUS } from '../constants/index.js';
import { AppError } from '../utils/appError.js';

function validateProduct({ name, price, stock }) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('El nombre es obligatorio', 400);
  }
  if (!Number.isFinite(price) || price < 0) {
    throw new AppError('El precio debe ser un número mayor o igual a 0', 400);
  }
  if (!Number.isInteger(stock) || stock < 0) {
    throw new AppError('El stock debe ser un número entero mayor o igual a 0', 400);
  }
}

export const ProductService = {
  // El listado solo muestra productos con stock
  async getProducts() {
    const products = await ProductRepository.getAll();
    return products.filter((product) => product.stock > 0);
  },

  async getProductById(id) {
    const product = await ProductRepository.getById(id);
    if (!product) throw new AppError('Producto no encontrado', 404);
    return product;
  },

  async createProduct(data = {}) {
    validateProduct(data);
    const { name, price, stock } = data;

    // El estado lo decide el stock, no quien envía los datos
    const status = stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK;

    return ProductRepository.create({ name: name.trim(), price, stock, status });
  },
};
