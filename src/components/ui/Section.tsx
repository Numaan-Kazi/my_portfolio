import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  blob?: "left" | "right";
  children: ReactNode;
  className?: string;
}

export default function Section({
  id,
  title,
  subtitle,
  blob = "left",
  children,
  className,
}: SectionProps) {
  const side = blob === "left" ? "-left-32" : "-right-32";

  return (
    <section
      id={id}
      className={`relative scroll-mt-16 overflow-hidden py-24 ${className}`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute top-20 -z-10 h-80 w-80 rounded-full bg-gradient-to-br from-accent/20 to-accent2/20 blur-3xl ${side} `}
      />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <h2 className="gradient-text text-3xl font-extrabold sm:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-muted">{subtitle}</p>
          )}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
