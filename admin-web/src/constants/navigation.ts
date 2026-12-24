/**
 * File: Navigation
 * Sidebar entries and page titles.
 */

/** Sidebar entries as [page title, icon name]. */
export const NAV = [
  ["Dashboard", "dashboard"],
  ["Users", "people"],
  ["Location & Maps", "location_on"],
  ["Follow-ups", "notifications_active"],
  ["Notifications", "notifications_none"],
  ["Subscription", "card_membership"],
  ["Support Analytics", "support_agent"],
  ["Reports", "description"],
  ["Configuration", "settings"],
  ["Admin Management", "admin_panel_settings"],
  ["Audit Logs", "history"],
  ["Security", "security"],
] as const;
/** Name of any page. */
export type Page = (typeof NAV)[number][0];

/** Header title and subtitle of each page. */
export const TITLES: Record<Page, [string, string]> = {
  Dashboard: ["Dashboard", "Overview of your Commitment App"],
  Users: ["Users", "Manage and monitor application users"],
  "Location & Maps": ["Location & Maps", "User distribution by city"],
  "Follow-ups": ["Follow Ups", "Track and manage follow-up commitments"],
  Notifications: ["Notifications", "Notification delivery monitoring"],
  Subscription: ["Subscription", "Plans, trials and billing status"],
  "Support Analytics": ["Support Analytics", "Customer support operations"],
  Reports: ["Reports", "Generate operational and business reports"],
  Configuration: ["System Configuration", "Product-wide configuration"],
  "Admin Management": ["Admin Management", "Roles and permissions"],
  "Audit Logs": ["Audit Logs", "Administrative activity history"],
  Security: ["Security", "Admin access and security monitoring"],
};

/** URL path of each page. */
export const PATHS: Record<Page, string> = {
  Dashboard: "/dashboard",
  Users: "/users",
  "Location & Maps": "/location-maps",
  "Follow-ups": "/follow-ups",
  Notifications: "/notifications",
  Subscription: "/subscription",
  "Support Analytics": "/support-analytics",
  Reports: "/reports",
  Configuration: "/configuration",
  "Admin Management": "/admin-management",
  "Audit Logs": "/audit-logs",
  Security: "/security",
};

/** Finds the page that belongs to a URL path. */
export const PAGE_FOR_PATH = Object.fromEntries(
  Object.entries(PATHS).map(([page, path]) => [path, page]),
) as Record<string, Page | undefined>;
