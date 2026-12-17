import { Link } from "@tanstack/react-router";
import { ChartLine, House, List, Play, Settings, type LucideIcon } from "lucide-react";

type NavItem = {
  to: "/" | "/practice" | "/bank" | "/progress" | "/settings";
  label: string;
  icon: LucideIcon;
};

// The main sections (docs/USER-FLOWS.md#1-app-map). Each icon has a visible text label under it.
const items: NavItem[] = [
  { to: "/", label: "Home", icon: House },
  { to: "/practice", label: "Practice", icon: Play },
  { to: "/bank", label: "Bank", icon: List },
  { to: "/progress", label: "Progress", icon: ChartLine },
  { to: "/settings", label: "Settings", icon: Settings },
];

/** The 64 px icon rail on the left (docs/DESIGN.md#2-window-and-layout). The current page is marked in ink. */
export function NavRail() {
  return (
    <nav aria-label="Main" className="flex w-16 shrink-0 flex-col border-r border-line bg-surface">
      <ul className="m-0 flex list-none flex-col gap-1 p-1">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <Link
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex flex-col items-center gap-1 rounded-md py-2 text-xs text-ink-muted no-underline transition-colors duration-150 ease-out hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:font-semibold aria-[current=page]:text-ink"
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
