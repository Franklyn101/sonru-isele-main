"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** The public menu and footer, left out of the admin dashboard. */
export function SiteChrome({ children }: { children: ReactNode }) {
  if (usePathname().startsWith("/admin")) return children;
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
