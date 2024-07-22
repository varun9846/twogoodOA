import NextAuth, { DefaultSession } from "next-auth";
import { Role } from "@prisma/client";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/app/db/prisma/mysql";
import authConfig from "@/auth.config";


export type ExtendedUser = DefaultSession["user"] & {
    role: Role
};

declare module "next-auth" {
    interface Session {
        user: ExtendedUser
    }
}

export const {
    handlers: { GET, POST },
    auth,
    signIn,
    signOut
} = NextAuth({
    callbacks: {
        async session({ token, session, user }) {
            if (session.user && token.user) {
                const user: any = token.user;
                session.user.id = user.id;
                session.user.role = user.role as Role;
            }

            return session;
        },
        async jwt({token, user}) {
            if (user) {
                token.user = user;
            }
            return token;
        }
    },
    adapter: PrismaAdapter(db),
    session: { strategy: "jwt" },
    ...authConfig
});