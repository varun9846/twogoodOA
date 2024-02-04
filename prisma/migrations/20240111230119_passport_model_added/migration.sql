-- CreateTable
CREATE TABLE `Passport` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `passport_number` VARCHAR(191) NOT NULL,
    `nationality` VARCHAR(191) NOT NULL,
    `english_name` VARCHAR(191) NOT NULL,
    `sex` VARCHAR(191) NOT NULL,
    `date_of_birth` DATETIME(3) NOT NULL,
    `date_of_expiry` DATETIME(3) NOT NULL,
    `issuing_country` VARCHAR(191) NOT NULL,
    `english_surname` VARCHAR(191) NOT NULL,
    `english_first_name` VARCHAR(191) NOT NULL,
    `MRZ1` VARCHAR(191) NOT NULL,
    `nationality_code` VARCHAR(191) NOT NULL,
    `wifi_code` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
