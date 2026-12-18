"use client";

import { useEffect, useState } from "react";

/** Year baked in at build time, refreshed in the browser so it never goes stale between builds. */
export function CopyrightYear() {
  const [year, setYear] = useState(process.env.NEXT_PUBLIC_BUILD_YEAR ?? "");
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return <>{year}</>;
}
