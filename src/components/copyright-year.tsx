"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Current year on the client; the build year during prerender. */
export function CopyrightYear() {
  const year = useSyncExternalStore(
    noop,
    () => String(new Date().getFullYear()),
    () => process.env.NEXT_PUBLIC_BUILD_YEAR ?? "",
  );
  return <>{year}</>;
}
