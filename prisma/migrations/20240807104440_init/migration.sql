-- CreateEnum
CREATE TYPE "Role" AS ENUM ('user', 'admin');

-- CreateEnum
CREATE TYPE "AuthenticationTypes" AS ENUM ('credentials', 'email', 'twoFactor');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "authenticationType" "AuthenticationTypes" NOT NULL DEFAULT 'credentials',
    "password" TEXT,
    "role" "Role" NOT NULL DEFAULT 'user',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "organization" TEXT DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vlan" (
    "id" TEXT NOT NULL,
    "vlan" TEXT NOT NULL,
    "vlanName" TEXT NOT NULL DEFAULT '',
    "ownerName" TEXT NOT NULL DEFAULT '',
    "GPSCoordinates" TEXT NOT NULL DEFAULT '',
    "city" TEXT NOT NULL DEFAULT '',
    "locationType" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "userId" TEXT,

    CONSTRAINT "Vlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "siteToken" TEXT,
    "sessionId" TEXT,
    "localId" TEXT,
    "mobileNo" TEXT,
    "source" TEXT,
    "nasIpAddress" TEXT,
    "vlan" TEXT,
    "vlanName" TEXT,
    "duration" INTEGER,
    "download" TEXT,
    "upload" TEXT,
    "macAddress" TEXT,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "device" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "terminateCause" TEXT,
    "sessionUpdatedDatetime" INTEGER,
    "sessionStartDatetime" INTEGER,
    "sessionStartDatetimeLocal" TEXT,
    "sessionStopDatetime" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Passport" (
    "id" TEXT NOT NULL,
    "passport_number" TEXT NOT NULL,
    "nationality" TEXT,
    "english_name" TEXT,
    "sex" TEXT,
    "date_of_birth" TIMESTAMP(3),
    "date_of_expiry" TIMESTAMP(3),
    "issuing_country" TEXT,
    "english_surname" TEXT,
    "english_first_name" TEXT,
    "MRZ1" TEXT,
    "nationality_code" TEXT,
    "wifi_code" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Passport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Vlan_vlan_key" ON "Vlan"("vlan");

-- AddForeignKey
ALTER TABLE "Vlan" ADD CONSTRAINT "Vlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
