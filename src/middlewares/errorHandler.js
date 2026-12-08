import { HTTP_STATUS } from '../constants/index.js';

// Todos los errores terminan acá, así la respuesta siempre tiene el mismo formato
export function errorHandler(error, req, res, next) {
  // El body llegó con un JSON mal escrito
  if (error.type === 'entity.parse.failed') {
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ status: 'error', message: 'El JSON enviado no es válido' });
  }

  const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // En errores inesperados no mostramos detalles internos
  if (statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR) console.error(error);
  const message =
    statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR ? 'Error interno del servidor' : error.message;

  res.status(statusCode).json({ status: 'error', message });
}
