import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt — Klar Digital",
  description:
    "Ta kontakt med Klar Digital for en gratis konsultasjon. Vi svarer innen 24 timer.",
};

const contactItems = [
  {
    icon: Mail,
    title: "E-post",
    value: "post@klardigital.no",
    href: "mailto:post@klardigital.no",
  },
  {
    icon: Phone,
    title: "Telefon",
    value: "+47 000 00 000",
    href: "tel:+4700000000",
  },
  {
    icon: MapPin,
    title: "Adresse",
    value: "Oslo, Norge",
  },
  {
    icon: Clock,
    title: "Åpningstider",
    value: "Mandag–Fredag: 09:00–17:00",
  },
];

export default function KontaktPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          title="Kontakt oss"
          description="Vi hører gjerne fra deg. Send oss en melding, så tar vi kontakt innen 24 timer."
        />

        <Section variant="white">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 text-2xl font-bold text-brand-navy">
                  Send oss en melding
                </h2>
                <ContactForm />
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-brand-navy">
                  Kontaktinformasjon
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {contactItems.map((item) => (
                    <Card key={item.title}>
                      <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
                          <item.icon className="size-4 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-sm font-semibold text-brand-navy">
                            {item.title}
                          </CardTitle>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm text-primary hover:underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <CardDescription>{item.value}</CardDescription>
                          )}
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>

                <Card className="overflow-hidden">
                  <div className="flex h-56 items-center justify-center bg-muted">
                    <p className="text-sm text-muted-foreground">
                      Kart kommer snart
                    </p>
                  </div>
                  <CardContent className="pt-4">
                    <p className="text-sm text-muted-foreground">
                      Vi holder til i Oslo og jobber med kunder over hele Norge.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
