import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Category } from './categories.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { TransactionTypes } from 'src/common/enums/transaction-types.enum';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}
  // Service methods will go here
  getCategories(): Promise<Category[]> {
    // Logic to get categories
    return this.categoriesRepository.find();
  }

  createCategory(categoryData: CreateCategoryDto): Promise<Category> {
    // Logic to create a category
    const category = this.categoriesRepository.create({
      ...categoryData,
      budget: { id: categoryData.budgetId },
    });
    return this.categoriesRepository.save(category);
  }

  getCategoryById(id: number): Promise<Category | null> {
    // Logic to get a category by ID
    return this.categoriesRepository.findOneBy({ id });
  }

  async updateCategory(
    id: number,
    updateData: Partial<Category>,
  ): Promise<Category | null> {
    // Logic to update a category
    const category = await this.getCategoryById(id);
    if (!category) {
      throw new Error('Category not found');
    }
    Object.assign(category, updateData);
    return this.categoriesRepository.save(category);
  }

  deleteCategory(id: number) {
    // Logic to delete a category by ID
    return this.categoriesRepository.delete({ id });
  }

  async getTransactionsPerCategory(id: number): Promise<number> {
    // Logic to get transactions per category

    const data = await this.categoriesRepository.findOne({
      where: { id },
      relations: ['transactions'],
    });

    const totalSpent: number =
      data?.transactions
        .filter((transaction) => transaction.type === TransactionTypes.EXPENSE)
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0) ?? 0;
    return totalSpent;
  }
}
