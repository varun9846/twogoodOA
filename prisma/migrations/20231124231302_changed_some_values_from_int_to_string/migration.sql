-- AlterTable
ALTER TABLE `session` MODIFY `siteToken` VARCHAR(191) NULL,
    MODIFY `sessionId` VARCHAR(191) NULL,
    MODIFY `localId` VARCHAR(191) NULL,
    MODIFY `duration` VARCHAR(191) NULL,
    MODIFY `download` VARCHAR(191) NULL,
    MODIFY `upload` VARCHAR(191) NULL;
