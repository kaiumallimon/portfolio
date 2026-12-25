import * as React from "react";

const subscribe = () => () => {};

/** True after hydration, without setState-in-effect. */
export function useMounted() {
  return React.useSyncExternalStore(subscribe, () => true, () => false);
}
