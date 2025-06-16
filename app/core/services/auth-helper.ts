import { auth } from "@/auth"; // or your custom auth function

export class AuthHelper {
    static async getUserOrThrow() {
        const session = await auth();
        if (!session || !session.user) {
            throw new AuthError("Unauthorized", 401);
        }
        return session.user;
    }

    static async ensureAdmin() {
        const user = await this.getUserOrThrow();
        if (user.role !== "admin") {
            throw new AuthError("Admin access required", 403);
        }
        return user;
    }

    // You can add more role checks here as needed
}

export class AuthError extends Error {
    status: number;
    constructor(message: string, status: number = 401) {
        super(message);
        this.name = "AuthError";
        this.status = status;
    }
}
