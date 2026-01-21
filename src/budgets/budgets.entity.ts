import { Category } from 'src/categories/categories.entity';
import { BudgetPeriod } from 'src/common/enums/budgets-types.enum';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity()
export class Budget {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('numeric', { precision: 10, scale: 2 })
  budget: number;

  @Column({
    type: 'enum',
    enum: BudgetPeriod,
    nullable: false,
  })
  periodType: BudgetPeriod;

  @Column({ type: 'date' })
  periodStartDate: Date;

  @OneToMany(() => Category, (category) => category.budget)
  categories: Category[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
