import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionVariant = "white" | "gray" | "navy";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  children: ReactNode;
  className?: string;
  id?: string;
}

const variantStyles: Record<SectionVariant, string> = {
  white: "bg-background",
  gray: "bg-muted",
  navy: "bg-brand-navy text-white",
};

export default function Section({
  variant = "white",
  children,
  className = "",
  id,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full py-16 md:py-20 lg:py-24",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
