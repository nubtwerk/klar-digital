import Link from "next/link";
import { ArrowUpRight, Layout } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CtaBanner from "@/components/CtaBanner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    color: "from-amber-100 to-orange-50",
  },
  {
    title: "Johansen Elektro",
    category: "Håndverk",
    result: "Dobbel trafikk på 3 mnd",
    color: "from-blue-100 to-sky-50",
  },
  {
    title: "Berg Interiør",
    category: "Interiør",
    result: "95+ Lighthouse-score",
    color: "from-emerald-100 to-teal-50",
  },
  {
    title: "Nordic Fitness",
    category: "Treningssenter",
    result: "Ny booking-flyt",
    color: "from-violet-100 to-purple-50",
  },
  {
    title: "Oslo Advokat",
    category: "Profesjonelle tjenester",
    result: "Moderne profilside",
    color: "from-slate-100 to-gray-50",
  },
  {
    title: "Fjord Catering",
    category: "Mat & drikke",
    result: "Online bestilling",
    color: "from-rose-100 to-pink-50",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          title="Portfolio"
          description="Se hva vi har skapt for andre bedrifter — og hva vi kan gjøre for deg."
        />

        <Section variant="white">
          <Container>
            <div className="mb-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <SectionHeader
                eyebrow="Prosjekter"
                title="Utvalgte arbeider"
                description="Eksempler på nettsider vi har levert for norske småbedrifter."
                align="left"
                className="mb-0"
              />
              <Badge variant="secondary" className="shrink-0">
                Flere prosjekter kommer
              </Badge>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card
                  key={project.title}
                  className="group overflow-hidden transition-shadow hover:shadow-md"
                >
                  <div
                    className={`flex h-40 items-center justify-center bg-gradient-to-br ${project.color}`}
                  >
                    <Layout className="size-12 text-brand-navy/20" />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg text-brand-navy">
                          {project.title}
                        </CardTitle>
                        <CardDescription>{project.category}</CardDescription>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-brand-success">
                      {project.result}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeader
                title="Din bedrift neste?"
                description="Vi tar imot nye prosjekter hver måned. Ta kontakt for å diskutere ditt prosjekt."
              />
              <Button asChild size="lg" className="min-h-11">
                <Link href="/kontakt">Start et prosjekt</Link>
              </Button>
            </div>
          </Container>
        </Section>

        <CtaBanner
          title="Vil du se mer?"
          description="Vi deler gjerne flere referanser og case studies i en uforpliktende samtale."
          primaryLabel="Book en samtale"
          primaryHref="/kontakt"
        />
      </main>

      <Footer />
    </>
  );
}
