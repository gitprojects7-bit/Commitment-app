/**
 * Service: Native permissions
 * Connects to Android features through Capacitor.
 */

import type { CapacitorBridge, PermKey } from "../../types/app.types";

/** Returns the Capacitor bridge. */
const bridge = () =>
  (window as unknown as { Capacitor?: CapacitorBridge }).Capacitor;
/** True when running as a mobile app. */
export const isNative = () => Boolean(bridge()?.isNativePlatform?.());
/** Calls a native plugin method. */
export const nativeCall = (plugin: string, method: string) => {
  const b = bridge();
  if (!b?.nativePromise) throw new Error("Native bridge unavailable");
  return b.nativePromise(plugin, method, {});
};
/** Checks the battery optimisation exemption. */
export const batteryExempt = async () =>
  (await nativeCall("BatteryOptimization", "isBatteryOptimizationEnabled"))
    .enabled === false;
/** Request function for each permission. */
export const permissions: Record<PermKey, () => Promise<boolean>> = {
  async notification() {
    if (isNative()) {
      let r = await nativeCall("LocalNotifications", "checkPermissions");
      if (r.display !== "granted")
        r = await nativeCall("LocalNotifications", "requestPermissions");
      return r.display === "granted";
    }
    if (!("Notification" in window)) return false;
    if (Notification.permission === "default")
      await Notification.requestPermission();
    return Notification.permission === "granted";
  },
  async location() {
    if (isNative()) {
      const ok = (r: Record<string, unknown>) =>
        r.location === "granted" || r.coarseLocation === "granted";
      let r = await nativeCall("Geolocation", "checkPermissions");
      if (!ok(r)) r = await nativeCall("Geolocation", "requestPermissions");
      return ok(r);
    }
    if (!("geolocation" in navigator)) return false;
    return new Promise<boolean>((done) =>
      navigator.geolocation.getCurrentPosition(
        () => done(true),
        (e) => done(e.code !== e.PERMISSION_DENIED),
        { timeout: 15000 },
      ),
    );
  },
  async battery() {
    if (!isNative()) return true;
    if (await batteryExempt()) return true;
    await nativeCall("BatteryOptimization", "requestIgnoreBatteryOptimization");
    return batteryExempt();
  },
};
