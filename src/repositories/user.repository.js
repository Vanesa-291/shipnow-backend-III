import { isValidObjectId } from 'mongoose';
import { UserModel } from '../models/user.model.js';
import { AppError } from '../utils/appError.js';

// Campos que se devuelven en las consultas
const DEFAULT_FIELDS = 'name email role createdAt';

// Código de MongoDB para un valor único repetido
const DUPLICATE_KEY_CODE = 11000;

export const UserRepository = {
  // Los más nuevos primero
  async getAll() {
    return UserModel.find().select(DEFAULT_FIELDS).sort({ createdAt: -1 }).lean();
  },

  async getById(id) {
    // Un id con formato inválido no puede existir en la base
    if (!isValidObjectId(id)) return null;
    return UserModel.findById(id).select(DEFAULT_FIELDS).lean();
  },

  async getByEmail(email) {
    return UserModel.findOne({ email }).select(DEFAULT_FIELDS).lean();
  },

  async create(data) {
    try {
      const user = await UserModel.create(data);
      return user.toObject();
    } catch (error) {
      // Cubre dos registros con el mismo email al mismo tiempo
      if (error.code === DUPLICATE_KEY_CODE) {
        throw new AppError('Ya existe un usuario con ese email', 409);
      }
      throw error;
    }
  },
};
