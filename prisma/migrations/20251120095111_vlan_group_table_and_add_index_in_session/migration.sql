-- AlterEnum
ALTER TYPE "ExportType" ADD VALUE 'accounts_csv';

-- AlterTable
ALTER TABLE "Vlan" ADD COLUMN     "vlanGroupId" TEXT;

-- CreateTable
CREATE TABLE "VlanGroup" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "clientDetails" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "VlanGroup_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VlanGroup_name_key" ON "VlanGroup"("name");

-- CreateIndex
CREATE INDEX "Session_sessionStartDatetime_sessionStopDatetime_idx" ON "Session"("sessionStartDatetime", "sessionStopDatetime");

-- AddForeignKey
ALTER TABLE "Vlan" ADD CONSTRAINT "Vlan_vlanGroupId_fkey" FOREIGN KEY ("vlanGroupId") REFERENCES "VlanGroup"("id") ON DELETE SET NULL ON UPDATE CASCADE;
