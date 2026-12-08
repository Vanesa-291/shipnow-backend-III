import { MockService } from '../services/mock.service.js';
import { HTTP_STATUS } from '../constants/index.js';

// Recibe el pedido, llama al service y responde
export const MockController = {
  getUsers(req, res, next) {
    try {
      const users = MockService.generateUsers(req.query.qty);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: users });
    } catch (error) {
      next(error);
    }
  },

  getCouriers(req, res, next) {
    try {
      const couriers = MockService.generateCouriers(req.query.qty);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: couriers });
    } catch (error) {
      next(error);
    }
  },

  getOrders(req, res, next) {
    try {
      const orders = MockService.generateOrders(req.query.qty);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: orders });
    } catch (error) {
      next(error);
    }
  },

  getDeliveries(req, res, next) {
    try {
      const deliveries = MockService.generateDeliveries(req.query.qty);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: deliveries });
    } catch (error) {
      next(error);
    }
  },

  async seed(req, res, next) {
    try {
      const result = await MockService.seed(req.query);
      res.status(HTTP_STATUS.CREATED).json({ status: 'success', payload: result });
    } catch (error) {
      next(error);
    }
  },
};
