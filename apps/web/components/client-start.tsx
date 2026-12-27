"use client";

import { Suspense, use, type ReactNode } from "react";
import { browser } from "react-dom";
import { Brand } from "./brand";
import { PageTitle } from "./page-title";

// These controls rely on browser handlers. Before hydration, the form would
// submit natively and workspace buttons could silently discard the first click.
function Interactive({ children }: { children: ReactNode }) {
  use(browser());
  return children;
}

export function ClientStart({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main className="center">
          <PageTitle />
          <section className="auth startup">
            <div role="heading" aria-level={1}>
              <Brand />
            </div>
            <p role="status">Loading…</p>
            <noscript>Enable JavaScript and reload this page to continue.</noscript>
          </section>
        </main>
      }
    >
      <Interactive>{children}</Interactive>
    </Suspense>
  );
}
