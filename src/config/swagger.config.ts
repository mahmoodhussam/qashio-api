import { DocumentBuilder } from '@nestjs/swagger';
import { OpenAPIObject } from '@nestjs/swagger/dist/interfaces';

export class SwaggerConfig {
  static getConfig(): Omit<OpenAPIObject, 'paths'> {
    return new DocumentBuilder()
      .setTitle('Qashio API')
      .setDescription('Qashio API Documentation')
      .setVersion('0.01')
      .addTag('Qashio')
      .build();
  }
}
