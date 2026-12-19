import express from 'express';
import productRoutes from './routes/product.routes.js';
import userRoutes from './routes/user.routes.js';
import mockRoutes from './routes/mock.routes.js';
import config from './config/index.js';
import { NODE_ENVS } from './constants/index.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Permite recibir JSON en el body
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Los mocks guardan datos falsos en la base, así que no se montan en producción
if (config.nodeEnv !== NODE_ENVS.PRODUCTION) {
  app.use('/api/mocks', mockRoutes);
}

// Si ninguna ruta respondió, es una ruta que no existe (va después de todas las rutas)
app.use(notFoundHandler);

// Va último para capturar los errores de las rutas
app.use(errorHandler);

export default app;
