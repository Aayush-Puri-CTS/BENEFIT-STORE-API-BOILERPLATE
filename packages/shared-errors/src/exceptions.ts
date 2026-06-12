export interface ExceptionDetails {
  readonly [key: string]: string | number | boolean | null;
}

export abstract class BaseException extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly details: ExceptionDetails | undefined;

  protected constructor(
    message: string,
    statusCode: number,
    errorCode: string,
    details?: ExceptionDetails
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class DomainException extends BaseException {
  public constructor(message: string, details?: ExceptionDetails) {
    super(message, 400, "DOMAIN_ERROR", details);
  }
}

export class ValidationException extends DomainException {
  public override readonly statusCode: number = 422;
  public override readonly errorCode: string = "VALIDATION_ERROR";
}

export class BusinessRuleException extends DomainException {
  public override readonly statusCode: number = 409;
  public override readonly errorCode: string = "BUSINESS_RULE_VIOLATION";
}

export class EntityNotFoundException extends DomainException {
  public override readonly statusCode: number = 404;
  public override readonly errorCode: string = "NOT_FOUND";
}

export class UnauthorizedException extends DomainException {
  public override readonly statusCode: number = 401;
  public override readonly errorCode: string = "UNAUTHORIZED";
}

export class ForbiddenException extends DomainException {
  public override readonly statusCode: number = 403;
  public override readonly errorCode: string = "FORBIDDEN";
}

export class ConflictException extends DomainException {
  public override readonly statusCode: number = 409;
  public override readonly errorCode: string = "CONFLICT";
}

export class EnrollmentAlreadySubmittedException extends BusinessRuleException {
  public override readonly errorCode: string = "ENROLLMENT_ALREADY_SUBMITTED";
}

export class EnrollmentStepOutOfOrderException extends BusinessRuleException {
  public override readonly errorCode: string = "ENROLLMENT_STEP_OUT_OF_ORDER";
}

export class PlanNotAvailableException extends BusinessRuleException {
  public override readonly errorCode: string = "PLAN_NOT_AVAILABLE";
}

export class SignatureRequiredException extends BusinessRuleException {
  public override readonly errorCode: string = "SIGNATURE_REQUIRED";
}

export class InfrastructureException extends BaseException {
  public constructor(message: string, details?: ExceptionDetails) {
    super(message, 500, "INFRASTRUCTURE_ERROR", details);
  }
}

export class DatabaseException extends InfrastructureException {
  public override readonly errorCode = "DATABASE_ERROR";
}

export class MessagingException extends InfrastructureException {
  public override readonly errorCode: string = "MESSAGING_ERROR";
}
