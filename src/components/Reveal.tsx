import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  rootMargin?: string;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <div
      className={`reveal is-visible ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
