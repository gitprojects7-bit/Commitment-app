/**
 * File: Page registry
 * Connects sidebar entries to page components.
 */

import type { ComponentType } from "react";
import type { Page } from "../constants/navigation";
import { AdminManagement } from "./AdminManagement/AdminManagement";
import { AuditLogs } from "./AuditLogs/AuditLogs";
import { Configuration } from "./Configuration/Configuration";
import { Dashboard } from "./Dashboard/Dashboard";
import { FollowUps } from "./FollowUps/FollowUps";
import { Locations } from "./Locations/Locations";
import { Notifications } from "./Notifications/Notifications";
import { Reports } from "./Reports/Reports";
import { Security } from "./Security/Security";
import { Subscription } from "./Subscription/Subscription";
import { Support } from "./Support/Support";
import { Users } from "./Users/Users";

/** Page component for each sidebar title. */
export const PAGES: Record<Page, ComponentType> = {
  Dashboard,
  Users,
  "Location & Maps": Locations,
  "Follow-ups": FollowUps,
  Notifications,
  Subscription,
  "Support Analytics": Support,
  Reports,
  Configuration,
  "Admin Management": AdminManagement,
  "Audit Logs": AuditLogs,
  Security,
};
