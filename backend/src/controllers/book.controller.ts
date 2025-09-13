import { Request, Response, NextFunction } from 'express';
import { BookService } from '../services/book.service';

export class BookController {
  private bookService = new BookService();

  createBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.createBook(req.body);
      res.status(201).json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  getBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const books = await this.bookService.getBooks(req.query);
      res.status(200).json({ success: true, data: books });
    } catch (error) {
      next(error);
    }
  };

  getBookById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.getBookById(req.params.id);
      res.status(200).json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.updateBook(req.params.id, req.body);
      res.status(200).json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.bookService.deleteBook(req.params.id);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
