/**
 * File: Options
 * Choices for dropdowns and chips.
 */

/** Days covered by each audit date filter (0 = today). */
export const AUDIT_AGE_LIMIT: Record<string, number> = {
  Today: 0,
  "Last 7 days": 7,
  "Last 30 days": 30,
};

/** All dropdown and chip option lists. */
export const OPTIONS = {
  growthMode: ["Monthly", "Yearly"],
  period: ["month", "year"],
  userStatus: ["Active", "Expiring Soon", "Expired"],
  userAction: ["View Details", "Edit User", "Disable User"],
  plan: ["Trial", "Premium"],
  followUp: ["All", "Open", "Due Today", "Overdue", "Completed"],
  channel: ["In-app", "SMS", "Email"],
  ticketPriority: ["Urgent", "High", "Medium", "Low"],
  ticketStatus: ["Open", "In Progress", "Resolved", "Waiting"],
  adminRole: ["Owner", "Operations", "Billing", "Support"],
  auditModule: ["Users", "Access", "Configuration", "Notifications", "Billing"],
  auditDate: Object.keys(AUDIT_AGE_LIMIT),
  trialDuration: ["7 days", "14 days", "30 days"],
  graceDuration: ["3 days", "7 days", "14 days"],
  attachmentSize: ["5 MB", "10 MB", "25 MB", "50 MB"],
  reminderLead: ["15 minutes", "30 minutes", "1 hour", "2 hours"],
  quietHours: ["10:00 PM – 8:00 AM", "9:00 PM – 7:00 AM", "No quiet hours"],
  fileType: ["PDF", "DOCX", "PNG", "JPG"],
};

/** Labels of the Business Snapshot period dropdown. */
export const PERIOD_LABELS: Record<string, string> = {
  month: "Month",
  year: "Year",
};
