-- AlterTable
ALTER TABLE `session` ADD COLUMN `sessionStartDatetimeLocal` JSON NULL,
    ADD COLUMN `sessionStopDatetime` JSON NULL,
    ADD COLUMN `sessionUpdatedDatetime` JSON NULL;
