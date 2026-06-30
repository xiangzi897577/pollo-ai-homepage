import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
};

export function ScrollReveal({ children }: ScrollRevealProps) {
  return <div className="scroll-reveal">{children}</div>;
}
