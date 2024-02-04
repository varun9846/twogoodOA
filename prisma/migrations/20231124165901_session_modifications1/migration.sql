/*
  Warnings:

  - Made the column `sessionUpdatedDatetime` on table `session` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sessionStartDatetimeLocal` on table `session` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sessionStopDatetime` on table `session` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `session` MODIFY `sessionUpdatedDatetime` JSON NOT NULL,
    MODIFY `sessionStartDatetimeLocal` JSON NOT NULL,
    MODIFY `sessionStopDatetime` JSON NOT NULL;
