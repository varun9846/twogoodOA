/*
  Warnings:

  - A unique constraint covering the columns `[vlan]` on the table `Vlan` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Vlan_vlan_key` ON `Vlan`(`vlan`);
