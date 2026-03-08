-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'omantelNOC';

-- CreateTable
CREATE TABLE "UserVlanGroup" (
    "userId" TEXT NOT NULL,
    "vlanGroupId" TEXT NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "assignedBy" TEXT,

    CONSTRAINT "UserVlanGroup_pkey" PRIMARY KEY ("userId","vlanGroupId")
);

-- CreateIndex
CREATE INDEX "UserVlanGroup_userId_idx" ON "UserVlanGroup"("userId");

-- CreateIndex
CREATE INDEX "UserVlanGroup_vlanGroupId_idx" ON "UserVlanGroup"("vlanGroupId");

-- AddForeignKey
ALTER TABLE "UserVlanGroup" ADD CONSTRAINT "UserVlanGroup_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserVlanGroup" ADD CONSTRAINT "UserVlanGroup_vlanGroupId_fkey" FOREIGN KEY ("vlanGroupId") REFERENCES "VlanGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
