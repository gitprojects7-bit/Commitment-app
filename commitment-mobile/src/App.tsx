/**
 * File: App
 * Root component: app state, screen stack, theme and messages.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { type Entry, type Nav, type Ctx, AppCtx } from "./context/AppContext";
import { Login } from "./pages/Auth/Login";
import { Main } from "./layouts/Main";
import type { UserProfile, Commitment } from "./types/app.types";
import { store } from "./utils/storage";
import {
  UserFacingError,
  ServiceNotConfiguredError,
  backend,
  API_CONFIG,
} from "./services/api/backend";
import { Dock } from "./layouts/Dock";
import { hasAccessToken, setUnauthorizedHandler } from "./services/api/http";
import "./App.css";

/** Root of the app. */
export default function App() {
  const [stack, setStack] = useState<Entry[]>([
    { id: 0, node: <Login />, done: () => undefined },
  ]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [items, setItems] = useState<Commitment[]>([]);
  const [dark, setDarkState] = useState(
    store.get("settings.darkMode") === "true",
  );
  const [tone, setToneState] = useState(
    store.get("settings.notificationTone") ?? "Default",
  );
  const [tab, setTab] = useState(0);
  const [snack, setSnack] = useState("");
  const [busy, setBusy] = useState(false);
  const [restoring, setRestoring] = useState(hasAccessToken);
  const seq = useRef(0),
    result = useRef<unknown>(undefined),
    inFlight = useRef(false),
    timer = useRef(0);
  const stackRef = useRef(stack);
  stackRef.current = stack;
  useEffect(() => {
    const root = document.documentElement;
    const fit = () => {
      if (document.activeElement?.matches("input, textarea")) return;
      root.style.removeProperty("--safe-top");
      root.style.removeProperty("--safe-bottom");
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;visibility:hidden;height:var(--safe-top)";
      document.body.appendChild(probe);
      const top = probe.offsetHeight;
      probe.remove();
      if (top > 0 && window.screen.height - window.innerHeight >= top - 2) {
        root.style.setProperty("--safe-top", "0px");
        root.style.setProperty("--safe-bottom", "0px");
      }
    };
    fit();
    const timers = [300, 1200].map((ms) => window.setTimeout(fit, ms));
    window.addEventListener("resize", fit);
    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", fit);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  const onPop = useCallback((e: PopStateEvent) => {
    const s = stackRef.current;
    const depth = Math.max(0, Number((e.state as { depth?: number })?.depth) || 0);
    if (depth >= s.length - 1) return;
    const removed = s.slice(depth + 1);
    const r = result.current;
    result.current = undefined;
    stackRef.current = s.slice(0, depth + 1);
    setStack(stackRef.current);
    removed.reverse().forEach((x, i) => x.done(i === 0 ? r : undefined));
  }, []);
  useEffect(() => {
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [onPop]);
  const toast = useCallback((m: string) => {
    setSnack(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSnack(""), 3500);
  }, []);
  const nav: Nav = {
    push: (node) =>
      new Promise((done) => {
        history.pushState({ depth: stackRef.current.length }, "");
        stackRef.current = [...stackRef.current, { id: ++seq.current, node, done }];
        setStack(stackRef.current);
      }),
    pop: (r) => {
      if (stackRef.current.length < 2) return;
      result.current = r;
      history.back();
    },
    reset: (node) => {
      const extra = stackRef.current.length - 1;
      stackRef.current = [{ id: ++seq.current, node, done: () => undefined }];
      setStack(stackRef.current);
      if (extra > 0) history.go(-extra);
    },
    root: () => {
      const extra = stackRef.current.length - 1;
      if (extra < 1) return;
      stackRef.current = stackRef.current.slice(0, 1);
      setStack(stackRef.current);
      history.go(-extra);
    },
  };
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setItems([]);
      nav.reset(<Login />);
      toast("Your session has expired. Please sign in again.");
    });
    return () => setUnauthorizedHandler(null);
  }, []);
  useEffect(() => {
    if (!hasAccessToken()) return;
    let active = true;
    backend
      .fetchProfile()
      .then((profile) => {
        if (!active) return;
        setUser(profile);
        nav.reset(<Main />);
      })
      .catch((e) => {
        if (active && !(e instanceof ServiceNotConfiguredError))
          toast("Could not restore your session. Please sign in.");
      })
      .finally(() => {
        if (active) setRestoring(false);
      });
    return () => {
      active = false;
    };
  }, []);
  /** Runs an action with busy state and error messages. */
  const run = async (fn: () => Promise<void>) => {
    if (inFlight.current) return false;
    inFlight.current = true;
    setBusy(true);
    try {
      await fn();
      return true;
    } catch (e) {
      toast(
        e instanceof UserFacingError
          ? e.message
          : "Something went wrong. Please try again.",
      );
      return false;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };
  const session = async <T,>(
    call: () => Promise<T>,
    fallback: T,
  ): Promise<T> => {
    try {
      return await call();
    } catch (e) {
      if (e instanceof ServiceNotConfiguredError) {
        toast("Backend not connected: changes are kept for this session only.");
        return fallback;
      }
      throw e;
    }
  };
  const ctx: Ctx = {
    nav,
    tab,
    setTab,
    user,
    setUser,
    items,
    setItems,
    dark,
    tone,
    toast,
    run,
    busy,
    session,
    setDark: (d) => {
      setDarkState(d);
      store.set("settings.darkMode", String(d));
    },
    setTone: (t) => {
      setToneState(t);
      store.set("settings.notificationTone", t);
      void backend
        .saveReminderSettings({ notificationTone: t })
        .catch(() => undefined);
    },
  };
  return (
    <AppCtx.Provider value={ctx}>
      <div className="app" data-api={API_CONFIG.baseUrl || undefined}>
        <div className="routes">
          {!restoring && stack.map((e, i) => (
            <div key={e.id} className="route" hidden={i < stack.length - 1}>
              {e.node}
            </div>
          ))}
        </div>
        {user && !restoring && <Dock />}
        {snack && (
          <div className="snack" role="status">
            {snack}
          </div>
        )}
      </div>
    </AppCtx.Provider>
  );
}
