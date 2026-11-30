import { UserService } from '../services/user.service.js';

// Recibe el pedido, llama al service y responde
export const UserController = {
  async getAll(req, res, next) {
    try {
      const users = await UserService.getUsers();
      res.status(200).json({ status: 'success', payload: users });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const user = await UserService.getUserById(req.params.id);
      res.status(200).json({ status: 'success', payload: user });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);
      res.status(201).json({ status: 'success', payload: user });
    } catch (error) {
      next(error);
    }
  },
};
