import { NextResponse } from 'next/server';
import NextAuth from "next-auth";
import authConfig from "./auth.config";
import {
    DEFAULT_LOGIN_REDIRECT,
    apiAuthPrefix,
    authRoutes,
    publicRoutes
} from "@/routes";
import { HttpStatusCode } from 'axios';

const { auth } = NextAuth(authConfig);


export default auth((req) => {
    
    const { nextUrl } = req;
    console.log({auth:  req.auth});
    const isLoggedIn = !!req.auth;

    const isApiRoute = nextUrl.pathname.slice(0,4) == "/api";
    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
    const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
    const isAuthRoute = authRoutes.includes(nextUrl.pathname);

    console.log(`Middleware: `,{ isApiAuthRoute, isPublicRoute, isAuthRoute, isLoggedIn });

    if (isApiRoute && isApiAuthRoute) {
        return NextResponse.next();
    }

    if (isAuthRoute) {
        if (isLoggedIn) {
            return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
        }
        return NextResponse.next();
    }

    if (!isLoggedIn && !isPublicRoute) {
        
        if (isApiRoute) {
            return NextResponse.json(
                {
                    statusCode: HttpStatusCode.Unauthorized,
                    error: false,
                    message: "Unauthorized access"
                }, 
                { status: HttpStatusCode.Unauthorized }
            );
        }  else {
            return NextResponse.redirect(new URL("/login", nextUrl));
        }
    }

    return NextResponse.next();

});

export const config = {
    matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)']
}