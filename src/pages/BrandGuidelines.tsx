import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Shield, Sparkles, Terminal, CheckCircle2, ArrowRight, Sun, Cloud, Moon, Sliders, Check } from "lucide-react";
import { Link } from "react-router-dom";

const officialThemes = [
  {
    number: "01",
    name: "Soft Pastel Sky & Slate",
    mode: "Default Light",
    icon: Sun,
    summary: "Primary daily driver for long architecture & DevOps workflows. Replaces pitch-black backgrounds with a light misty canvas and delicate pastel accent chips.",
    colors: [
      { name: "Canvas BG", hex: "#f8fafc", role: "Primary page background", text: "text-slate-900", bg: "bg-slate-50" },
      { name: "Card Surface", hex: "#ffffff", role: "Cards, panels & dialogs", text: "text-slate-900", bg: "bg-white" },
      { name: "Primary Sky", hex: "#0284c7", role: "Key actions & active links", text: "text-white", bg: "bg-sky-600" },
      { name: "Slate Border", hex: "#e2e8f0", role: "Delicate section dividers", text: "text-slate-700", bg: "bg-slate-200" },
      { name: "Text Ink", hex: "#0f172a", role: "Primary headings & body", text: "text-white", bg: "bg-slate-900" },
    ]
  },
  {
    number: "02",
    name: "Pastel Cloud Mint & Cyan",
    mode: "Fresh Cloud",
    icon: Cloud,
    summary: "Fresh engineering theme modeled after modern cloud infrastructure. Soft seafoam mist canvas with pastel cyan and teal surgical accents.",
    colors: [
      { name: "Canvas BG", hex: "#f2f9f9", role: "Primary page background", text: "text-cyan-950", bg: "bg-cyan-50" },
      { name: "Card Surface", hex: "#ffffff", role: "Cards, panels & dialogs", text: "text-cyan-950", bg: "bg-white" },
      { name: "Primary Cyan", hex: "#0891b2", role: "Key actions & active links", text: "text-white", bg: "bg-cyan-600" },
      { name: "Mint Border", hex: "#d2e8e8", role: "Delicate section dividers", text: "text-cyan-900", bg: "bg-teal-100" },
      { name: "Text Ink", hex: "#082026", role: "Deep forest cyan headings", text: "text-white", bg: "bg-teal-950" },
    ]
  },
  {
    number: "03",
    name: "Subtle Twilight Pastel (Soft Dim)",
    mode: "Low-Contrast Dark",
    icon: Moon,
    summary: "Engineered specifically to eliminate harsh pitch-black glare (#000000 / #090d16). Soft midnight slate canvas with pastel candy status tags.",
    colors: [
      { name: "Canvas BG", hex: "#1b202c", role: "Soft dim midnight canvas", text: "text-white", bg: "bg-slate-900" },
      { name: "Card Surface", hex: "#232a3a", role: "Elevated charcoal slate", text: "text-white", bg: "bg-slate-800" },
      { name: "Primary Violet", hex: "#818cf8", role: "Pastel neon key actions", text: "text-slate-950", bg: "bg-indigo-400" },
      { name: "Muted Line", hex: "#353f56", role: "Low-contrast border line", text: "text-slate-300", bg: "bg-slate-700" },
      { name: "Soft White Ink", hex: "#f1f5f9", role: "Non-glare headings & text", text: "text-slate-950", bg: "bg-slate-100" },
    ]
  }
];

const pastelChips = [
  { name: "Pastel Mint (Added / Pass)", hex: "#ecfdf5", border: "#a7f3d0", textHex: "#047857", role: "Added components, passing Apex tests, healthy org connections" },
  { name: "Pastel Amber (Modified / Wait)", hex: "#fffbeb", border: "#fde68a", textHex: "#b45309", role: "Modified metadata lines, pending queue jobs, non-blocking warnings" },
  { name: "Pastel Rose (Deleted / Fail)", hex: "#fff1f2", border: "#fecdd3", textHex: "#be123c", role: "Destructive delta changes, syntax errors, validation failures" },
  { name: "Pastel Ice (Info / Scope)", hex: "#f0f9ff", border: "#bae6fd", textHex: "#0369a1", role: "Manifest chunk metadata scope, version tags, telemetry details" }
];

