import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { BudgetsService } from './budgets.service';
import { CreateBudgetDto } from './dto/create-budget.dto';
import { UpdateBudgetDto } from './dto/update-budget.dto';

@Controller('api/v1/budgets')
export class BudgetsController {
  constructor(private readonly budgetsService: BudgetsService) {}

  @Get()
  getBudgets() {
    return this.budgetsService.getBudgets();
  }

  @Get('/:id')
  getBudgetById(@Param('id') id: number) {
    return this.budgetsService.getBudgetById(id);
  }

  @Post()
  createBudget(@Body() budget: CreateBudgetDto) {
    return this.budgetsService.createBudget(budget);
  }

  @Put('/:id')
  updateBudget(@Param('id') id: number, @Body() budget: UpdateBudgetDto) {
    return this.budgetsService.updateBudget(id, budget);
  }

  @Delete('/:id')
  deleteBudget(@Param('id') id: number) {
    return this.budgetsService.deleteBudget(id);
  }
}
