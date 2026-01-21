import { INestApplication } from '@nestjs/common';

export const setupCors = (app: INestApplication): void => {
  app.enableCors({
    origin: process.env.CORS_ALLOWED_DOMAINS,
    methods: 'GET',
    preflightContinue: process.env.PREFLIGHT_CONTINUE !== 'false',
    credentials: true,
  });
};
