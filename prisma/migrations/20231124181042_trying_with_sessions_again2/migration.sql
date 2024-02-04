-- AlterTable
ALTER TABLE `session` MODIFY `sessionUpdatedDatetime` JSON NULL,
    MODIFY `sessionStartDatetimeLocal` JSON NULL,
    MODIFY `sessionStopDatetime` JSON NULL;
