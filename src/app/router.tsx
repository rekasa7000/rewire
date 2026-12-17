import { createMemoryHistory, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { BankPage } from "@/features/bank/BankPage";
import { HomePage } from "@/features/home/HomePage";
import { PracticePage } from "@/features/practice/PracticePage";
import { ProgressPage } from "@/features/progress/ProgressPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { AppLayout } from "./AppLayout";

const rootRoute = createRootRoute({ component: AppLayout });

const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/practice", component: PracticePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/bank", component: BankPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/progress", component: ProgressPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/settings", component: SettingsPage }),
]);

/** A desktop app has no URL bar, so routes live in memory (docs/ARCHITECTURE.md#2-stack). */
export function createAppRouter(initialPath = "/") {
  return createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createAppRouter>;
  }
}
