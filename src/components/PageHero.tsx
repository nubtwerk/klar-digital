import { type ReactNode } from "react";
import Container from "./Container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  children?: ReactNode;
  className?: string;
}

export default function PageHero({
  title,
  description,
  eyebrow,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-brand-navy-light bg-brand-navy pt-28 pb-16 lg:pt-36 lg:pb-20",
        className
      )}
    >
      <Container>
        <div className="max-w-3xl fade-in">
          {eyebrow && (
            <p className="eyebrow mb-4 text-slate-400">{eyebrow}</p>
          )}
          <h1 className="display-xl text-white">{title}</h1>
          {description && (
            <p className="prose-width mt-6 text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
