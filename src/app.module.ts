import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';

import { TransactionsModule } from './transactions/transactions.module';
import { CategoriesModule } from './categories/categories.module';
import { BudgetsModule } from './budgets/budgets.module';

@Module({
  imports: [
    // 1️⃣ Load env + configuration ONCE
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      load: [configuration],
    }),

    // 2️⃣ Use ConfigService (CORRECT)
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          type: 'postgres',
          host: config.get('database.host'),
          port: config.get('database.port'),
          username: config.get('database.user'),
          password: config.get('database.password'),
          database: config.get('database.name'),
          autoLoadEntities: true,
          synchronize: true, // ❗ dev only
        };
      },
    }),

    TransactionsModule,
    CategoriesModule,
    BudgetsModule,
  ],
})
export class AppModule {}
