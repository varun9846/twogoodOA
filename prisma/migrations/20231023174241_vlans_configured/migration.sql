-- AlterTable
ALTER TABLE `user` ADD COLUMN `vlans` ENUM('VLAN_ALL', 'Vlan_100', 'Vlan_105', 'Vlan_200') NOT NULL DEFAULT 'VLAN_ALL';
