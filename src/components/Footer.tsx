import Link from "next/link";
import Logo from "./Logo";
import Container from "./Container";

const quickLinks = [
  { label: "Tjenester", href: "/tjenester" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-navy-light bg-brand-navy text-white">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16">
          <div>
            <Logo inverted />
            <p className="prose-width mt-5 text-sm leading-relaxed text-slate-400">
              Nettsider for norske småbedrifter — levert raskt, tydelig og uten
              unødvendig kompleksitet.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-slate-500">Sider</p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-slate-500">Kontakt</p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a href="mailto:post@klardigital.no" className="hover:text-white">
                  post@klardigital.no
                </a>
              </li>
              <li>
                <a href="tel:+4700000000" className="hover:text-white">
                  +47 000 00 000
                </a>
              </li>
              <li>Oslo, Norge</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
          <p>&copy; {currentYear} Klar Digital</p>
          <p>Laget i Norge</p>
        </div>
      </Container>
    </footer>
  );
}
