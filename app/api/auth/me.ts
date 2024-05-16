// import { NextApiRequest, NextApiResponse } from "next";
// import jwt from "jsonwebtoken";
// import { PrismaClient } from "@prisma/client";
// import { getToken } from "next-auth/jwt";

// const prisma = new PrismaClient();

// export default async function GET(req: NextApiRequest, res: NextApiResponse) {
//   const token = await getToken({ req: req });
//   //   const bearerToken = req.headers["authorization"] as string;
//   //   const token = bearerToken.split(" ")[1];

//   const payload = jwt.decode(token) as { email: string };

//   if (!payload.email) {
//     return res.status(401).json({
//       errorMessage: "Unauthorized request",
//     });
//   }

//   const user = await prisma.user.findUnique({
//     where: {
//       email: payload.email,
//     },
//     select: {
//       id: true,
//       name: true,
//       email: true,
//       role: true,
//       // vlan: true,
//     },
//   });

//   if (!user) {
//     return res.status(401).json({
//       errorMessage: "User not found",
//     });
//   }

//   return res.json({
//     id: user.id,
//     name: user.name,
//     // phone: user.phone,
//     role: user.role,
//     // vlan: user.vlan || null,
//   });
// }
