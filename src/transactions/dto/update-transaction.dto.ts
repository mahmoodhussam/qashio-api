import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsInt, IsNumber } from 'class-validator';
import { TransactionTypes } from 'src/common/enums/transaction-types.enum';

export class UpdateTransactionDto {
  @ApiProperty({ example: 500.0, description: 'The amount of the transaction' })
  @IsNumber()
  amount: number;

  @ApiProperty({
    example: 1,
    description: 'The category ID of the transaction',
  })
  @IsInt()
  categoryId: number;

  @ApiProperty({
    example: '2023-10-01T12:00:00Z',
    description: 'The date of the transaction',
  })
  @Type(() => Date)
  @IsDate()
  date?: Date;

  @ApiProperty({
    example: TransactionTypes.INCOME,
    description: 'The type of the transaction',
    enum: TransactionTypes,
  })
  @IsEnum(TransactionTypes)
  type: TransactionTypes;
}
