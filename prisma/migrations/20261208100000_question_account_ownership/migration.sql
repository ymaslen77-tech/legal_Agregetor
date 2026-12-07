-- Only new authenticated questions are linked. Never infer ownership from historical email.
ALTER TABLE "Question" ADD COLUMN "ownerId" TEXT, ADD COLUMN "publicationConsentAt" TIMESTAMP(3);
ALTER TABLE "Question" ADD CONSTRAINT "Question_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
CREATE INDEX "Question_ownerId_createdAt_idx" ON "Question"("ownerId","createdAt");
