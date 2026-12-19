import { HTTP_STATUS } from '../constants/index.js';
import { ERROR_DICTIONARY } from '../errors/errorDictionary.js';
import { AppError } from '../errors/appError.js';
import { InvalidJsonError, PayloadTooLargeError, InternalError } from '../errors/domainErrors.js';

// Pasa cualquier error a un AppError, así todos se tratan igual
function toAppError(error) {
  if (error instanceof AppError) return error;
  // El body llegó con un JSON mal escrito
  if (error.type === 'entity.parse.failed') return new InvalidJsonError();
  // El body es más grande de lo que Express acepta
  if (error.type === 'entity.too.large') return new PayloadTooLargeError();
  return new InternalError(error);
}

// Único lugar que responde los errores: todos terminan acá con la misma estructura
export function errorHandler(error, req, res, next) {
  const appError = toAppError(error);
  const { status } = ERROR_DICTIONARY[appError.code];

  // En errores del servidor se registra el original, pero al cliente no se le muestra
  if (status === HTTP_STATUS.INTERNAL_SERVER_ERROR) console.error(appError.cause ?? appError);

  res.status(status).json({ status: 'error', code: appError.code, message: appError.message });
}
