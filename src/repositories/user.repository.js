import { isValidObjectId } from 'mongoose';
import { UserModel } from '../models/user.model.js';
import { DuplicateEmailError } from '../errors/duplicateEmailError.js';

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
      // Cubre dos registros con el mismo email al mismo tiempo.
      // El Repository solo avisa lo que pasó; el Service decide qué código HTTP corresponde.
      if (error.code === DUPLICATE_KEY_CODE) {
        throw new DuplicateEmailError();
      }
      throw error;
    }
  },

  // Inserta varios usuarios juntos (lo usa la carga de datos de prueba)
  async createMany(users) {
    try {
      const created = await UserModel.insertMany(users);
      return { count: created.length, collection: UserModel.collection.name };
    } catch (error) {
      if (error.code === DUPLICATE_KEY_CODE) {
        throw new DuplicateEmailError();
      }
      throw error;
    }
  },

  // Ids de hasta `size` usuarios al azar que tengan ese rol
  async getRandomIdsByRole(role, size) {
    const users = await UserModel.aggregate([
      { $match: { role } },
      { $sample: { size } },
      { $project: { _id: 1 } },
    ]);
    return users.map((user) => user._id);
  },
};
