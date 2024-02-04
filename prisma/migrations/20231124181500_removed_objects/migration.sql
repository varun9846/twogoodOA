/*
  Warnings:

  - You are about to drop the column `sessionStartDatetimeLocal` on the `session` table. All the data in the column will be lost.
  - You are about to drop the column `sessionStopDatetime` on the `session` table. All the data in the column will be lost.
  - You are about to drop the column `sessionUpdatedDatetime` on the `session` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `session` DROP COLUMN `sessionStartDatetimeLocal`,
    DROP COLUMN `sessionStopDatetime`,
    DROP COLUMN `sessionUpdatedDatetime`;
