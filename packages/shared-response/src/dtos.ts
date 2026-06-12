import { PaginationMeta } from "./pagination";

export class PaginatedResponseDto<T> {
  public constructor(
    public readonly data: T[],
    public readonly meta: PaginationMeta
  ) {}
}

export class ApiResponseDto<T> {
  public constructor(
    public readonly success: boolean,
    public readonly data: T,
    public readonly timestamp: string,
    public readonly message?: string,
    public readonly requestId?: string
  ) {}
}
