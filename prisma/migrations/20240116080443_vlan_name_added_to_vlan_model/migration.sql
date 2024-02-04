/*
  Warnings:

  - Added the required column `vlanName` to the `Vlan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `vlan` ADD COLUMN `vlanName` VARCHAR(191) NOT NULL;
