import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";

async function getAccountsFromVSG(
  reqBody: any,
  site: any
): Promise<GetAllResponse | null> {
  try {
    const res = await callVSG(VSGApis.account_get_all, site, reqBody);

    if (res) {
      const parsedRes: GetAllResponse = parser(res);
      return parsedRes;
    } else {
      return { records: [], count: 0 } as any;
    }
  } catch (error) {
    console.error("Error in getAccountsFromVSG:", error);
    return null;
  }
}

export default getAccountsFromVSG;
