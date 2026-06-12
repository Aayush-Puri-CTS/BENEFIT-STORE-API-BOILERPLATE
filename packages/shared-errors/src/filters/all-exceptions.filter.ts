import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
  Optional
} from "@nestjs/common";
import { BaseException } from "../exceptions";

interface ErrorResponse {
  statusCode: number;
  errorCode: string;
  message: string;
  timestamp: string;
  path: string;
  requestId: string | null;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  public constructor(@Optional() @Inject("NODE_ENV") private readonly nodeEnv?: string) {}

  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<{ status: (code: number) => { send: (body: ErrorResponse) => void } }>();
    const request = ctx.getRequest<{ headers: Record<string, string | undefined>; id?: string; url: string }>();

    const requestId =
      (request.headers["x-request-id"] as string | undefined) ??
      (request.id as string | undefined) ??
      null;

    const payload = this.toErrorResponse(exception, request.url, requestId);
    response.status(payload.statusCode).send(payload);
  }

  private toErrorResponse(
    exception: unknown,
    path: string,
    requestId: string | null
  ): ErrorResponse {
    if (exception instanceof BaseException) {
      return {
        statusCode: exception.statusCode,
        errorCode: exception.errorCode,
        message: exception.message,
        timestamp: new Date().toISOString(),
        path,
        requestId
      };
    }

    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const errorCode = HttpStatus[statusCode] ?? "HTTP_ERROR";
      const message = exception.message;
      return {
        statusCode,
        errorCode,
        message,
        timestamp: new Date().toISOString(),
        path,
        requestId
      };
    }

    const isProd = this.nodeEnv === "production";
    const genericMessage = "An unexpected error occurred";
    const internalMessage =
      exception instanceof Error ? exception.message : genericMessage;

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      errorCode: "INTERNAL_SERVER_ERROR",
      message: isProd ? genericMessage : internalMessage,
      timestamp: new Date().toISOString(),
      path,
      requestId
    };
  }
}
