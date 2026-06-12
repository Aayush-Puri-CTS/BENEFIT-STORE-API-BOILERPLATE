-- CreateEnum
CREATE TYPE "EnrollmentStatus" AS ENUM ('INITIATED', 'IN_PROGRESS', 'SUBMITTED', 'ABANDONED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "EnrollmentStep" AS ENUM ('PLAN_SELECTION', 'PERSONAL_INFO', 'CONTACT_INFO', 'BILLING_INFO', 'AGREEMENT', 'SIGNED', 'SUBMITTED');

-- CreateEnum
CREATE TYPE "BillingMethod" AS ENUM ('ACH', 'CARD');

-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('MEDICAL', 'DENTAL', 'VISION', 'LIFE');

-- CreateTable
CREATE TABLE "enrollment_applications" (
    "id" TEXT NOT NULL,
    "session_token" TEXT NOT NULL,
    "applicant_id" TEXT,
    "assigned_agent_id" TEXT,
    "plan_id" TEXT NOT NULL,
    "group_id" TEXT,
    "status" "EnrollmentStatus" NOT NULL DEFAULT 'INITIATED',
    "current_step" "EnrollmentStep" NOT NULL DEFAULT 'PLAN_SELECTION',
    "reference_number" TEXT,
    "first_name" TEXT,
    "last_name" TEXT,
    "date_of_birth" TIMESTAMP(3),
    "ssn_hash" TEXT,
    "ssn_last4" TEXT,
    "gender" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "street_address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "zip_code" TEXT,
    "emergency_contact_name" TEXT,
    "emergency_contact_phone" TEXT,
    "billing_method" "BillingMethod",
    "billing_token" TEXT,
    "billing_last4" TEXT,
    "agreed_to_terms" BOOLEAN NOT NULL DEFAULT false,
    "agreed_at" TIMESTAMP(3),
    "signature_data" TEXT,
    "signature_ip" TEXT,
    "signed_at" TIMESTAMP(3),
    "effective_date" TIMESTAMP(3),
    "submitted_at" TIMESTAMP(3),
    "abandoned_at" TIMESTAMP(3),
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "enrollment_applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enrollment_step_records" (
    "id" TEXT NOT NULL,
    "enrollment_id" TEXT NOT NULL,
    "step" "EnrollmentStep" NOT NULL,
    "completed_at" TIMESTAMP(3) NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "enrollment_step_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plan_snapshots" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "PlanType" NOT NULL,
    "premium_amount" DECIMAL(10,2) NOT NULL,
    "description" TEXT,
    "benefits" JSONB NOT NULL DEFAULT '[]',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "effective_date" TIMESTAMP(3) NOT NULL,
    "expiry_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "plan_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "outbox_events" (
    "id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "retry_count" INTEGER NOT NULL DEFAULT 0,
    "last_error" TEXT,

    CONSTRAINT "outbox_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "enrollment_applications_session_token_key" ON "enrollment_applications"("session_token");

-- CreateIndex
CREATE UNIQUE INDEX "enrollment_applications_reference_number_key" ON "enrollment_applications"("reference_number");

-- CreateIndex
CREATE INDEX "enrollment_applications_applicant_id_idx" ON "enrollment_applications"("applicant_id");

-- CreateIndex
CREATE INDEX "enrollment_applications_session_token_idx" ON "enrollment_applications"("session_token");

-- CreateIndex
CREATE INDEX "enrollment_applications_status_idx" ON "enrollment_applications"("status");

-- CreateIndex
CREATE INDEX "enrollment_applications_expires_at_idx" ON "enrollment_applications"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "enrollment_step_records_enrollment_id_step_key" ON "enrollment_step_records"("enrollment_id", "step");

-- CreateIndex
CREATE INDEX "plan_snapshots_is_active_idx" ON "plan_snapshots"("is_active");

-- CreateIndex
CREATE INDEX "plan_snapshots_type_idx" ON "plan_snapshots"("type");

-- CreateIndex
CREATE INDEX "outbox_events_published_created_at_idx" ON "outbox_events"("published", "created_at");

-- AddForeignKey
ALTER TABLE "enrollment_applications" ADD CONSTRAINT "enrollment_applications_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "plan_snapshots"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enrollment_step_records" ADD CONSTRAINT "enrollment_step_records_enrollment_id_fkey" FOREIGN KEY ("enrollment_id") REFERENCES "enrollment_applications"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
