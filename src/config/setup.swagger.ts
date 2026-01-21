import { INestApplication } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { SwaggerConfig } from './swagger.config';
import { OpenAPIObject } from '@nestjs/swagger/dist/interfaces';

export const setupSwagger = (app: INestApplication): void => {
  // if (process.env.ENABLE_SWAGGER === 'true') {
  const document: OpenAPIObject = SwaggerModule.createDocument(
    app,
    SwaggerConfig.getConfig(),
  );
  SwaggerModule.setup('api', app, document);
  // }
};
