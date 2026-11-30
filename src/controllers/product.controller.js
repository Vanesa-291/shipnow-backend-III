import { ProductService } from '../services/product.service.js';

// Recibe el pedido, llama al service y responde
export const ProductController = {
  async getAll(req, res, next) {
    try {
      const products = await ProductService.getProducts();
      res.status(200).json({ status: 'success', payload: products });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const product = await ProductService.getProductById(req.params.id);
      res.status(200).json({ status: 'success', payload: product });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json({ status: 'success', payload: product });
    } catch (error) {
      next(error);
    }
  },
};
