import type { ReactNode } from "react";

export function Brand({ children }: { children?: ReactNode }) {
  return (
    <div className="brand">
      <span className="mark" aria-hidden />
      <span className="brand-name">
        Lightforge <span>Project OS</span>
      </span>
      {children}
    </div>
  );
}
