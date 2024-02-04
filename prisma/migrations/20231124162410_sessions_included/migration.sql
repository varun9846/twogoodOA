-- CreateTable
CREATE TABLE `Session` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `siteToken` INTEGER NOT NULL,
    `sessionId` INTEGER NOT NULL,
    `localId` INTEGER NOT NULL,
    `source` VARCHAR(191) NOT NULL,
    `nasIpAddress` VARCHAR(191) NOT NULL,
    `vlan` VARCHAR(191) NOT NULL,
    `duration` INTEGER NOT NULL,
    `download` INTEGER NOT NULL,
    `upload` INTEGER NOT NULL,
    `macAddress` VARCHAR(191) NOT NULL,
    `ipAddress` VARCHAR(191) NOT NULL,
    `userAgent` VARCHAR(191) NOT NULL,
    `device` VARCHAR(191) NOT NULL,
    `browser` VARCHAR(191) NOT NULL,
    `os` VARCHAR(191) NOT NULL,
    `terminateCause` VARCHAR(191) NOT NULL,
    `sessionUpdatedDatetime` JSON NULL,
    `sessionStartDatetimeLocal` JSON NULL,
    `sessionStopDatetime` JSON NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
