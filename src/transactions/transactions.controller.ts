import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionsService } from './transactions.service';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Controller('api/v1/transactions')
export class TransactionsController {
  // Controller methods will go here
  constructor(private readonly transactionsService: TransactionsService) { }
  @Post()
  createTransaction(@Body() transaction: CreateTransactionDto) {
    // Logic to create a transaction
    return this.transactionsService.createTransaction(transaction);
  }

  @Get()
  GetTransactions() {
    // Logic to get transactions
    return this.transactionsService.getTransactions();
  }

  @Get('/:id')
  getTransaction(@Param('id') id: number) {
    // Logic to get a transaction by ID
    return this.transactionsService.getTransactionById(id);
  }

  @Put('/:id')
  updateTransaction(
    @Param('id') id: number,
    @Body() updateData: UpdateTransactionDto,
  ) {
    // Logic to update a transaction
    return this.transactionsService.updateTransaction(id, updateData);
  }

  @Delete('/:id')
  deleteTransaction(@Param('id') id: number) {
    // Logic to delete a transaction by ID
    return this.transactionsService.deleteTransaction(id);
  }
}
