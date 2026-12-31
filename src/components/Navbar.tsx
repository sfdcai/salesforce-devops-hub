import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandWordmark } from "@/components/BrandLogo";

const navLinks = [
  { label: "Features", to: "/features" },
  { label: "Tools", to: "/tools" },
  { label: "Comparisons", to: "/comparisons" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
];

type DayNight = "light" | "dark";

function applyDayNight(mode: DayNight) {
  document.documentElement.setAttribute("data-theme", mode);
  if (mode === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", mode);
}

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mode, setMode] = useState<DayNight>("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial: DayNight = saved === "dark" ? "dark" : "light";
    setMode(initial);
    applyDayNight(initial);
  }, []);

  const toggleMode = () => {
    const next: DayNight = mode === "light" ? "dark" : "light";
    setMode(next);
    applyDayNight(next);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="h-0.5 w-full bg-gradient-to-r from-primary to-teal-500" aria-hidden="true" />
      <nav className="border-b border-border/70 bg-background/85 backdrop-blur-xl transition-colors duration-200">
        <div className="container flex h-14 items-center justify-between">
          <Link to="/" className="flex items-center">
            <BrandWordmark />
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMode}
              aria-label={mode === "light" ? "Switch to Night mode" : "Switch to Day mode"}
              title={mode === "light" ? "Night mode" : "Day mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
            >
              {mode === "light" ? <Sun size={15} className="text-primary" /> : <Moon size={15} className="text-primary" />}
            </button>

            <a href="https://app.deployorg.com/login?next=%2Fapp">
              <Button variant="ghost" size="sm">Sign in</Button>
            </a>
            <a href="https://app.deployorg.com/register">
              <Button size="sm">Open console</Button>
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleMode}
              aria-label={mode === "light" ? "Switch to Night mode" : "Switch to Day mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors sm:hidden"
            >
              {mode === "light" ? <Sun size={15} className="text-primary" /> : <Moon size={15} className="text-primary" />}
            </button>
            <button
              className="text-foreground p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
            <div className="container py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-medium py-1.5 ${
                    location.pathname === link.to ? "text-primary font-semibold" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-2">
                <a href="https://app.deployorg.com/login?next=%2Fapp" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">Sign in</Button>
                </a>
                <a href="https://app.deployorg.com/register" className="flex-1">
                  <Button size="sm" className="w-full">Create account</Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
