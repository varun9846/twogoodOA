import {db} from "@/app/db/prisma/mysql";

// Fetch VLAN data
export const getVlanNames = async () => {
    // Assuming the vlan table has fields `vlan` and `vlanName`
    const vlanData = await db.vlan.findMany({
      select: {
        vlan: true,    // VLAN identifier
        vlanName: true // VLAN name
      }
    });
  
    // Create a map of vlan to vlanName for quick look-up
    const vlanMap = vlanData.reduce((map, vlan) => {
      map[vlan.vlan] = vlan.vlanName;
      return map;
    }, {});
  
    return vlanMap;
  };