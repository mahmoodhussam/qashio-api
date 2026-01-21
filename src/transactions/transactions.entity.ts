import { Category } from 'src/categories/categories.entity';
import { TransactionTypes } from 'src/common/enums/transaction-types.enum';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('numeric', { precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'enum',
    enum: TransactionTypes,
    nullable: false,
  })
  type: TransactionTypes;

  @ManyToOne(() => Category, (category) => category.transactions, {
    nullable: false,
  })
  category: Category;

  @Column({ type: 'date' })
  date: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
