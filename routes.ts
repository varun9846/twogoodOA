/**
 * Public Routes Array
 * Routes that does not require authentication
 * @type {string[]}
 */
export const publicRoutes = [
  "/api/initialize",
  "/api/asp/sessions/sync",
  "/api/reports/sms/byVlan",
  "/api/reports/sms/CountsByVlan",
  "/api/reports/htmlToPdf",
  "/wifi/exports",
  "/api/cp/findByVlan"
];

/**
 * Pages that are used in authentication
 * These routes will redirect user if logged in users to Dashboard.
 * @type {string[]}
 */
export const authRoutes = ["/login", "/api/authenticate"];

/**
 * The Prefix of API Auth routes
 * Routes that start with this prefix are used for API Authentication.
 * @type {string}
 */

export const apiAuthPrefix = "/api/auth";

// For Production
//export const DEFAULT_LOGIN_REDIRECT = "https://212.72.29.67:85/login";
//export const DEFAULT_LOGIN_REDIRECT = "https://212.72.29.75:3222/login";
//export const DEFAULT_LOGOUT_REDIRECT = "https://212.72.29.75:3222";

// For Dev
export const DEFAULT_LOGIN_REDIRECT = "http://localhost:3000/login";
export const DEFAULT_LOGOUT_REDIRECT = "http://localhost:3000";
