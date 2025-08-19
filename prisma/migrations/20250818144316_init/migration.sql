-- CreateTable
CREATE TABLE "public"."CaseTemplate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "fields" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaseTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."CaseIntake" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "templateId" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "signed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaseIntake_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."CaseIntake" ADD CONSTRAINT "CaseIntake_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "public"."CaseTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
