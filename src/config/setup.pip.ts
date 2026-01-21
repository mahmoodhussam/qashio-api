import { INestApplication, ValidationPipe } from '@nestjs/common';

export const setupPip = (app: INestApplication): void => {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip unknown fields
      forbidNonWhitelisted: true, // throw error if extra fields are sent
      transform: true, // auto-transform payloads to DTO classes
    }),
  );
};
