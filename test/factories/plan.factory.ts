export function planFactory(overrides?: Record<string, unknown>): Record<string, unknown> {
  return {
    id: "plan-med-001",
    name: "Nuera Gold Medical",
    type: "MEDICAL",
    premiumAmount: "349.00",
    isActive: true,
    ...overrides
  };
}
