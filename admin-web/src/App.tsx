/**
 * File: App
 * Root of the app. Shows the Login page first, then the admin workspace after sign in.
 */

import { useEffect, useState } from "react";
import { Shell } from "./layouts/Shell";
import { Login } from "./pages/Login/Login";
import {
  hasAccessToken,
  setAccessToken,
  setUnauthorizedHandler,
} from "./services/http";
import "./App.css";

/** Switches between the login screen and the main layout. A saved session is restored after a reload. */
export default function App() {
  const [signedIn, setSignedIn] = useState(hasAccessToken);

  useEffect(() => {
    setUnauthorizedHandler(() => setSignedIn(false));
    return () => setUnauthorizedHandler(null);
  }, []);

  /** Clears the saved session and returns to the login screen. */
  function logout() {
    setAccessToken(null);
    setSignedIn(false);
  }

  return signedIn ? (
    <Shell onLogout={logout} />
  ) : (
    <Login onSuccess={() => setSignedIn(true)} />
  );
}