const typography = [
  { level: "Hero Display", size: "text-4xl md:text-6xl", weight: "Font-Extrabold (800)", sample: "Precision Salesforce DevOps" },
  { level: "Section Heading", size: "text-2xl md:text-3xl", weight: "Font-Bold (700)", sample: "Chunked Metadata Operations" },
  { level: "Body Text", size: "text-sm md:text-base", weight: "Font-Normal (400)", sample: "Deploy Salesforce metadata with surgical precision and full CLI visibility." },
  { level: "CLI & Code", size: "text-xs md:text-sm font-mono", weight: "Font-Medium (500)", sample: "sf project retrieve start --manifest package.xml --target-org sandbox" }
];

const principles = [
  {
    title: "1. Surgical Determinism",
    desc: "Every metadata operation must be explicit and deterministic. Never use black-box magic or silent retries without transparent CLI logs."
  },
  {
    title: "2. Zero-Glare Contrast Standards",
    desc: "Say goodbye to harsh 98% pitch-black backgrounds. We enforce subtle pastel canvases and WCAG AA compliant typography across light and dim modes."
  },
  {
    title: "3. Complete CLI Transparency",
    desc: "Developers and architects should always be able to inspect the exact sf command line, flags, execution directory, and raw stdout/stderr."
  },
  {
    title: "4. Multi-Tenant Sandbox Isolation",
    desc: "Strict POSIX file-level sandboxing per user. Project metadata, auth tokens, and retrieved components never cross tenant boundaries."
  }
];

