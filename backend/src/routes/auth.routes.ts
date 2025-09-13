import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middleware/validate';
import { registerUserSchema, loginUserSchema } from '../utils/validation/auth.validation';

const router = Router();
const authController = new AuthController();

router.post('/register', validate(registerUserSchema), authController.register);
router.post('/login', validate(loginUserSchema), authController.login);

export default router;
