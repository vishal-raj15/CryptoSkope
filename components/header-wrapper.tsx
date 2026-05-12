"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";

export function HeaderWrapper() {
  const pathname = usePathname();

  // Hide the global header on the login page
  if (pathname === "/login") {
    return null;
  }

  return <Header />;
}
