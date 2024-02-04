/*
  Warnings:

  - A unique constraint covering the columns `[vlanId]` on the table `Vlans` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Vlans_vlanId_key` ON `Vlans`(`vlanId`);
