"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

/**
 * Replaces the old <NavBar /> at the root layout. Owns the sidebar
 * open/closed state and renders the re-themed TopBar + slide-over Sidebar
 * above whatever page content the route tree provides -- it does not wrap
 * or alter page content itself, so every existing route keeps working
 * exactly as it did under the old NavBar.
 */
export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <TopBar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
