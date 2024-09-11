/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `mobileNo` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `vlanName` on the `Session` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[sessionId]` on the table `Session` will be added. If there are existing duplicate values, this will fail.
  - Made the column `siteToken` on table `Session` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sessionId` on table `Session` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `sessionUpdatedDatetime` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sessionStartDatetime` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sessionStartDatetimeLocal` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sessionStopDatetime` to the `Session` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Session" DROP COLUMN "createdAt",
DROP COLUMN "mobileNo",
DROP COLUMN "vlanName",
ALTER COLUMN "siteToken" SET NOT NULL,
ALTER COLUMN "sessionId" SET NOT NULL,
DROP COLUMN "sessionUpdatedDatetime",
ADD COLUMN     "sessionUpdatedDatetime" TIMESTAMP(3) NOT NULL,
DROP COLUMN "sessionStartDatetime",
ADD COLUMN     "sessionStartDatetime" TIMESTAMP(3) NOT NULL,
DROP COLUMN "sessionStartDatetimeLocal",
ADD COLUMN     "sessionStartDatetimeLocal" TIMESTAMP(3) NOT NULL,
DROP COLUMN "sessionStopDatetime",
ADD COLUMN     "sessionStopDatetime" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionId_key" ON "Session"("sessionId");
