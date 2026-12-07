-- Additive migration. Existing lawyers are offline until explicit opt-in.
ALTER TABLE "Lawyer" ADD COLUMN "dutyAvailableUntil" TIMESTAMP(3);
CREATE INDEX "Lawyer_dutyAvailableUntil_idx" ON "Lawyer"("dutyAvailableUntil");
