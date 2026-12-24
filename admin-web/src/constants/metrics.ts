/**
 * File: Metrics
 * Metric card definitions for all pages.
 */

import type { MetricDef, Stats } from "../types/common.types";

/** Creates a note that reads "<key>Change" from the stats. */
function changeNote(key: string): (stats: Stats) => string {
  return (stats) => stats[`${key}Change`] ?? "—";
}

/** Cards per page. Each key matches a field in the stats response. */
export const METRICS: Record<string, MetricDef[]> = {
  dashboardTop: [
    { key: "totalUsers", label: "Total Users", icon: "people", tone: "blue", note: "↗ —" },
    { key: "activeUsers", label: "Active Users", icon: "person", tone: "green", note: "↗ —" },
    { key: "trialUsers", label: "Trial Users", icon: "schedule", tone: "orange", note: "↗ —" },
    { key: "paidUsers", label: "Paid Users", icon: "workspace_premium", tone: "purple", note: "↗ —" },
  ],
  dashboardToday: [
    { key: "todayCreated", label: "Created", icon: "calendar_month", tone: "blue" },
    { key: "todayCompleted", label: "Completed", icon: "check", tone: "green" },
    { key: "todayLate", label: "Late", icon: "schedule", tone: "orange" },
    { key: "todayMissed", label: "Missed", icon: "priority_high", tone: "red" },
    { key: "todayCancelled", label: "Cancelled", icon: "close", tone: "purple" },
    { key: "todayRescheduled", label: "Rescheduled", icon: "update", tone: "purple" },
  ],
  dashboardAlerts: [
    { key: "popupDelivered", label: "Popup Delivered", tone: "blue" },
    { key: "notificationDelivered", label: "Notification Delivered", tone: "green" },
    { key: "failedDelivery", label: "Failed Delivery", tone: "red" },
  ],
  dashboardSnapshot: [
    { key: "New", label: "New", icon: "add", tone: "blue" },
    { key: "Cancel", label: "Cancel", icon: "remove", tone: "red" },
    { key: "Revenue", label: "Revenue", icon: "currency_rupee", tone: "green" },
    { key: "NetGrowth", label: "Net Growth", icon: "trending_up", tone: "purple" },
  ],
  location: [
    { key: "totalDistance", label: "Total Distance", icon: "route", tone: "blue", empty: "0 km" },
    { key: "averageDistance", label: "Average Distance", icon: "straighten", tone: "purple", empty: "0 km" },
    { key: "averageTravel", label: "Average Travel", icon: "directions_car", tone: "green", empty: "0 min" },
    { key: "leaveByAlerts", label: "Leave By Alerts", icon: "alarm_on", tone: "orange", empty: "0 alerts" },
  ],
  notificationHealth: [
    { key: "sent", label: "Sent", icon: "send", tone: "blue" },
    { key: "delivered", label: "Delivered", icon: "mark_email_read", tone: "green" },
    { key: "failed", label: "Failed", icon: "error_outline", tone: "red" },
    { key: "pending", label: "Pending", icon: "schedule", tone: "orange" },
  ],
  subscriptionPayments: [
    { key: "paymentCancelled", label: "Payment Cancelled", icon: "cancel", tone: "orange", note: "Payment events" },
    { key: "paymentFailed", label: "Payment Failed", icon: "error_outline", tone: "red", note: "Payment events" },
  ],
  support: [
    { key: "open", label: "Open", icon: "markunread_mailbox", tone: "blue", note: changeNote("open") },
    { key: "newToday", label: "New Today", icon: "fiber_new", tone: "purple", note: changeNote("newToday") },
    { key: "waiting", label: "Waiting", icon: "hourglass_top", tone: "orange", note: changeNote("waiting") },
    { key: "resolved", label: "Resolved", icon: "task_alt", tone: "green", note: changeNote("resolved") },
  ],
  security: [
    { key: "failedLogins", label: "Failed Logins", icon: "lock", tone: "red", note: "Last 24 hours" },
    {
      key: "activeSessions",
      label: "Active Sessions",
      icon: "devices",
      tone: "blue",
      note: (stats) => `Across ${stats.sessionAdmins ?? "0"} admins`,
    },
    {
      key: "adminUsers",
      label: "Admin Users",
      icon: "admin_panel_settings",
      tone: "green",
      note: (stats) => `${stats.enabledAdmins ?? "0"} enabled`,
    },
    { key: "suspicious", label: "Suspicious", icon: "warning_amber", tone: "orange", note: "Flagged this week" },
  ],
};
