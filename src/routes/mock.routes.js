import { Router } from 'express';
import { MockController } from '../controllers/mock.controller.js';

const router = Router();

// Devuelven datos inventados, no guardan nada
router.get('/users', MockController.getUsers);
router.get('/couriers', MockController.getCouriers);
router.get('/orders', MockController.getOrders);
router.get('/deliveries', MockController.getDeliveries);

// Guarda datos de prueba en MongoDB
router.post('/seed', MockController.seed);

export default router;
