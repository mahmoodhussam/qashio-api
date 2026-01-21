import { IsDate, IsEnum, IsInt, IsNumber } from 'class-validator';
import { TransactionTypes } from 'src/common/enums/transaction-types.enum';

export class ResponseTransactionDto {
  @IsNumber()
  id: number;

  @IsNumber()
  amount: number;

  @IsInt()
  categoryId: number;

  @IsEnum(TransactionTypes)
  type: TransactionTypes;

  @IsDate()
  date: Date;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
