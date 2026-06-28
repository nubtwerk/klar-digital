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
import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt — Klar Digital",
  description:
    "Ta kontakt med Klar Digital for en gratis konsultasjon. Vi svarer innen 24 timer.",
};

const contactItems = [
  {
    icon: Mail,
    label: "E-post",
    value: "post@klardigital.no",
    href: "mailto:post@klardigital.no",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+47 000 00 000",
    href: "tel:+4700000000",
  },
  {
    icon: MapPin,
    label: "Sted",
    value: "Oslo, Norge",
  },
  {
    icon: Clock,
    label: "Responstid",
    value: "Mandag–fredag, svar innen 24t",
  },
];

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="Kontakt"
          title="Fortell oss hva du trenger"
          description="Vi svarer innen én virkedag med anbefalt pakke og tidsplan."
        />

        <Section variant="white">
          <Container>
            <div className="editorial-grid">
              <div className="lg:col-span-5">
                <SectionHeader
                  title="Direkte kontakt"
                  className="mb-8"
                />
                <ul className="space-y-6">
                  {contactItems.map((item) => (
                    <li key={item.label} className="flex gap-4">
                      <item.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-brand-navy">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm text-muted-foreground hover:text-primary hover:underline"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7">
                <SectionHeader
                  title="Send en melding"
                  description="Fortell kort om bedriften og hva du ønsker å oppnå."
                  className="mb-6"
                />
                <ContactForm />
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
