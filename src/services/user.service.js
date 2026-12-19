import { UserRepository } from '../repositories/user.repository.js';
import { USER_ROLES } from '../constants/index.js';
import {
  UserNameRequiredError,
  InvalidEmailError,
  InvalidRoleError,
  UserNotFoundError,
  EmailAlreadyExistsError,
} from '../errors/domainErrors.js';
import { DuplicateEmailError } from '../errors/duplicateEmailError.js';

// Formato básico: algo@algo.algo
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUser({ name, email, role }) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new UserNameRequiredError();
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    throw new InvalidEmailError();
  }
  if (role !== undefined && !Object.values(USER_ROLES).includes(role)) {
    throw new InvalidRoleError();
  }
}

export const UserService = {
  async getUsers() {
    return UserRepository.getAll();
  },

  async getUserById(id) {
    const user = await UserRepository.getById(id);
    if (!user) throw new UserNotFoundError();
    return user;
  },

  async createUser(data = {}) {
    validateUser(data);
    const { name, email, role = USER_ROLES.USER } = data;
    const normalizedEmail = email.trim().toLowerCase();

    // No puede haber dos usuarios con el mismo email
    const existingUser = await UserRepository.getByEmail(normalizedEmail);
    if (existingUser) throw new EmailAlreadyExistsError();

    try {
      // El await es necesario: sin él, el catch no llega a atrapar el error del Repository
      return await UserRepository.create({ name: name.trim(), email: normalizedEmail, role });
    } catch (error) {
      // Dos altas simultáneas pueden pasar el chequeo de arriba: el Repository avisa
      // y acá se traduce a un error del dominio
      if (error instanceof DuplicateEmailError) {
        throw new EmailAlreadyExistsError();
      }
      throw error;
    }
  },
};
