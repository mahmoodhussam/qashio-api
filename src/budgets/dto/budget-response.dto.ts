import { IsDate, IsEnum, IsNumber, IsString } from 'class-validator';
import { BudgetPeriod } from 'src/common/enums/budgets-types.enum';

export class ResponseBudgetDto {
  @IsNumber()
  id: number;

  @IsString()
  name: string;

  @IsNumber()
  budget: number;

  @IsEnum(BudgetPeriod)
  type: BudgetPeriod;

  @IsDate()
  periodStartDate: Date;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
