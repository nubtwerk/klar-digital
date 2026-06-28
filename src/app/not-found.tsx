import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-brand-navy">
        Siden ble ikke funnet
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Siden du leter etter finnes ikke, eller har blitt flyttet.
      </p>
      <Button asChild size="lg" className="mt-8 min-h-11">
        <Link href="/">Gå til forsiden</Link>
      </Button>
    </div>
  );
}
