import express from 'express';

const app = express();

// Permite recibir JSON en el body
app.use(express.json());

export default app;
