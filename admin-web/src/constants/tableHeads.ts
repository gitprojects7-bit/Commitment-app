/**
 * File: Table headings
 * Column headings and role permissions.
 */

/** Headings of every table and PDF export. */
export const TABLE_HEADS = {
  users: [
    "USER",
    "COMMITMENTS",
    "PLAN",
    "TYPE",
    "STATUS",
    "PLAN RENEWAL DATE",
    "",
  ],
  usersExport: ["Name", "Email", "Commitments", "Plan", "Status", "Renewal"],
  cities: ["City", "Users"],
  followUps: ["Follow Up", "User", "Original Commitment", "Due"],
  deliveries: ["Time", "User", "Alert", "Channel", "Status"],
  subscription: [
    "User",
    "Plan",
    "Type",
    "Plan Active Date",
    "Plan Renewal Date",
    "Status",
  ],
  tickets: ["Ticket", "User", "Issue", "Priority", "Assigned", "Status"],
  admins: ["Admin", "Email", "Role", "Last Login", "Status", "Actions"],
  permissions: ["Module", "View", "Create", "Edit", "Delete"],
  audit: ["Time", "Admin", "Action", "Module", "Record", "Result"],
  security: ["Time", "Admin / Source", "Device", "IP", "Status"],
};

/** Permission matrix shown in Admin Management. Confirm with the backend. */
export const ROLE_PERMISSIONS = [
  ["People", "✓", "✓", "✓", "—"],
  ["Reports", "✓", "✓", "—", "—"],
  ["Security", "✓", "—", "✓", "✓"],
];
