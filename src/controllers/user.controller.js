import { UserService } from '../services/user.service.js';
import { HTTP_STATUS } from '../constants/index.js';

// Recibe el pedido, llama al service y responde
export const UserController = {
  async getAll(req, res, next) {
    try {
      const users = await UserService.getUsers();
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: users });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const user = await UserService.getUserById(req.params.id);
      res.status(HTTP_STATUS.OK).json({ status: 'success', payload: user });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);
      res.status(HTTP_STATUS.CREATED).json({ status: 'success', payload: user });
    } catch (error) {
      next(error);
    }
  },
};
