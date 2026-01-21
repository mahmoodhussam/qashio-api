import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // For class-validator errors
    if (exception instanceof HttpException && typeof message === 'object') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      message = (message as any)?.message;
    }

    response.status(status).json({
      statusCode: status,
      message,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      error:
        exception instanceof HttpException
          ? // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
            (exception.getResponse() as any)?.error || 'Error'
          : 'Internal Server Error',
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
