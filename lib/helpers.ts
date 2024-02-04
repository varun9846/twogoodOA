import prisma from "@/prisma/client"

export const connectToDB = async () => {
    try {
        
        await prisma.$connect()
    } catch (err: any) {
        throw new Error("DBConnect Error:", err)
    }
}