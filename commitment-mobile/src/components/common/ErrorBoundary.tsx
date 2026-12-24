/**
 * Component: ErrorBoundary
 * Catches unexpected screen errors so the app never shows a blank page.
 */

import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

/** Shows a simple message with a reload button if any child screen crashes. */
export class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  /** Marks the boundary as failed when a child throws. */
  static getDerivedStateFromError() {
    return { failed: true };
  }

  /** Logs the error. TODO: send it to the error monitoring tool in use. */
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  /** Renders the children, or the fallback message after a crash. */
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeContent: "center",
          gap: 12,
          textAlign: "center",
          padding: 24,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ fontSize: 20, margin: 0 }}>Something went wrong</h1>
        <p style={{ margin: 0 }}>Please reload the app and try again.</p>
        <button onClick={() => window.location.reload()}>Reload</button>
      </div>
    );
  }
}
