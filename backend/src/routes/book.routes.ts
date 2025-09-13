import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { validate } from '../middleware/validate';
import { createBookSchema, updateBookSchema } from '../utils/validation/book.validation';
import { protect, authorize } from '../middleware/auth.middleware';
import { UserRole } from '../models/User';

const router = Router();
const bookController = new BookController();

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);

router.post(
  '/',
  protect,
  authorize(UserRole.ADMIN),
  validate(createBookSchema),
  bookController.createBook
);

router.put(
  '/:id',
  protect,
  authorize(UserRole.ADMIN),
  validate(updateBookSchema),
  bookController.updateBook
);

router.delete(
  '/:id',
  protect,
  authorize(UserRole.ADMIN),
  bookController.deleteBook
);

export default router;
