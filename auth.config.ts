import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
var bcrypt = require('bcryptjs');

export default { 
    providers: [
        Credentials({
            async authorize(credentials) {
                
                const fields = LoginSchema.safeParse(credentials);
                if (fields.success) {
                    
                    const {email, password} = fields.data;
                    const user = await db.user.findUnique({
                        where: { email }
                        // include: {
                        //     vlans: true
                        // }
                    });
                    if (!user || !user.password) return null;
                    const isPasswordMatched = await bcrypt.compareSync(
                        password,
                        user.password
                    );
                    if (isPasswordMatched) {
                        return user;   
                    }
                    
                } 
                return null;

            }
        })
    ]
} satisfies NextAuthConfig