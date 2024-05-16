import { z } from "zod";

const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1, "Enter Password")
});

type LoginFormType = z.infer<typeof LoginSchema>;

export {
    LoginSchema
}

export type {
    LoginFormType
}