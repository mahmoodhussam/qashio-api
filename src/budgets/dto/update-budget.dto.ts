import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsEnum, IsNumber, IsString } from 'class-validator';
import { BudgetPeriod } from 'src/common/enums/budgets-types.enum';

export class UpdateBudgetDto {
  @ApiProperty({ example: 'Monthly', description: 'The name of the budget' })
  @IsString()
  name: string;

  @ApiProperty({
    example: 500,
    description: 'The budget amount',
  })
  @IsNumber()
  budget: number;

  @ApiProperty({
    example: BudgetPeriod.MONTHLY,
    description: 'The period of the budget',
    enum: BudgetPeriod,
  })
  @IsEnum(BudgetPeriod)
  type: BudgetPeriod;

  @ApiProperty({
    example: new Date(),
    description: 'The date of the transaction',
  })
  @IsDate()
  periodStartDate: Date;
}
