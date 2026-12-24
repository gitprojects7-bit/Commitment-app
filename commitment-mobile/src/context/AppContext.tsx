/**
 * File: App context
 * Shared app state and navigation.
 */

import {
  createContext,
  useContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { UserProfile, Commitment } from "../types/app.types";

/** Screen navigation actions. */
export interface Nav {
  push: (node: ReactNode) => Promise<unknown>;
  pop: (result?: unknown) => void;
  reset: (node: ReactNode) => void;
  root: () => void;
}
/** One screen in the stack. */
export interface Entry {
  id: number;
  node: ReactNode;
  done: (r?: unknown) => void;
}
/** Everything shared through the context. */
export interface Ctx {
  nav: Nav;
  tab: number;
  setTab: (t: number) => void;
  user: UserProfile | null;
  setUser: (u: UserProfile | null) => void;
  items: Commitment[];
  setItems: Dispatch<SetStateAction<Commitment[]>>;
  dark: boolean;
  setDark: (d: boolean) => void;
  tone: string;
  setTone: (t: string) => void;
  toast: (m: string) => void;
  run: (fn: () => Promise<void>) => Promise<boolean>;
  busy: boolean;
  session: <T>(call: () => Promise<T>, fallback: T) => Promise<T>;
}
/** The React context. */
export const AppCtx = createContext<Ctx | null>(null);
/** Reads the app context. */
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("Missing provider");
  return c;
};
