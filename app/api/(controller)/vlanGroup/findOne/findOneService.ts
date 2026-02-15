import { connectMysql, db } from "@/app/db/prisma/mysql";

type FindOneVlanGroupOptions = {
  includeVlans?: boolean;
  includePlans?: boolean;
};

async function findOneVlanGroup(
  id: string,
  options: FindOneVlanGroupOptions = {}
) {
  const { includeVlans = false, includePlans = false } = options;

  const result = await db.vlanGroup.findUnique({
    where: {
      id
    },
    include: includeVlans
      ? {
          vlans: includePlans
            ? {
                include: {
                  plans: true
                }
              }
            : true
        }
      : undefined
  });

  // if (!result || !result[0]) new StopError(`No vlanGroup found with ID ${id}`);

  return result;
}

export default findOneVlanGroup;
