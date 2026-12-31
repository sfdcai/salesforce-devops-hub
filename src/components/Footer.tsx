import { Link } from "react-router-dom";
import { BrandWordmark } from "@/components/BrandLogo";

const footerLinks = {
  Product: [
    { label: "Features", to: "/features" },
    { label: "Pricing", to: "/pricing" },
    { label: "Comparisons", to: "/comparisons" },
    { label: "Case Studies", to: "/case-studies" },
  ],
  Resources: [
    { label: "Free Tools", to: "/tools" },
    { label: "Blog", to: "/blog" },
    { label: "User Guide", to: "https://app.deployorg.com/guide", external: true },
    { label: "Sustainability", to: "/sustainability" },
  ],
  Company: [
    { label: "About", to: "/about" },
    { label: "Brand Guidelines", to: "/brand" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms", to: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 relative overflow-hidden">
      <div className="container py-14 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-3">
              <BrandWordmark />
            </div>
            <p className="text-sm text-muted-foreground max-w-[240px] leading-relaxed">
              A release pipeline console for Salesforce metadata: connect, retrieve, compare, and deploy with every run logged.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold mb-3.5 text-foreground">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.to}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DeployOrg. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Self-hosted · sf CLI v2 · Zero metadata egress.
          </p>
        </div>
      </div>
    </footer>
  );
}
