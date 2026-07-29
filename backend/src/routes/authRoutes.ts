import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { validateRegister } from '../validators/authValidator';

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', login);

export default router;
