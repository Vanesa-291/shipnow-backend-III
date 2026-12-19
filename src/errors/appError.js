import { ERROR_CODES, ERROR_DICTIONARY } from './errorDictionary.js';

// Base de los errores del dominio: guarda el código y arma el mensaje con el diccionario.
// El código HTTP no va acá: lo busca el middleware en el diccionario.
export class AppError extends Error {
  constructor(code, params = {}, options = {}) {
    const definition = ERROR_DICTIONARY[code] ?? ERROR_DICTIONARY[ERROR_CODES.INTERNAL_ERROR];
    const message =
      typeof definition.message === 'function' ? definition.message(params) : definition.message;

    // options.cause guarda el error original (por ejemplo, el de MongoDB) para poder registrarlo
    super(message, options);
    this.name = this.constructor.name;
    this.code = code;
  }
}
