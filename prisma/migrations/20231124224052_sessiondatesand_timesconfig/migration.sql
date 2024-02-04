/*
  Warnings:

  - The `sessionStartDatetimeLocal` column on the `session` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `sessionStopDatetime` column on the `session` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `sessionUpdatedDatetime` column on the `session` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE `session` DROP COLUMN `sessionStartDatetimeLocal`,
    ADD COLUMN `sessionStartDatetimeLocal` DATETIME(3) NULL,
    DROP COLUMN `sessionStopDatetime`,
    ADD COLUMN `sessionStopDatetime` INTEGER NULL,
    DROP COLUMN `sessionUpdatedDatetime`,
    ADD COLUMN `sessionUpdatedDatetime` INTEGER NULL;
