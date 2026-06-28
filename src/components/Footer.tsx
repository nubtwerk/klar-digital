import Link from "next/link";
import Logo from "./Logo";
import Container from "./Container";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { label: "Hjem", href: "/" },
  { label: "Tjenester", href: "/tjenester" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Kontakt", href: "/kontakt" },
];

const contactInfo = [
  { label: "post@klardigital.no", href: "mailto:post@klardigital.no" },
  { label: "+47 000 00 000", href: "tel:+4700000000" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white">
      <Container>
        <div className="grid gap-10 py-14 lg:grid-cols-4 lg:gap-8 lg:py-16">
          <div className="lg:col-span-1">
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Vi hjelper lokale bedrifter med å vokse digitalt gjennom
              profesjonelle nettsider og målrettet digital markedsføring.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Lenker
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Kontakt
            </h3>
            <ul className="space-y-2">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <span className="text-sm text-slate-400">Oslo, Norge</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Sosiale medier
            </h3>
            <ul className="space-y-2">
              {["LinkedIn", "Instagram", "Facebook"].map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-brand-navy-light" />

        <div className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} Klar Digital. Alle rettigheter reservert.
          </p>
          <p className="text-sm text-slate-500">Laget med omhu i Norge</p>
        </div>
      </Container>
    </footer>
  );
}
