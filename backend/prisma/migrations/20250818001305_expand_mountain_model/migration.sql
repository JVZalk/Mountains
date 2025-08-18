/*
  Warnings:

  - Added the required column `description` to the `Mountain` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortDescription` to the `Mountain` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Mountain` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Mountain" ADD COLUMN     "accommodation" TEXT,
ADD COLUMN     "basecamp" TEXT,
ADD COLUMN     "bestSeason" TEXT,
ADD COLUMN     "climbingDuration" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "culture" TEXT,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "firstAscent" TEXT,
ADD COLUMN     "historicalFacts" TEXT,
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "isolation" DOUBLE PRECISION,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "logistics" TEXT,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "mapUrl" TEXT,
ADD COLUMN     "permits" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "prominence" INTEGER,
ADD COLUMN     "rockType" TEXT,
ADD COLUMN     "shortDescription" TEXT NOT NULL,
ADD COLUMN     "uiaaGrade" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "weatherConditions" TEXT,
ADD COLUMN     "ydsGrade" TEXT;
