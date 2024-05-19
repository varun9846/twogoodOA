/**
 * Public Routes Array
 * Routes that does not require authentication
 * @type {string[]}
 */
export const publicRoutes = [
    "/plans"
];

/**
 * Pages that are used in authentication
 * These routes will redirect user if logged in users to Dashboard.
 * @type {string[]}
 */
export const authRoutes = [
    "/login",
    "/api/authenticate"
];


/**
 * The Prefix of API Auth routes
 * Routes that start with this prefix are used for API Authentication.
 * @type {string}
 */

export const apiAuthPrefix = "/api/auth";

export const DEFAULT_LOGIN_REDIRECT = "/";