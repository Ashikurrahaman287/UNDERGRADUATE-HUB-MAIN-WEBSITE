import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mainNavigation } from "@/content/navigation";

const operatingVentures = [
  { name: "Undergraduate HUB Library", href: "https://library.undergraduatehub.com/" },
  { name: "Undergraduate HUB Journal", href: "https://journal.undergraduatehub.com/" },
  { name: "UH Cover Studio", href: "https://cover-gen.undergraduatehub.com/" },
];

const developingVentures = [
  { name: "Undergraduate HUB E-Sports", href: "https://e-sports.undergraduatehub.com/" },
];

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/undergraduate.hub" },
  { name: "Instagram", href: "https://www.instagram.com/undergraduatehub_com" },
  { name: "X", href: "https://x.com/undergra_hub" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/undergraduate-hub/posts/" },
  { name: "Crunchbase", href: "https://www.crunchbase.com/organization/undergraduatehub" },
  { name: "Brandfetch", href: "https://brandfetch.com/undergraduatehub.com" },
];

const ecosystemPartners = [
  { name: "SPUDBLOCKS", href: "https://spudblocks.com/" },
  { name: "SAGA LAB", href: "https://saga-lab.spudblocks.com/" },
  { name: "AGT VENTURE", href: "https://agt-venture.spudblocks.com/" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__brand">
          <Link aria-label="Undergraduate HUB home" className="site-footer__brand-link" href="/">
            UNDERGRADUATE HUB
          </Link>
          <p>Ideas into Businesses. Opportunities into Impact.</p>
        </div>

        <nav aria-label="Footer navigation" className="site-footer__group">
          <p className="site-footer__heading">Explore</p>
          {mainNavigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Undergraduate HUB ventures" className="site-footer__group">
          <p className="site-footer__heading">Ventures</p>
          {operatingVentures.map((venture) => (
            <a
              href={venture.href}
              key={venture.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {venture.name}
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          ))}
          {developingVentures.map((venture) => (
            <a
              className="site-footer__external--developing"
              href={venture.href}
              key={venture.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {venture.name}
              <span>In development</span>
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          ))}
        </nav>

        <nav aria-label="Undergraduate HUB ecosystem partners" className="site-footer__group">
          <p className="site-footer__heading">Ecosystem</p>
          {ecosystemPartners.map((partner) => (
            <a
              href={partner.href}
              key={partner.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {partner.name}
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          ))}
        </nav>

        <nav aria-label="Follow Undergraduate HUB" className="site-footer__group site-footer__social">
          <p className="site-footer__heading">Follow Undergraduate HUB</p>
          {socialLinks.map((social) => (
            <a
              href={social.href}
              key={social.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {social.name}
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          ))}
        </nav>

        <div className="site-footer__bottom">
          <span>© 2026 Undergraduate HUB</span>
          <Link href="/">Building What Comes Next.</Link>
        </div>
      </div>
    </footer>
  );
}
