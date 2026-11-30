import mongoose from 'mongoose';
import config from './index.js';

// Abre la conexión a MongoDB antes de levantar el servidor
export async function connectDB() {
  await mongoose.connect(config.mongodbUri);
  console.log('Conexión a MongoDB establecida correctamente.');
}
