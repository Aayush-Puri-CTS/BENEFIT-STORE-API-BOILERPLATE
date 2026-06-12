export enum EnrollmentStatus {
  INITIATED = "INITIATED",
  IN_PROGRESS = "IN_PROGRESS",
  SUBMITTED = "SUBMITTED",
  ABANDONED = "ABANDONED",
  EXPIRED = "EXPIRED"
}

export enum EnrollmentStep {
  PLAN_SELECTION = "PLAN_SELECTION",
  PERSONAL_INFO = "PERSONAL_INFO",
  CONTACT_INFO = "CONTACT_INFO",
  BILLING_INFO = "BILLING_INFO",
  AGREEMENT = "AGREEMENT",
  SIGNED = "SIGNED",
  SUBMITTED = "SUBMITTED"
}

export enum BillingMethod {
  ACH = "ACH",
  CARD = "CARD"
}

export enum PlanType {
  MEDICAL = "MEDICAL",
  DENTAL = "DENTAL",
  VISION = "VISION",
  LIFE = "LIFE"
}
