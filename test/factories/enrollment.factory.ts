export function enrollmentFactory(overrides?: Record<string, unknown>): Record<string, unknown> {
  return {
    id: "e1000001-0000-4000-8000-000000000001",
    sessionToken: "tok_1234567890abcdef",
    planId: "plan-med-001",
    status: "IN_PROGRESS",
    currentStep: "CONTACT_INFO",
    ...overrides
  };
}
