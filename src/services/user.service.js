import { UserRepository } from '../repositories/user.repository.js';
import { USER_ROLES } from '../constants/index.js';
import { AppError } from '../utils/appError.js';

// Formato básico: algo@algo.algo
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUser({ name, email, role }) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('El nombre es obligatorio', 400);
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError('El email no es válido', 400);
  }
  if (role !== undefined && !Object.values(USER_ROLES).includes(role)) {
    throw new AppError(`El rol debe ser uno de: ${Object.values(USER_ROLES).join(', ')}`, 400);
  }
}

export const UserService = {
  async getUsers() {
    return UserRepository.getAll();
  },

  async getUserById(id) {
    const user = await UserRepository.getById(id);
    if (!user) throw new AppError('Usuario no encontrado', 404);
    return user;
  },

  async createUser(data = {}) {
    validateUser(data);
    const { name, email, role = USER_ROLES.USER } = data;
    const normalizedEmail = email.trim().toLowerCase();

    // No puede haber dos usuarios con el mismo email
    const existingUser = await UserRepository.getByEmail(normalizedEmail);
    if (existingUser) throw new AppError('Ya existe un usuario con ese email', 409);

    return UserRepository.create({ name: name.trim(), email: normalizedEmail, role });
  },
};
