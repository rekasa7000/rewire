// vitest-axe 0.1 augments the old `Vi` namespace, which Vitest 5 ignores. Declare its matcher here.
import "vitest";

declare module "vitest" {
  interface Matchers<T = unknown> {
    toHaveNoViolations(): T;
  }
}
