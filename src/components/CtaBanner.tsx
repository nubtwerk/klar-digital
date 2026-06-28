import Link from "next/link";
import Container from "./Container";
import { Button } from "@/components/ui/button";

interface CtaBannerProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
}

export default function CtaBanner({
  title,
  description,
  primaryLabel,
  primaryHref,
}: CtaBannerProps) {
  return (
    <section className="section-pad bg-brand-navy">
      <Container>
        <div className="editorial-grid items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4 text-slate-400">Neste steg</p>
            <h2 className="display-lg text-white">{title}</h2>
            <p className="prose-width mt-4 text-lg text-slate-300">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button
              asChild
              size="lg"
              className="min-h-11 bg-white px-8 text-brand-navy hover:bg-slate-100"
            >
              <Link href={primaryHref}>{primaryLabel}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
