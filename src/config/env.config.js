// Único archivo del proyecto que lee process.env
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const REQUIRED_VARS = ['PORT', 'MONGODB_URI', 'NODE_ENV'];

// Una variable vacía también cuenta como faltante
const missingVars = REQUIRED_VARS.filter((name) => !process.env[name]?.trim());

// Si falta algo, la app no arranca
if (missingVars.length > 0) {
  throw new Error(
    `Faltan variables de entorno: ${missingVars.join(', ')}. ` +
      'Revisá tu archivo .env (podés guiarte con .env.example).'
  );
}

const config = Object.freeze({
  port: Number(process.env.PORT),
  mongodbUri: process.env.MONGODB_URI.trim(),
  nodeEnv: process.env.NODE_ENV.trim(),
});

export default config;
