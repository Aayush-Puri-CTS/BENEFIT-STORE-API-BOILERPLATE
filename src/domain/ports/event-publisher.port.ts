export interface EventPublisherPort {
  publish<TPayload extends object>(subject: string, payload: TPayload, correlationId: string): Promise<void>;
}
