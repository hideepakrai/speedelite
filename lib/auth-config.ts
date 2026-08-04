export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@speedelite.com";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@123";
export const AUTH_SECRET = process.env.AUTH_SECRET || "change-this-secret";
export const SESSION_COOKIE = "admin_session";
export const OPERATOR_ROLES = [
  "admin",
  "staff",
  "business_admin",
  "tenant_admin",
] as const;
export type OperatorRole = (typeof OPERATOR_ROLES)[number];
