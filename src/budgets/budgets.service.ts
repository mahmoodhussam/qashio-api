import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Budget } from './budgets.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateBudgetDto } from './dto/create-budget.dto';

@Injectable()
export class BudgetsService {
  constructor(
    @InjectRepository(Budget)
    private readonly budgetsRepository: Repository<Budget>,
  ) { }

  getBudgets(): Promise<Budget[]> {
    return this.budgetsRepository.find();
  }

  getBudgetById(id: number) {
    return this.budgetsRepository.findOneBy({ id });
  }

  createBudget(budget: CreateBudgetDto) {
    const newBudget = this.budgetsRepository.create({
      name: budget.name,
      budget: budget.budget,
      periodType: budget.periodType,
      periodStartDate: budget.periodStartDate,
    });
    return this.budgetsRepository.save(newBudget);
  }

  updateBudget(id: number, budget: Partial<Budget>) {
    return this.budgetsRepository.update(id, budget);
  }

  deleteBudget(id: number) {
    return this.budgetsRepository.delete(id);
  }
}
