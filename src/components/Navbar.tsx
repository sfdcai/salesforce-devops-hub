import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles, Sun, Moon, Cloud, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Features", to: "/features" },
  { label: "Comparisons", to: "/comparisons" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Theme Studio", to: "/theme-preview" },
  { label: "About", to: "/about" },
  { label: "Brand", to: "/brand" },
];

export const THEMES = [
  { id: "sky-slate", label: "Sky & Slate", icon: Sun, type: "Pastel Light" },
  { id: "cloud-mint", label: "Cloud Mint", icon: Cloud, type: "Fresh Mint" },
  { id: "twilight", label: "Twilight Dim", icon: Moon, type: "Soft Dark" },
];

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<string>("sky-slate");

  useEffect(() => {
    const saved = localStorage.getItem("sfdx.theme");
    const active = saved === "cloud-mint" || saved === "twilight" || saved === "sky-slate" ? saved : "sky-slate";
    setCurrentTheme(active);
    document.documentElement.setAttribute("data-theme", active);
    if (active === "twilight") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleSelectTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    localStorage.setItem("sfdx.theme", themeId);
    // Also save in 'theme' for /app interoperability
    if (themeId === "sky-slate") localStorage.setItem("theme", "light");
    else if (themeId === "cloud-mint") localStorage.setItem("theme", "mint");
    else if (themeId === "twilight") localStorage.setItem("theme", "dark");

    document.documentElement.setAttribute("data-theme", themeId);
    if (themeId === "twilight") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setThemeOpen(false);
  };

  const ActiveIcon = THEMES.find((t) => t.id === currentTheme)?.icon || Sun;
  const activeLabel = THEMES.find((t) => t.id === currentTheme)?.label || "Sky & Slate";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl transition-colors duration-200">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center shadow-sm">
            <span className="font-mono text-sm font-bold text-primary-foreground">SF</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">SFDX</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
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
                    ? "text-primary font-semibold hover:opacity-80"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {isTheme && <Sparkles size={13} className="text-primary" />}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2.5">
          {/* Live Theme Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setThemeOpen(!themeOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-all shadow-sm"
              title="Switch Subtle Theme"
            >
              <ActiveIcon size={14} className="text-primary" />
              <span>{activeLabel}</span>
              <ChevronDown size={12} className="text-muted-foreground" />
            </button>

            {themeOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-card p-1.5 shadow-xl z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border-b border-border/50 mb-1">
                  Subtle Themes
                </div>
                {THEMES.map((theme) => {
                  const Icon = theme.icon;
                  const isSelected = theme.id === currentTheme;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={14} />
                        <span>{theme.label}</span>
                      </span>
                      <span className={`text-[10px] opacity-80 ${isSelected ? "text-primary-foreground" : "text-muted-foreground"}`}>
                        {theme.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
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
          className="lg:hidden text-foreground p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="container py-4 flex flex-col gap-3">
            {/* Mobile Theme Switcher Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-xs font-semibold text-muted-foreground">Select Theme:</span>
              <div className="flex items-center gap-1.5">
                {THEMES.map((theme) => {
                  const Icon = theme.icon;
                  const isSelected = theme.id === currentTheme;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                        isSelected
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-foreground border-border hover:bg-muted"
                      }`}
                    >
                      <Icon size={12} />
                      <span>{theme.label.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-1.5 ${
                  location.pathname === link.to ? "text-primary font-bold" : "text-muted-foreground"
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
