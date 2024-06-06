-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `emailVerified` DATETIME(3) NULL,
    `image` VARCHAR(191) NULL,
    `authenticationType` ENUM('credentials', 'email', 'twoFactor') NOT NULL DEFAULT 'credentials',
    `password` VARCHAR(191) NULL,
    `role` ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `organization` VARCHAR(191) NULL DEFAULT '',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Vlan` (
    `id` VARCHAR(191) NOT NULL,
    `vlan` VARCHAR(191) NOT NULL,
    `vlanName` VARCHAR(191) NOT NULL DEFAULT '',
    `ownerName` VARCHAR(191) NOT NULL DEFAULT '',
    `GPSCoordinates` VARCHAR(191) NOT NULL DEFAULT '',
    `city` VARCHAR(191) NOT NULL DEFAULT '',
    `locationType` VARCHAR(191) NOT NULL DEFAULT '',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `description` VARCHAR(191) NOT NULL DEFAULT '',
    `userId` VARCHAR(191) NULL,

    UNIQUE INDEX `Vlan_vlan_key`(`vlan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Session` (
    `id` VARCHAR(191) NOT NULL,
    `siteToken` VARCHAR(191) NULL,
    `sessionId` VARCHAR(191) NULL,
    `localId` VARCHAR(191) NULL,
    `mobileNo` VARCHAR(191) NULL,
    `source` VARCHAR(191) NULL,
    `nasIpAddress` VARCHAR(191) NULL,
    `vlan` VARCHAR(191) NULL,
    `vlanName` VARCHAR(191) NULL,
    `duration` INTEGER NULL,
    `download` VARCHAR(191) NULL,
    `upload` VARCHAR(191) NULL,
    `macAddress` VARCHAR(191) NULL,
    `ipAddress` VARCHAR(191) NULL,
    `userAgent` VARCHAR(191) NULL,
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `os` VARCHAR(191) NULL,
    `terminateCause` VARCHAR(191) NULL,
    `sessionUpdatedDatetime` INTEGER NULL,
    `sessionStartDatetime` INTEGER NULL,
    `sessionStartDatetimeLocal` VARCHAR(191) NULL,
    `sessionStopDatetime` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Passport` (
    `id` VARCHAR(191) NOT NULL,
    `passport_number` VARCHAR(191) NOT NULL,
    `nationality` VARCHAR(191) NULL,
    `english_name` VARCHAR(191) NULL,
    `sex` VARCHAR(191) NULL,
    `date_of_birth` DATETIME(3) NULL,
    `date_of_expiry` DATETIME(3) NULL,
    `issuing_country` VARCHAR(191) NULL,
    `english_surname` VARCHAR(191) NULL,
    `english_first_name` VARCHAR(191) NULL,
    `MRZ1` VARCHAR(191) NULL,
    `nationality_code` VARCHAR(191) NULL,
    `wifi_code` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Vlan` ADD CONSTRAINT `Vlan_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
