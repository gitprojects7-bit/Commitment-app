/**
 * Component: Bar
 * Progress bar that is empty at 0%.
 */

/** Progress bar that is empty at 0%. */
export const Bar = ({ value }: { value: number | string }) => (
  <div className="track" role="progressbar" aria-valuenow={Number(value)}>
    <i style={{ width: `${Math.min(100, Math.max(0, Number(value)))}%` }} />
  </div>
);
