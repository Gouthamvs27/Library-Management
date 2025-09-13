import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { User } from './User';
import { Book } from './Book';

export enum BorrowingStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
}

@Entity('borrowing_records')
export class BorrowingRecord {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.borrowingRecords)
  user!: User;

  @ManyToOne(() => Book, (book) => book.borrowingRecords)
  book!: Book;

  @Column({ type: 'timestamp' })
  borrowDate!: Date;

  @Column({ type: 'timestamp' })
  dueDate!: Date;

  @Column({ type: 'timestamp', nullable: true })
  returnDate?: Date;

  @Column({
    type: 'enum',
    enum: BorrowingStatus,
    default: BorrowingStatus.PENDING,
  })
  status!: BorrowingStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
