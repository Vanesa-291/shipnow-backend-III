import { RouteNotFoundError } from '../errors/domainErrors.js';

// Se ejecuta cuando ninguna ruta coincidió con el pedido.
// No responde: pasa el error al errorHandler, que es el único que arma las respuestas de error.
export function notFoundHandler(req, res, next) {
  next(new RouteNotFoundError(req.method, req.originalUrl));
}
