import prisma from "@/prisma/client";
import logger from "@/core/logging/winston";

export const connectToDB = async () => {
    try {
        logger.info("Connecting Prisma MysqlDB");
        await prisma.$connect()
        logger.info("Prisma MysqlDB Successfully Connected");
    } catch (err: any) {
        logger.error("Error While trying to connect Prisma MysqlDB!!");
        logger.error(err);
        throw new Error("DBConnect Error:", err)
    }
}