import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './config/setup.swagger';
// import { setupCors } from './config/setup.cors';
import { setupPip } from './config/setup.pip';
import { GlobalExceptionFilter } from './common/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupSwagger(app);
  setupPip(app);
  app.useGlobalFilters(new GlobalExceptionFilter());
  // setupCors(app);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
