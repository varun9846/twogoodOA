// import NextAuth, { AuthOptions } from "next-auth";
// import { PrismaAdapter } from "@next-auth/prisma-adapter";
// import GithubProvider from "next-auth/providers/github";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { NextResponse } from "next/server";
// import prisma from "@/prisma/client";
// import bcrypt from "bcrypt";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
//   role: string;
//   updatedAt: string;
//   createdAt: string;
// }
// export const authOptions: AuthOptions = {
//   adapter: PrismaAdapter(prisma),
//   session: {
//     strategy: "jwt",
//   },
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: <any>{ label: "Email", type: "email", placeholder: "Email" },
//         password: <any>{
//           label: "Password",
//           type: "password",
//           placeholder: "Passowrd",
//         },
//       },
//       authorize: async (credentials, req) => {
//         console.log("Credentials: -------- - - - - - ---- ---",credentials);
//         if (!credentials || !credentials.email || !credentials.password)
//           return null;
  
//         let user = await prisma.user.findUnique({
//           where: {
//               email: credentials.email,
//           },
//         });
//         // const user = {
//         // 		id:123,
//         // 		name: "user1",
//         // 		email: "user@gmail.com",
//         // 		password: "pass",
//         // 		role: "Admin",
//         // 		updatedAt: "",
//         // 		createdAt: ""
//         // }
// 	      console.log("User", user);
//         if (!user) return null;
//         const passwordsMatch = await bcrypt.compare(
//           credentials.password,
//           user.password
//         );

//         if (!passwordsMatch) return null;
//         return user as any; // if we dont do this authrize will keep throwing error for the user object details.

//       },
//     }),
//   ],
//   callbacks: {
//     async jwt({ user, token }) {
//       if (user) {
//         token.user = { ...user };
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       if (token?.user) {
//         session.user = token.user;
//       }
//       return session;
//     },
//   },
//   pages: {
//     signIn: '/auth/signin'
//   }
// };

// export default authOptions;
