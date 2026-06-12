/*
  Warnings:

  - You are about to drop the `enrollment_step_records` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `plan_snapshots` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "enrollment_applications" DROP CONSTRAINT "enrollment_applications_plan_id_fkey";

-- DropForeignKey
ALTER TABLE "enrollment_step_records" DROP CONSTRAINT "enrollment_step_records_enrollment_id_fkey";

-- DropTable
DROP TABLE "enrollment_step_records";

-- DropTable
DROP TABLE "plan_snapshots";

-- DropEnum
DROP TYPE "PlanType";
