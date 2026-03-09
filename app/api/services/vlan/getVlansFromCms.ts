import { connectMysql, db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";

export async function getVlansFromCms(take: number, cursor?: string) {
  try {
    await connectMysql();

    return await db.vlan.findMany({
      take,
      ...(cursor
        ? { cursor: { id: cursor }, skip: 1 } // Use cursor and skip: 1 to fetch records strictly after the last processed VLAN ID.
        : {}),
      orderBy: { id: "asc" }, // CUID string ordering
    });
  } catch (error) {
    throw new StopError("Failed to fetch VLANs from CMS Db");
  }
}