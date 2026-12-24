/**
 * Component: Brand
 * App name and logo on the login screens.
 */

import { Icon } from "../common/Icon";

/** App name and logo on the login screens. */
export const Brand = () => (
  <>
    <div className="logo">
      <Icon n="check_circle" />
    </div>
    <div className="brand-wrap">
      <h1 className="brand">COMMITMENT APP</h1>
      <p className="lead">Sign in to continue</p>
    </div>
  </>
);
