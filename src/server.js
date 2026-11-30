import app from './app.js';
import config from './config/index.js';
import { connectDB } from './config/db.js';

// Primero la base de datos, después el servidor
async function startServer() {
  try {
    await connectDB();
    app.listen(config.port, () => {
      console.log(`ShipNow escuchando en http://localhost:${config.port} (${config.nodeEnv})`);
    });
  } catch (error) {
    console.error('No se pudo iniciar la aplicación:', error.message);
    process.exit(1);
  }
}

startServer();
