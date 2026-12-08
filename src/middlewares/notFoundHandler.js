import { HTTP_STATUS } from '../constants/index.js';

// Se ejecuta cuando ninguna ruta coincidió con el pedido.
// Responde con el mismo formato { status, message } que el resto de la API.
export function notFoundHandler(req, res) {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    status: 'error',
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
}
