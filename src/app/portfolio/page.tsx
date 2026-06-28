import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio — Klar Digital",
  description:
    "Se våre tidligere prosjekter og hva vi kan gjøre for din bedrift.",
};

const projects = [
  {
    title: "Hansen Bakeri",
    category: "Lokal handel",
    result: "+40% flere henvendelser",
  },
  {
    title: "Johansen Elektro",
    category: "Håndverk",
    result: "Dobbel trafikk på 3 mnd",
  },
  {
    title: "Berg Interiør",
    category: "Interiør",
    result: "95+ Lighthouse-score",
  },
  {
    title: "Nordic Fitness",
    category: "Treningssenter",
    result: "Ny booking-flyt",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="Portfolio"
          title="Arbeid som viser hva vi leverer"
          description="Utvalgte prosjekter for norske småbedrifter — med fokus på tydelighet og resultater."
        />

        <Section variant="white">
          <Container>
            <SectionHeader
              eyebrow="Prosjekter"
              title="Referanser"
              description="Flere case studies kommer. Ta kontakt for flere detaljer."
            />
            <div className="border-t border-border">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="grid gap-4 border-b border-border py-8 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-8"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-brand-navy">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-brand-success">
                    {project.result}
                  </p>
                  <ArrowUpRight className="size-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <div className="editorial-grid items-end">
              <div className="lg:col-span-8">
                <SectionHeader
                  title="Din bedrift neste?"
                  description="Vi tar imot nye prosjekter hver måned."
                  className="mb-0"
                />
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Button asChild className="min-h-11">
                  <Link href="/kontakt">Start et prosjekt</Link>
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="Vil du se mer?"
          description="Vi deler gjerne flere referanser i en uforpliktende samtale."
          primaryLabel="Book samtale"
          primaryHref="/kontakt"
        />
      </main>
      <Footer />
    </>
  );
}
