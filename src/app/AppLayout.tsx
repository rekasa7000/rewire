import { Outlet } from "@tanstack/react-router";
import { NavRail } from "./NavRail";

/** Nav rail on the left, then a scrolling content area with a centered column (max 960 px). */
export function AppLayout() {
  return (
    <div className="flex h-screen bg-paper text-ink">
      <NavRail />
      <main className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-240 px-8 py-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
