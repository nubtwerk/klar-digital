import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingRowProps {
  name: string;
  price: string;
  summary: string;
  href: string;
  featured?: boolean;
  className?: string;
}

export default function PricingRow({
  name,
  price,
  summary,
  href,
  featured = false,
  className,
}: PricingRowProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group grid gap-4 border-t border-border py-8 transition-colors hover:bg-muted/40 md:grid-cols-[1fr_auto_1.5fr_auto] md:items-center md:gap-8",
        featured && "bg-accent/30 px-4 md:px-6",
        className
      )}
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Pakke
        </p>
        <h3 className="mt-1 text-2xl font-bold text-brand-navy">{name}</h3>
      </div>
      <p className="text-2xl font-bold tabular-nums text-primary md:text-right">
        {price}
      </p>
      <p className="text-base leading-relaxed text-muted-foreground">{summary}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Se detaljer
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
