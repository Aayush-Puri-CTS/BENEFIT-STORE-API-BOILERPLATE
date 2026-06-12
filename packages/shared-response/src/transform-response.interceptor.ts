import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { ApiResponseDto } from "./dtos";

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<T, ApiResponseDto<T>> {
  public intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponseDto<T>> {
    const request = context.switchToHttp().getRequest<{ headers: Record<string, string> }>();
    const requestId = request.headers["x-request-id"];

    return next.handle().pipe(
      map((data: T) => new ApiResponseDto(true, data, new Date().toISOString(), undefined, requestId))
    );
  }
}