export default function BrandGuidelines() {
  return (
    <PageLayout>
      <section className="py-24 md:py-32">
        <div className="container max-w-5xl">
          {/* Header */}
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-primary/10 border border-primary/30 px-3.5 py-1 font-mono text-xs font-semibold text-primary mb-4">
                OFFICIAL DESIGN SYSTEM & BRAND TOKENS
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground">
                SFDX DevOps Platform Brand Guidelines
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Visual standards, subtle pastel palettes, typography tokens, and design principles engineered by Amit Bhardwaj for specialized enterprise Salesforce tooling.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <Link to="/theme-preview">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Sliders size={14} className="text-primary" /> Open Live Theme Studio
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Monogram & Logo Section */}
          <ScrollReveal delay={100}>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-12 mb-12 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-foreground">
                <Sparkles className="h-6 w-6 text-primary" /> Logo & Monogram Specifications
              </h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="rounded-2xl border border-border/80 bg-background p-8 flex flex-col items-center justify-center gap-4 text-center">
                  <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                    <span className="font-mono text-2xl font-extrabold text-primary-foreground tracking-tight">SF</span>
                  </div>
                  <div>
                    <span className="text-xl font-bold tracking-tight text-foreground">SFDX DevOps Platform</span>
                    <p className="text-xs text-muted-foreground mt-1">Official Monogram & Wordmark Lockup</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Clear Space:</strong> Always preserve padding equal to 50% of the monogram width on all sides.
                  </p>
                  <p>
                    <strong className="text-foreground">Placement:</strong> The monogram is optimized for both our subtle pastel light canvas and our soft twilight dim canvas.
                  </p>
                  <p>
                    <strong className="text-foreground">Prohibitions:</strong> Do not rotate, skew, stretch, apply harsh saturated glows, or alter the uppercase "SF" font weight.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 3 Official Visual Themes */}
          <ScrollReveal delay={200}>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-12 mb-12 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border/60">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-3 text-foreground">
                    <Shield className="h-6 w-6 text-primary" /> The Three Official Visual Themes
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Carefully calibrated subtle pastel colorways to replace harsh pitch blackness across toolkit and /app.
                  </p>
                </div>
                <Link to="/theme-preview">
                  <span className="text-xs font-semibold text-primary hover:underline">
                    Test in Live Studio →
                  </span>
                </Link>
              </div>

              <div className="space-y-8">
                {officialThemes.map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <div key={theme.name} className="rounded-2xl border border-border/80 bg-background p-5 md:p-6 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            THEME {theme.number}
                          </span>
                          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <Icon size={18} className="text-primary" /> {theme.name}
                          </h3>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                          {theme.mode}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-4">
                        {theme.summary}
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {theme.colors.map((c) => (
                          <div key={c.name} className="rounded-xl border border-border/80 overflow-hidden bg-card shadow-sm">
                            <div className={`h-14 ${c.bg} p-2 flex flex-col justify-end border-b border-border/40`}>
                              <span className={`font-mono text-[11px] font-bold ${c.text}`}>{c.hex}</span>
                            </div>
                            <div className="p-2.5 space-y-0.5">
                              <div className="font-bold text-xs text-foreground">{c.name}</div>
                              <div className="text-[10px] text-muted-foreground leading-tight">{c.role}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Pastel Status Chips System */}
          <ScrollReveal delay={250}>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-12 mb-12 shadow-xl">
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-3 text-foreground">
                <CheckCircle2 className="h-6 w-6 text-primary" /> Pastel Status & Metadata Diff Chips
              </h2>
              <p className="text-xs text-muted-foreground mb-6">
                Universal subtle badges used in metadata diffs, deploy stages, and status indicators. High legibility without aggressive neon saturation.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {pastelChips.map((chip) => (
                  <div
                    key={chip.name}
                    className="rounded-2xl border p-4 shadow-sm"
                    style={{ backgroundColor: chip.hex, borderColor: chip.border }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold" style={{ color: chip.textHex }}>
                        {chip.hex}
                      </span>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full border"
                        style={{ backgroundColor: "#ffffff", borderColor: chip.border, color: chip.textHex }}
                      >
                        STATUS CHIP
                      </span>
                    </div>
                    <div className="font-bold text-sm mb-1" style={{ color: chip.textHex }}>
                      {chip.name.split(" (")[0]}
                    </div>
                    <div className="text-xs leading-snug" style={{ color: chip.textHex, opacity: 0.85 }}>
                      {chip.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Typography */}
          <ScrollReveal delay={300}>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-12 mb-12 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-foreground">
                <Terminal className="h-6 w-6 text-primary" /> Typography Hierarchy
              </h2>
              <div className="space-y-4">
                {typography.map((t) => (
                  <div key={t.level} className="rounded-2xl border border-border/70 p-5 bg-background shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-primary uppercase font-bold">{t.level}</span>
                      <span className="text-xs text-muted-foreground font-mono">{t.weight}</span>
                    </div>
                    <div className={`${t.size} font-bold text-foreground`}>{t.sample}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Core Principles */}
          <ScrollReveal delay={400}>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-12 mb-12 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-foreground">
                <CheckCircle2 className="h-6 w-6 text-primary" /> Engineering & Presentation Principles
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {principles.map((p) => (
                  <div key={p.title} className="rounded-2xl border border-border/70 p-5 bg-background space-y-2 shadow-sm">
                    <h3 className="font-semibold text-foreground text-base">{p.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Presentation Call to Action */}
          <ScrollReveal delay={500}>
            <div className="rounded-3xl border border-primary/40 bg-gradient-to-r from-primary/10 via-accent/10 to-transparent p-8 md:p-12 text-center space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                Ready to Experience the Specialized Platform?
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl mx-auto">
                Specialized Pro access is currently 100% free during the preview showcase. Try chunked retrieval, manifest generation, and delta deployments right now.
              </p>
              <div className="flex justify-center gap-4">
                <a href="/app?mode=register">
                  <Button size="xl" className="font-semibold">
                    Launch Specialized Suite Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
}
