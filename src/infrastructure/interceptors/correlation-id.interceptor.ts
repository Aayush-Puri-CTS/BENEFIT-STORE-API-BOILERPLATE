import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { Observable } from "rxjs";

@Injectable()
export class CorrelationIdInterceptor implements NestInterceptor {
  public intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{ headers: Record<string, string | undefined> }>();
    const response = context.switchToHttp().getResponse<{ header: (key: string, value: string) => void }>();

    const requestId = request.headers["x-request-id"] ?? randomUUID();
    request.headers["x-request-id"] = requestId;
    response.header("x-request-id", requestId);

    return next.handle();
  }
}
