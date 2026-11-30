import express from 'express';
import productRoutes from './routes/product.routes.js';
import userRoutes from './routes/user.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Permite recibir JSON en el body
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Va último para capturar los errores de las rutas
app.use(errorHandler);

export default app;
