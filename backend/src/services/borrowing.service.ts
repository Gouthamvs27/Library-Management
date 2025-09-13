import { AppDataSource } from '../config/data-source';
import { BorrowingRecord, BorrowingStatus } from '../models/BorrowingRecord';
import { Book } from '../models/Book';
import { User } from '../models/User';
import { TRequestBookInput } from '../utils/validation/borrowing.validation';

export class BorrowingService {
  private borrowingRecordRepository = AppDataSource.getRepository(BorrowingRecord);
  private bookRepository = AppDataSource.getRepository(Book);

  async requestBook(userId: string, input: TRequestBookInput) {
    const { bookId } = input;

    const book = await this.bookRepository.findOne({ where: { id: bookId } });
    if (!book) {
      throw { statusCode: 404, message: 'Book not found' };
    }

    if (book.available < 1) {
      throw { statusCode: 400, message: 'Book is not available' };
    }

    const user = { id: userId } as User;

    const newRecord = this.borrowingRecordRepository.create({
      user,
      book,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      status: BorrowingStatus.PENDING,
    });

    return await this.borrowingRecordRepository.save(newRecord);
  }

  async approveRequest(recordId: string) {
    const record = await this.borrowingRecordRepository.findOne({ where: { id: recordId }, relations: ['book'] });
    if (!record || record.status !== BorrowingStatus.PENDING) {
      throw { statusCode: 404, message: 'Borrowing request not found or not pending' };
    }

    const book = record.book;
    if (book.available < 1) {
      throw { statusCode: 400, message: 'Book is not available' };
    }

    book.available -= 1;
    await this.bookRepository.save(book);

    record.status = BorrowingStatus.APPROVED;
    return await this.borrowingRecordRepository.save(record);
  }

  async rejectRequest(recordId: string) {
    const record = await this.borrowingRecordRepository.findOne({ where: { id: recordId } });
    if (!record || record.status !== BorrowingStatus.PENDING) {
      throw { statusCode: 404, message: 'Borrowing request not found or not pending' };
    }

    record.status = BorrowingStatus.REJECTED;
    return await this.borrowingRecordRepository.save(record);
  }

  async returnBook(recordId: string) {
    const record = await this.borrowingRecordRepository.findOne({ where: { id: recordId }, relations: ['book'] });
    if (!record || record.status !== BorrowingStatus.APPROVED) {
        throw { statusCode: 400, message: 'Cannot return a book that was not approved' };
    }

    const book = record.book;
    book.available += 1;
    await this.bookRepository.save(book);

    record.status = BorrowingStatus.RETURNED;
    record.returnDate = new Date();
    return await this.borrowingRecordRepository.save(record);
  }

  async getBorrowingHistory() {
      return await this.borrowingRecordRepository.find({ relations: ['user', 'book'] });
  }

  async getUserBorrowingHistory(userId: string) {
    return await this.borrowingRecordRepository.find({ where: { user: { id: userId } }, relations: ['book'] });
  }
}
