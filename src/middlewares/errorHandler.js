// Todos los errores terminan acá, así la respuesta siempre tiene el mismo formato
export function errorHandler(error, req, res, next) {
  // El body llegó con un JSON mal escrito
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 'error', message: 'El JSON enviado no es válido' });
  }

  const statusCode = error.statusCode || 500;

  // En errores inesperados no mostramos detalles internos
  if (statusCode === 500) console.error(error);
  const message = statusCode === 500 ? 'Error interno del servidor' : error.message;

  res.status(statusCode).json({ status: 'error', message });
}
