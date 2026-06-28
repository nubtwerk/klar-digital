import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export default function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-baseline gap-0.5 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm",
        className
      )}
    >
      <span
        className={cn("font-bold", inverted ? "text-white" : "text-brand-navy")}
      >
        Klar
      </span>
      <span
        className={cn(
          "font-medium",
          inverted ? "text-blue-300" : "text-primary"
        )}
      >
        Digital
      </span>
    </Link>
  );
}
