-- AlterTable
ALTER TABLE `passport` MODIFY `nationality` VARCHAR(191) NULL,
    MODIFY `english_name` VARCHAR(191) NULL,
    MODIFY `sex` VARCHAR(191) NULL,
    MODIFY `date_of_birth` DATETIME(3) NULL,
    MODIFY `date_of_expiry` DATETIME(3) NULL,
    MODIFY `issuing_country` VARCHAR(191) NULL,
    MODIFY `english_surname` VARCHAR(191) NULL,
    MODIFY `english_first_name` VARCHAR(191) NULL,
    MODIFY `MRZ1` VARCHAR(191) NULL,
    MODIFY `nationality_code` VARCHAR(191) NULL,
    MODIFY `wifi_code` VARCHAR(191) NULL;
