import { Router } from 'express';
import { BorrowingController } from '../controllers/borrowing.controller';
import { validate } from '../middleware/validate';
import { requestBookSchema } from '../utils/validation/borrowing.validation';
import { protect, authorize } from '../middleware/auth.middleware';
import { UserRole } from '../models/User';

const router = Router();
const borrowingController = new BorrowingController();

// Member routes
router.post(
    '/request',
    protect,
    authorize(UserRole.MEMBER),
    validate(requestBookSchema),
    borrowingController.requestBook
);
router.get(
    '/my-history',
    protect,
    authorize(UserRole.MEMBER),
    borrowingController.getUserBorrowingHistory
);
router.post(
    '/:id/return',
    protect,
    authorize(UserRole.MEMBER),
    borrowingController.returnBook
);


// Admin routes
router.get(
    '/history',
    protect,
    authorize(UserRole.ADMIN),
    borrowingController.getBorrowingHistory
);
router.post(
    '/:id/approve',
    protect,
    authorize(UserRole.ADMIN),
    borrowingController.approveRequest
);
router.post(
    '/:id/reject',
    protect,
    authorize(UserRole.ADMIN),
    borrowingController.rejectRequest
);


export default router;
