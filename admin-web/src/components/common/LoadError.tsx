/**
 * Component: LoadError
 * Message with a retry button, shown when a page cannot load its data.
 */

/** Shows the failure message and calls onRetry when the user taps Retry. */
export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert">
      <p>Could not load this page.</p>
      <button type="button" className="btn" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
