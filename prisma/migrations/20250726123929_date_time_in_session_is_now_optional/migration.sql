/*
  Warnings:

  - You are about to drop the column `userId` on the `Plan` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[planId,siteId]` on the table `Plan` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('logo', 'favicon', 'bgImage', 'slider');

-- DropForeignKey
ALTER TABLE "Plan" DROP CONSTRAINT "Plan_userId_fkey";

-- DropIndex
DROP INDEX "Plan_planId_key";

-- AlterTable
ALTER TABLE "ExportJobs" ALTER COLUMN "userId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Plan" DROP COLUMN "userId",
ADD COLUMN     "siteId" TEXT,
ADD COLUMN     "vlanId" TEXT;

-- AlterTable
ALTER TABLE "Session" ALTER COLUMN "sessionUpdatedDatetime" DROP NOT NULL,
ALTER COLUMN "sessionStartDatetime" DROP NOT NULL,
ALTER COLUMN "sessionStartDatetimeLocal" DROP NOT NULL,
ALTER COLUMN "sessionStopDatetime" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "dedicatedSiteId" TEXT;

-- AlterTable
ALTER TABLE "Vlan" ADD COLUMN     "cpid" TEXT,
ADD COLUMN     "siteId" TEXT;

-- CreateTable
CREATE TABLE "Images" (
    "id" TEXT NOT NULL,
    "imagePath" TEXT NOT NULL,
    "serverIp" TEXT NOT NULL,
    "imageURL" TEXT NOT NULL,
    "userId" TEXT,
    "imageName" TEXT NOT NULL,
    "dimension" TEXT NOT NULL,
    "uploadAt" TIMESTAMP(3) NOT NULL,
    "size" INTEGER NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "Images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CaptivePortal" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "customer" TEXT NOT NULL,
    "template" TEXT NOT NULL DEFAULT '',
    "description" TEXT DEFAULT '',
    "thumbnailURL" TEXT DEFAULT '',
    "config" JSONB NOT NULL,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaptivePortal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CPMedia" (
    "id" TEXT NOT NULL,
    "type" "MediaType" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "cpId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CPMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CPMediaImage" (
    "id" TEXT NOT NULL,
    "cpMediaId" TEXT NOT NULL,
    "imageId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CPMediaImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sites" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "siteToken" TEXT NOT NULL DEFAULT '',
    "customer" TEXT DEFAULT '',
    "description" TEXT DEFAULT '',
    "GPSCoordinates" TEXT DEFAULT '',
    "isCore" BOOLEAN NOT NULL DEFAULT false,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CPMediaImage_cpMediaId_imageId_key" ON "CPMediaImage"("cpMediaId", "imageId");

-- CreateIndex
CREATE UNIQUE INDEX "Plan_planId_siteId_key" ON "Plan"("planId", "siteId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_dedicatedSiteId_fkey" FOREIGN KEY ("dedicatedSiteId") REFERENCES "Sites"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vlan" ADD CONSTRAINT "Vlan_cpid_fkey" FOREIGN KEY ("cpid") REFERENCES "CaptivePortal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vlan" ADD CONSTRAINT "Vlan_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Sites"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Plan" ADD CONSTRAINT "Plan_vlanId_fkey" FOREIGN KEY ("vlanId") REFERENCES "Vlan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Plan" ADD CONSTRAINT "Plan_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Sites"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExportJobs" ADD CONSTRAINT "ExportJobs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Images" ADD CONSTRAINT "Images_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CPMedia" ADD CONSTRAINT "CPMedia_cpId_fkey" FOREIGN KEY ("cpId") REFERENCES "CaptivePortal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CPMediaImage" ADD CONSTRAINT "CPMediaImage_cpMediaId_fkey" FOREIGN KEY ("cpMediaId") REFERENCES "CPMedia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CPMediaImage" ADD CONSTRAINT "CPMediaImage_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "Images"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
