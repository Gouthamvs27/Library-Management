import { AppDataSource } from '../config/data-source';
import { Book } from '../models/Book';
import { TCreateBookInput, TUpdateBookInput } from '../utils/validation/book.validation';

export class BookService {
  private bookRepository = AppDataSource.getRepository(Book);

  async createBook(input: TCreateBookInput) {
    const newBook = this.bookRepository.create({ ...input, available: input.quantity });
    return await this.bookRepository.save(newBook);
  }

  async getBooks(query: any) {
    // Add filtering, sorting, and pagination logic here later
    return await this.bookRepository.find();
  }

  async getBookById(id: string) {
    const book = await this.bookRepository.findOne({ where: { id } });
    if (!book) {
      throw { statusCode: 404, message: 'Book not found' };
    }
    return book;
  }

  async updateBook(id: string, input: TUpdateBookInput) {
    const book = await this.getBookById(id);

    // If quantity is updated, available should also be updated
    if (input.quantity) {
        const diff = input.quantity - book.quantity;
        input.available = book.available + diff;
    }

    Object.assign(book, input);
    return await this.bookRepository.save(book);
  }

  async deleteBook(id: string) {
    const book = await this.getBookById(id);
    await this.bookRepository.remove(book);
    return { message: 'Book deleted successfully' };
  }
}
