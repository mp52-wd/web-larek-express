import { Router } from 'express';
import { createOrder } from '../controllers/orders';

const router = Router();

router.post('/order', createOrder);

export default router;
