import { HTTP_STATUS } from '../constants/index.js';

// Error propio que además guarda el código HTTP a responder
export class AppError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    super(message);
    this.statusCode = statusCode;
  }
}
