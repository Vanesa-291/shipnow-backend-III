// Primero la base de datos, después el servidor
async function startServer() {
  try {
    // La configuración se carga acá adentro (import dinámico) y no arriba del archivo:
    // así, si falta o es inválida una variable de entorno, el error lo atrapa el catch
    // y se muestra en una sola línea, sin el stack trace de Node.
    // Lo mismo vale para app.js, que también lee la configuración.
    const { default: config } = await import('./config/index.js');
    const { connectDB } = await import('./config/db.js');
    const { default: app } = await import('./app.js');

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
