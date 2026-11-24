import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Features", to: "/features" },
  { label: "Comparisons", to: "/comparisons" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Theme Preview", to: "/theme-preview" },
  { label: "About", to: "/about" },
  { label: "Brand", to: "/brand" },
];

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <span className="font-mono text-sm font-bold text-primary-foreground">SF</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">SFDX</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const isTheme = link.to === "/theme-preview";
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "text-primary"
                    : isTheme
                    ? "text-sky-400 hover:text-sky-300 font-semibold"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {isTheme && <Sparkles size={13} className="text-sky-400" />}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-950/40 px-3 py-1 text-[11px] font-medium text-sky-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>v0.1.0 · Live Engine</span>
          </div>
          <a href="/app?mode=login">
            <Button variant="ghost" size="sm">Log in</Button>
          </a>
          <a href="/app?mode=register">
            <Button size="sm">Start Free</Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-2 ${
                  location.pathname === link.to ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-2">
              <a href="/app?mode=login" className="flex-1">
                <Button variant="outline" size="sm" className="w-full">Log in</Button>
              </a>
              <a href="/app?mode=register" className="flex-1">
                <Button size="sm" className="w-full">Start Free</Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
