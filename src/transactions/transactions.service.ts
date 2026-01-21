import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from './transactions.entity';
import { Repository } from 'typeorm';
import { CreateTransactionDto } from './dto/create-transaction.dto';
// import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    // @Inject('TRANSACTION_SERVICE') private readonly kafkaClient: ClientKafka,
  ) { }

  async onModuleInit() {
    // await this.kafkaClient.connect();
  }

  getTransactions(): Promise<Transaction[]> {
    return this.transactionRepository.find({
      relations: ['category'],
    });
  }

  getTransactionById(id: number) {
    return this.transactionRepository.findOne({
      where: { id },
      relations: { category: { budget: true } },
    });
  }

  createTransaction(
    transactionData: CreateTransactionDto,
  ): Promise<Transaction> {
    const transaction = this.transactionRepository.create({
      ...transactionData,
      category: { id: transactionData.categoryId },
    });
    const newTransaction = this.transactionRepository.save(transaction);
    // this.kafkaClient.emit(
    //   'transaction_created',
    //   JSON.stringify(newTransaction),
    // );
    return newTransaction;
  }

  async updateTransaction(
    id: number,
    updateData: Partial<Transaction>,
  ): Promise<Transaction | null> {
    const transaction = await this.transactionRepository.findOneBy({ id });
    if (!transaction) {
      return null;
    }
    Object.assign(transaction, updateData);
    const updatedTransaction =
      await this.transactionRepository.save(transaction);
    // this.kafkaClient.emit(
    //   'transaction_updated',
    //   JSON.stringify(updatedTransaction),
    // );
    return updatedTransaction;
  }

  async deleteTransaction(id: number): Promise<boolean> {
    const result = await this.transactionRepository.delete(id);
    return result.affected !== 0;
  }
}
