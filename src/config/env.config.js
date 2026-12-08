// Único archivo del proyecto que lee process.env
import dotenv from 'dotenv';
import { NODE_ENVS } from '../constants/index.js';

dotenv.config({ quiet: true });

const REQUIRED_VARS = ['PORT', 'MONGODB_URI', 'NODE_ENV'];
const MAX_PORT = 65535;

// Una variable vacía también cuenta como faltante
const missingVars = REQUIRED_VARS.filter((name) => !process.env[name]?.trim());

// Si falta algo, la app no arranca
if (missingVars.length > 0) {
  throw new Error(
    `Faltan variables de entorno: ${missingVars.join(', ')}. ` +
      'Revisá tu archivo .env (podés guiarte con .env.example).'
  );
}

const portText = process.env.PORT.trim();
const port = Number(portText);
const nodeEnv = process.env.NODE_ENV.trim();

// Que estén todas no alcanza: también tienen que tener un valor que sirva
const invalidVars = [];

// Solo dígitos, y dentro del rango de puertos (así "ocho mil" o "0" no pasan)
if (!/^\d+$/.test(portText) || port < 1 || port > MAX_PORT) {
  invalidVars.push(
    `PORT debe ser un número entero entre 1 y ${MAX_PORT} (recibido: "${portText}")`
  );
}

if (!Object.values(NODE_ENVS).includes(nodeEnv)) {
  invalidVars.push(
    `NODE_ENV debe ser uno de: ${Object.values(NODE_ENVS).join(', ')} (recibido: "${nodeEnv}")`
  );
}

if (invalidVars.length > 0) {
  throw new Error(
    `Variables de entorno con valores inválidos: ${invalidVars.join('; ')}. ` +
      'Revisá tu archivo .env.'
  );
}

const config = Object.freeze({
  port,
  mongodbUri: process.env.MONGODB_URI.trim(),
  nodeEnv,
});

export default config;
