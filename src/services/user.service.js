import { UserRepository } from '../repositories/user.repository.js';
import { USER_ROLES, HTTP_STATUS } from '../constants/index.js';
import { AppError } from '../utils/appError.js';
import { DuplicateEmailError } from '../utils/duplicateEmailError.js';

// Formato básico: algo@algo.algo
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DUPLICATE_EMAIL_MESSAGE = 'Ya existe un usuario con ese email';

function validateUser({ name, email, role }) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('El nombre es obligatorio', HTTP_STATUS.BAD_REQUEST);
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError('El email no es válido', HTTP_STATUS.BAD_REQUEST);
  }
  if (role !== undefined && !Object.values(USER_ROLES).includes(role)) {
    throw new AppError(
      `El rol debe ser uno de: ${Object.values(USER_ROLES).join(', ')}`,
      HTTP_STATUS.BAD_REQUEST
    );
  }
}

export const UserService = {
  async getUsers() {
    return UserRepository.getAll();
  },

  async getUserById(id) {
    const user = await UserRepository.getById(id);
    if (!user) throw new AppError('Usuario no encontrado', HTTP_STATUS.NOT_FOUND);
    return user;
  },

  async createUser(data = {}) {
    validateUser(data);
    const { name, email, role = USER_ROLES.USER } = data;
    const normalizedEmail = email.trim().toLowerCase();

    // No puede haber dos usuarios con el mismo email
    const existingUser = await UserRepository.getByEmail(normalizedEmail);
    if (existingUser) throw new AppError(DUPLICATE_EMAIL_MESSAGE, HTTP_STATUS.CONFLICT);

    try {
      // El await es necesario: sin él, el catch no llega a atrapar el error del Repository
      return await UserRepository.create({ name: name.trim(), email: normalizedEmail, role });
    } catch (error) {
      // Dos altas simultáneas pueden pasar el chequeo de arriba: el Repository avisa
      // y acá se traduce a 409, que es una decisión de la capa de negocio
      if (error instanceof DuplicateEmailError) {
        throw new AppError(DUPLICATE_EMAIL_MESSAGE, HTTP_STATUS.CONFLICT);
      }
      throw error;
    }
  },
};
