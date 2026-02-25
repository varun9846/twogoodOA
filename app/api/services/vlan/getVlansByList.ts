// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { excludeFields, excludeFieldsFromArray } from "@/app/core/utils/utils";

export async function getVlansByList(vlanList: string[]) {
  if (!vlanList || vlanList.length === 0) {
    throw new Error("vlanList must be provided.");
  }

  try {
    // Fetch VLANs from DB
    const vlans = await db.vlan.findMany({
      where: {
        vlan: {
          in: vlanList
        }
      }
    });

    // Sanitize sensitive fields
    return vlans;
  } finally {
    await db.$disconnect();
  }
}

