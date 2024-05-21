import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
// import bcrypt from "bcrypt";

export default { 
    providers: [
        Credentials({
            async authorize(credentials) {
                
                const fields = LoginSchema.safeParse(credentials);
                if (fields.success) {
                    
                    const {email, password} = fields.data;
                    const user = await db.user.findUnique({ where: { email } });
                    if (!user || !user.password) return null;
                    // const isPasswordMatched = await bcrypt.compare(
                    //     password,
                    //     user.password
                    // );

                    // if (isPasswordMatched) return user;
                    console.log(user);
                    return user;
                } 
                return null;

            }
        })
    ]
} satisfies NextAuthConfig