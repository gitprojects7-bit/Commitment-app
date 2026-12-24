/**
 * Component: Steps
 * Progress steps for signup and password reset.
 */



/** Progress steps for signup and password reset. */
export const Steps = ({ n }: { n: number }) => (
  <div className="steps" aria-label={`Step ${n} of 3`}>
    {[1, 2, 3].map((i) => (
      <i key={i} className={i <= n ? "on" : ""} />
    ))}
  </div>
);
