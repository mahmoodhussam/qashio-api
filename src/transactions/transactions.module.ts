import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from './transactions.entity';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
// import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    TypeOrmModule.forFeature([Transaction]),
    // ClientsModule.register([
    //   {
    //     name: 'TRANSACTION_SERVICE', // Injection token
    //     transport: Transport.KAFKA,
    //     options: {
    //       client: {
    //         clientId: 'transaction',
    //         brokers: ['localhost:9092'], // Your Kafka broker
    //       },
    //       consumer: {
    //         groupId: 'transaction-consumer',
    //       },
    //     },
    //   },
    // ]),
  ],
  controllers: [TransactionsController],
  providers: [TransactionsService],
})
export class TransactionsModule {}
