import { ProductService } from '../services/product.service.js';
import { HTTP_STATUS } from '../constants/index.js';

// Recibe el pedido, llama al service y responde
export const ProductController = {
  async getAll(req, res, next) {
    try {
      const products = await ProductService.getProducts();
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: products });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const product = await ProductService.getProductById(req.params.id);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: product });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(HTTP_STATUS.CREATED).json({ status: 'success', payload: product });
    } catch (error) {
      next(error);
    }
  },
};
