-- CreateEnum
CREATE TYPE "Status" AS ENUM ('pending', 'in_progress', 'completed', 'failed');

-- CreateEnum
CREATE TYPE "ExportType" AS ENUM ('session_csv');

-- CreateTable
CREATE TABLE "ExportJobs" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ExportType" NOT NULL DEFAULT 'session_csv',
    "status" "Status" NOT NULL DEFAULT 'pending',
    "description" TEXT,
    "filePath" TEXT,
    "errorMessage" TEXT,
    "finishedAt" TIMESTAMP(3) NOT NULL,
    "total" INTEGER,
    "exported" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExportJobs_pkey" PRIMARY KEY ("id")
);
