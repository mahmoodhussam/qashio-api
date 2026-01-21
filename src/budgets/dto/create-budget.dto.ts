import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNumber, IsString } from 'class-validator';
import { BudgetPeriod } from 'src/common/enums/budgets-types.enum';

export class CreateBudgetDto {
  @ApiProperty({ example: 'XX', description: 'The name of the budget' })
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
    default: BudgetPeriod.MONTHLY,
  })
  @IsEnum(BudgetPeriod)
  periodType: BudgetPeriod;

  @ApiProperty({
    example: new Date(),
    description: 'The date of the transaction',
  })
  @Type(() => Date)
  @IsDate()
  periodStartDate: Date;
}
