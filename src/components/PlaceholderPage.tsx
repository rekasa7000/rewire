import type { ReactNode } from "react";

type PlaceholderPageProps = {
  title: string;
  children: ReactNode;
};

/** A screen that is not built yet: its title and one plain sentence about what will be here. */
export function PlaceholderPage({ title, children }: PlaceholderPageProps) {
  return (
    <section aria-labelledby="page-title" className="flex flex-col gap-3">
      <p className="font-mono text-xs tracking-widest text-ink-muted uppercase">Not built yet</p>
      <h1 id="page-title" className="text-xl font-semibold">
        {title}
      </h1>
      <p className="max-w-prose text-base text-ink-muted">{children}</p>
    </section>
  );
}
