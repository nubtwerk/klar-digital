import { type ReactNode } from "react";
import Container from "./Container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export default function PageHero({
  title,
  description,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "hero-gradient hero-grid relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.15),transparent_60%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
