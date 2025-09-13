import { Response, NextFunction } from 'express';
import { BorrowingService } from '../services/borrowing.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class BorrowingController {
  private borrowingService = new BorrowingService();

  requestBook = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const record = await this.borrowingService.requestBook(userId, req.body);
      res.status(201).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  };

  approveRequest = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const record = await this.borrowingService.approveRequest(req.params.id);
      res.status(200).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  };

  rejectRequest = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      try {
        const record = await this.borrowingService.rejectRequest(req.params.id);
        res.status(200).json({ success: true, data: record });
      } catch (error) {
          next(error);
      }
  }

  returnBook = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const record = await this.borrowingService.returnBook(req.params.id);
      res.status(200).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  };

  getBorrowingHistory = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
      try {
          const records = await this.borrowingService.getBorrowingHistory();
          res.status(200).json({ success: true, data: records });
      } catch (error) {
          next(error);
      }
  }

  getUserBorrowingHistory = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user!.id;
        const records = await this.borrowingService.getUserBorrowingHistory(userId);
        res.status(200).json({ success: true, data: records });
    } catch (error) {
        next(error);
    }
  }
}
