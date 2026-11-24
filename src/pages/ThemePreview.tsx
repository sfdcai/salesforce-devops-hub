import React, { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import {
  Palette,
  Check,
  Copy,
  Sparkles,
  GitCompare,
  Terminal,
  Layers,
  Database,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  FileCode,
  Laptop,
  LayoutGrid,
  RefreshCw,
  Sliders,
  ExternalLink
} from "lucide-react";

export interface ThemeOption {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  type: "light" | "dim";
  colors: {
    bg: string;
    bgSubtle: string;
    surface: string;
    surfaceCard: string;
    surfaceElevated: string;
    line: string;
    lineSubtle: string;
    ink: string;
    inkSecondary: string;
    inkMuted: string;
    accent: string;
    accentHover: string;
    accentLight: string;
    accentText: string;
    badgeSuccessBg: string;
    badgeSuccessText: string;
    badgeSuccessBorder: string;
    badgeWarnBg: string;
    badgeWarnText: string;
    badgeWarnBorder: string;
    badgeErrorBg: string;
    badgeErrorText: string;
    badgeErrorBorder: string;
    badgeInfoBg: string;
    badgeInfoText: string;
    badgeInfoBorder: string;
    diffAddBg: string;
    diffAddBorder: string;
    diffAddText: string;
    diffDelBg: string;
    diffDelBorder: string;
    diffDelText: string;
    terminalBg: string;
    terminalText: string;
    terminalLine: string;
  };
  summary: string;
  highlights: string[];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "option-1-sky-slate",
    name: "Option 1: Soft Pastel Sky & Slate",
    subtitle: "Subtle Modern Light (Linear / Vercel style)",
    badge: "Recommended for Clarity",
    type: "light",
    colors: {
      bg: "#f8fafc",
      bgSubtle: "#f1f5f9",
      surface: "#ffffff",
      surfaceCard: "#ffffff",
      surfaceElevated: "#f8fafc",
      line: "#e2e8f0",
      lineSubtle: "#cbd5e1",
      ink: "#0f172a",
      inkSecondary: "#334155",
      inkMuted: "#64748b",
      accent: "#0284c7",
      accentHover: "#0369a1",
      accentLight: "#e0f2fe",
      accentText: "#ffffff",
      badgeSuccessBg: "#ecfdf5",
      badgeSuccessText: "#047857",
      badgeSuccessBorder: "#a7f3d0",
      badgeWarnBg: "#fffbeb",
      badgeWarnText: "#b45309",
      badgeWarnBorder: "#fde68a",
      badgeErrorBg: "#fff1f2",
      badgeErrorText: "#be123c",
      badgeErrorBorder: "#fecdd3",
      badgeInfoBg: "#f0f9ff",
      badgeInfoText: "#0369a1",
      badgeInfoBorder: "#bae6fd",
      diffAddBg: "rgba(16, 185, 129, 0.12)",
      diffAddBorder: "#86efac",
      diffAddText: "#166534",
      diffDelBg: "rgba(244, 63, 94, 0.10)",
      diffDelBorder: "#fca5a5",
      diffDelText: "#9f1239",
      terminalBg: "#0f172a",
      terminalText: "#e2e8f0",
      terminalLine: "#334155",
    },
    summary: "Airy, crystal clear, low fatigue. Replaces pitch-black backgrounds with a light misty canvas and delicate pastel accent chips.",
    highlights: ["High readability in daytime", "Zero black glare", "Soft pastel tags for metadata statuses", "Clean white card surfaces with subtle borders"]
  },
  {
    id: "option-2-warm-sage",
    name: "Option 2: Warm Sand & Pastel Sage",
    subtitle: "Calming Organic Pastel (Notion / Claude style)",
    badge: "Zero Eye Strain",
    type: "light",
    colors: {
      bg: "#faf8f5",
      bgSubtle: "#f4efe6",
      surface: "#ffffff",
      surfaceCard: "#ffffff",
      surfaceElevated: "#f9f7f2",
      line: "#e7e2d7",
      lineSubtle: "#d8d2c4",
      ink: "#1c1917",
      inkSecondary: "#44403c",
      inkMuted: "#78716c",
      accent: "#059669",
      accentHover: "#047857",
      accentLight: "#d1fae5",
      accentText: "#ffffff",
      badgeSuccessBg: "#ecfdf5",
      badgeSuccessText: "#065f46",
      badgeSuccessBorder: "#a7f3d0",
      badgeWarnBg: "#fefce8",
      badgeWarnText: "#854d0e",
      badgeWarnBorder: "#fef08a",
      badgeErrorBg: "#fff1f2",
      badgeErrorText: "#9f1239",
      badgeErrorBorder: "#fecdd3",
      badgeInfoBg: "#f0fdf4",
      badgeInfoText: "#166534",
      badgeInfoBorder: "#bbf7d0",
      diffAddBg: "rgba(5, 150, 105, 0.12)",
      diffAddBorder: "#6ee7b7",
      diffAddText: "#065f46",
      diffDelBg: "rgba(225, 29, 72, 0.10)",
      diffDelBorder: "#fda4af",
      diffDelText: "#881337",
      terminalBg: "#1c1917",
      terminalText: "#f5f5f4",
      terminalLine: "#44403c",
    },
    summary: "Warm parchment / alabaster tones with soft sage, olive, and apricot notes. Easiest on the eyes for extended hours of metadata diffing.",
    highlights: ["Warm organic background tone", "Calming sage green primary accents", "Comfortable long-session contrast", "Natural paper-like feel"]
  },
  {
    id: "option-3-lavender-periwinkle",
    name: "Option 3: Pastel Lavender & Iris",
    subtitle: "Creative Studio Pastel (Raycast / Stripe style)",
    badge: "Modern Boutique",
    type: "light",
    colors: {
      bg: "#faf7fd",
      bgSubtle: "#f3edfa",
      surface: "#ffffff",
      surfaceCard: "#ffffff",
      surfaceElevated: "#f7f2fc",
      line: "#e9def2",
      lineSubtle: "#d8c7e6",
      ink: "#1e1b29",
      inkSecondary: "#3f3a52",
      inkMuted: "#6b637d",
      accent: "#7c3aed",
      accentHover: "#6d28d9",
      accentLight: "#ede9fe",
      accentText: "#ffffff",
      badgeSuccessBg: "#ecfdf5",
      badgeSuccessText: "#047857",
      badgeSuccessBorder: "#a7f3d0",
      badgeWarnBg: "#faf5ff",
      badgeWarnText: "#7e22ce",
      badgeWarnBorder: "#e9d5ff",
      badgeErrorBg: "#fff1f2",
      badgeErrorText: "#be123c",
      badgeErrorBorder: "#fecdd3",
      badgeInfoBg: "#f5f3ff",
      badgeInfoText: "#6d28d9",
      badgeInfoBorder: "#ddd6fe",
      diffAddBg: "rgba(16, 185, 129, 0.12)",
      diffAddBorder: "#86efac",
      diffAddText: "#166534",
      diffDelBg: "rgba(244, 63, 94, 0.10)",
      diffDelBorder: "#fca5a5",
      diffDelText: "#9f1239",
      terminalBg: "#1e1b29",
      terminalText: "#ede9fe",
      terminalLine: "#443f59",
    },
    summary: "Delicate lilac mist canvas with soft periwinkle and pastel violet touches. Gives a refined, sophisticated developer experience.",
    highlights: ["Pastel lilac canvas nuance", "Soft violet & periwinkle focus rings", "Distinctive premium branding", "Gentle on eyes while very distinct"]
  },
  {
    id: "option-4-cloud-mint",
    name: "Option 4: Pastel Cloud Mint & Cyan",
    subtitle: "Fresh Engineering Cloud (Supabase / Tailscale style)",
    badge: "Crisp Cloud Vibe",
    type: "light",
    colors: {
      bg: "#f2f9f9",
      bgSubtle: "#e6f4f4",
      surface: "#ffffff",
      surfaceCard: "#ffffff",
      surfaceElevated: "#f0f8f8",
      line: "#d2e8e8",
      lineSubtle: "#b8dcdd",
      ink: "#082026",
      inkSecondary: "#1f4048",
      inkMuted: "#4f727a",
      accent: "#0891b2",
      accentHover: "#0e7490",
      accentLight: "#cffafe",
      accentText: "#ffffff",
      badgeSuccessBg: "#f0fdfa",
      badgeSuccessText: "#0f766e",
      badgeSuccessBorder: "#99f6e4",
      badgeWarnBg: "#fefce8",
      badgeWarnText: "#854d0e",
      badgeWarnBorder: "#fef08a",
      badgeErrorBg: "#fff1f2",
      badgeErrorText: "#be123c",
      badgeErrorBorder: "#fecdd3",
      badgeInfoBg: "#ecfeff",
      badgeInfoText: "#0e7490",
      badgeInfoBorder: "#a5f3fc",
      diffAddBg: "rgba(13, 148, 136, 0.12)",
      diffAddBorder: "#5eead4",
      diffAddText: "#0f766e",
      diffDelBg: "rgba(225, 29, 72, 0.10)",
      diffDelBorder: "#fda4af",
      diffDelText: "#9f1239",
      terminalBg: "#082026",
      terminalText: "#ecfeff",
      terminalLine: "#1f4048",
    },
    summary: "Crisp seafoam mist with soft cyan and pastel teal tones. Feels clean, technological, and perfectly aligned with modern cloud infrastructure.",
    highlights: ["Refreshing mint mist canvas", "Subtle pastel cyan buttons & borders", "Great contrast for technical trees", "Ultra-sharp code readability"]
  },
  {
    id: "option-5-twilight-dim",
    name: "Option 5: Subtle Twilight Pastel (Soft Dim)",
    subtitle: "Low-Contrast Dim Charcoal (NOT Pitch Black)",
    badge: "Gentle Dark Mode",
    type: "dim",
    colors: {
      bg: "#1b202c",
      bgSubtle: "#151922",
      surface: "#232a3a",
      surfaceCard: "#232a3a",
      surfaceElevated: "#2a3245",
      line: "#353f56",
      lineSubtle: "#44506c",
      ink: "#f1f5f9",
      inkSecondary: "#cbd5e1",
      inkMuted: "#94a3b8",
      accent: "#818cf8",
      accentHover: "#6366f1",
      accentLight: "rgba(129, 140, 248, 0.18)",
      accentText: "#ffffff",
      badgeSuccessBg: "rgba(52, 211, 153, 0.16)",
      badgeSuccessText: "#6ee7b7",
      badgeSuccessBorder: "#34d399",
      badgeWarnBg: "rgba(251, 191, 36, 0.16)",
      badgeWarnText: "#fde68a",
      badgeWarnBorder: "#fbbf24",
      badgeErrorBg: "rgba(244, 63, 94, 0.16)",
      badgeErrorText: "#fca5a5",
      badgeErrorBorder: "#f43f5e",
      badgeInfoBg: "rgba(56, 189, 248, 0.16)",
      badgeInfoText: "#7dd3fc",
      badgeInfoBorder: "#38bdf8",
      diffAddBg: "rgba(52, 211, 153, 0.16)",
      diffAddBorder: "#34d399",
      diffAddText: "#6ee7b7",
      diffDelBg: "rgba(244, 63, 94, 0.16)",
      diffDelBorder: "#f43f5e",
      diffDelText: "#fca5a5",
      terminalBg: "#151922",
      terminalText: "#e2e8f0",
      terminalLine: "#2a3245",
    },
    summary: "For night work: removes the harsh 98% pitch black and replaces it with soft slate-graphite, low glare, and glowing pastel candy badges.",
    highlights: ["No harsh #000000 or #090d16 blackness", "Soft twilight slate base", "Pastel neon status badges", "Gentle low-glare dark experience"]
  }
];

export default function ThemePreview() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>("option-1-sky-slate");
  const [activeTab, setActiveTab] = useState<"all" | "app" | "landing" | "tokens">("all");
  const [copied, setCopied] = useState<boolean>(false);

  const currentTheme = THEME_OPTIONS.find((t) => t.id === selectedThemeId) || THEME_OPTIONS[0];

  const handleCopyApproval = () => {
    const textToCopy = `I approve ${currentTheme.name} for toolkit.amitbhardwaj.co.uk and /app.`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <PageLayout>
      <div className="min-h-screen py-10 md:py-16 transition-colors duration-300">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* Top Banner / Breadcrumb */}
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-400 mb-4">
                <Palette size={14} className="animate-pulse" />
                <span>INTERACTIVE DESIGN SYSTEM THEME APPROVAL</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
                Subtle & Pastel Theme Showcase
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Live interactive sample page requested by Amit. Compare 5 subtle pastel palettes designed to eliminate harsh dark glare across both the <strong>landing website</strong> and the <strong>/app workspace</strong>.
              </p>
            </div>
          </ScrollReveal>

          {/* Theme Selector Navigation */}
          <div className="mb-8 rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-4 md:p-6 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-border/50">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Step 1: Choose A Theme To Preview Live
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  Theme Candidates (Click to switch preview)
                </h3>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant={activeTab === "all" ? "default" : "outline"}
                  onClick={() => setActiveTab("all")}
                  className="text-xs h-8"
                >
                  <LayoutGrid size={14} className="mr-1.5" /> Combined View
                </Button>
                <Button
                  size="sm"
                  variant={activeTab === "app" ? "default" : "outline"}
                  onClick={() => setActiveTab("app")}
                  className="text-xs h-8"
                >
                  <Database size={14} className="mr-1.5" /> /app Workspace
                </Button>
                <Button
                  size="sm"
                  variant={activeTab === "landing" ? "default" : "outline"}
                  onClick={() => setActiveTab("landing")}
                  className="text-xs h-8"
                >
                  <Laptop size={14} className="mr-1.5" /> Landing Website
                </Button>
                <Button
                  size="sm"
                  variant={activeTab === "tokens" ? "default" : "outline"}
                  onClick={() => setActiveTab("tokens")}
                  className="text-xs h-8"
                >
                  <Sliders size={14} className="mr-1.5" /> Color Tokens
                </Button>
              </div>
            </div>

            {/* Theme Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {THEME_OPTIONS.map((theme) => {
                const isSelected = theme.id === selectedThemeId;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedThemeId(theme.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between ${
                      isSelected
                        ? "border-sky-500 bg-sky-500/10 ring-2 ring-sky-500/40 shadow-lg scale-[1.02]"
                        : "border-border/70 hover:border-border bg-card/80 hover:bg-card"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-2">
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                          style={{
                            backgroundColor: theme.colors.accentLight,
                            color: theme.colors.accent,
                            border: `1px solid ${theme.colors.line}`
                          }}
                        >
                          {theme.type === "light" ? "Light Pastel" : "Soft Dim"}
                        </span>
                        {isSelected && (
                          <span className="h-5 w-5 rounded-full bg-sky-500 text-white flex items-center justify-center text-xs">
                            <Check size={12} />
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-sm text-foreground leading-tight mb-1">
                        {theme.name.replace(/Option \d: /, "")}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {theme.subtitle}
                      </p>
                    </div>

                    {/* Mini Swatches Preview */}
                    <div className="flex items-center gap-1.5 pt-2 border-t border-border/40">
                      <span
                        className="h-5 w-5 rounded-md border shadow-sm"
                        style={{ backgroundColor: theme.colors.bg, borderColor: theme.colors.line }}
                        title="Background"
                      />
                      <span
                        className="h-5 w-5 rounded-md border shadow-sm"
                        style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.line }}
                        title="Surface"
                      />
                      <span
                        className="h-5 w-5 rounded-md border shadow-sm"
                        style={{ backgroundColor: theme.colors.accent }}
                        title="Accent"
                      />
                      <span
                        className="h-5 w-5 rounded-md border shadow-sm"
                        style={{ backgroundColor: theme.colors.badgeSuccessBg, borderColor: theme.colors.badgeSuccessBorder }}
                        title="Pastel Tag"
                      />
                      <span
                        className="h-5 w-5 rounded-md border shadow-sm"
                        style={{ backgroundColor: theme.colors.badgeWarnBg, borderColor: theme.colors.badgeWarnBorder }}
                        title="Pastel Tag"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action / Approval Sticky Banner */}
          <div className="mb-10 rounded-2xl border border-sky-500/40 bg-gradient-to-r from-sky-950/60 via-slate-900/60 to-indigo-950/60 p-5 md:p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                <Sparkles size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Current Selection
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-mono">
                    {currentTheme.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {currentTheme.name}
                </h3>
                <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                  {currentTheme.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
              <Button
                onClick={handleCopyApproval}
                className="w-full md:w-auto bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 shadow-lg flex items-center justify-center gap-2"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied Approval Command!" : "Approve This Theme"}
              </Button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* LIVE MOCKUP CONTAINER - STYLED ENTIRELY WITH THE SELECTED THEME TOKENS */}
          {/* ========================================================================= */}

          <div
            className="rounded-2xl border p-6 md:p-8 shadow-2xl transition-all duration-300 mb-12"
            style={{
              backgroundColor: currentTheme.colors.bg,
              borderColor: currentTheme.colors.line,
              color: currentTheme.colors.ink,
            }}
          >
            {/* Live Indicator Header inside Mockup */}
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-8 border-b"
              style={{ borderColor: currentTheme.colors.line }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-md"
                  style={{
                    backgroundColor: currentTheme.colors.accent,
                    color: currentTheme.colors.accentText,
                  }}
                >
                  SF
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: currentTheme.colors.inkMuted }}>
                      Live Interactive Canvas
                    </span>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: currentTheme.colors.accentLight,
                        color: currentTheme.colors.accent,
                        border: `1px solid ${currentTheme.colors.line}`,
                      }}
                    >
                      {currentTheme.name}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold tracking-tight" style={{ color: currentTheme.colors.ink }}>
                    Theme Preview: {currentTheme.subtitle}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ backgroundColor: currentTheme.colors.surface, borderColor: currentTheme.colors.line, color: currentTheme.colors.inkSecondary }}>
                  Canvas: {currentTheme.colors.bg}
                </span>
                <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ backgroundColor: currentTheme.colors.surface, borderColor: currentTheme.colors.line, color: currentTheme.colors.inkSecondary }}>
                  Surface: {currentTheme.colors.surface}
                </span>
              </div>
            </div>

            {/* TAB 1: /app WORKSPACE MOCKUP */}
            {(activeTab === "all" || activeTab === "app") && (
              <div className="mb-12">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Database size={18} style={{ color: currentTheme.colors.accent }} />
                    <h3 className="text-lg font-bold tracking-tight" style={{ color: currentTheme.colors.ink }}>
                      1. Salesforce DevOps Workspace (/app) Live Simulation
                    </h3>
                  </div>
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-md border font-semibold"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                      color: currentTheme.colors.inkMuted,
                    }}
                  >
                    https://toolkit.amitbhardwaj.co.uk/app
                  </span>
                </div>

                {/* Simulated /app Top Navigation Bar */}
                <div
                  className="rounded-xl border p-4 mb-5 flex flex-wrap items-center justify-between gap-4 shadow-sm"
                  style={{
                    backgroundColor: currentTheme.colors.surface,
                    borderColor: currentTheme.colors.line,
                  }}
                >
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2 font-bold text-sm" style={{ color: currentTheme.colors.ink }}>
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: currentTheme.colors.accent }} />
                      <span>Project:</span>
                      <span className="px-2 py-0.5 rounded border font-mono text-xs" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                        Financial-Services-Cloud-Sprint-42
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs" style={{ color: currentTheme.colors.inkSecondary }}>
                      <span>Source:</span>
                      <span
                        className="font-mono px-2 py-0.5 rounded border font-semibold"
                        style={{
                          backgroundColor: currentTheme.colors.badgeInfoBg,
                          color: currentTheme.colors.badgeInfoText,
                          borderColor: currentTheme.colors.badgeInfoBorder,
                        }}
                      >
                        sandbox-dev01 (UAT)
                      </span>
                      <span>Destination:</span>
                      <span
                        className="font-mono px-2 py-0.5 rounded border font-semibold"
                        style={{
                          backgroundColor: currentTheme.colors.badgeSuccessBg,
                          color: currentTheme.colors.badgeSuccessText,
                          borderColor: currentTheme.colors.badgeSuccessBorder,
                        }}
                      >
                        prod-production (Target)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      className="text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors"
                      style={{
                        backgroundColor: currentTheme.colors.bgSubtle,
                        borderColor: currentTheme.colors.line,
                        color: currentTheme.colors.inkSecondary,
                      }}
                    >
                      <RefreshCw size={12} className="inline mr-1" /> Refresh
                    </button>
                    <button
                      className="text-xs px-3.5 py-1.5 rounded-lg font-bold shadow-sm transition-colors"
                      style={{
                        backgroundColor: currentTheme.colors.accent,
                        color: currentTheme.colors.accentText,
                      }}
                    >
                      New Retrieval
                    </button>
                  </div>
                </div>

                {/* 4 Stat Cards in /app */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {/* Stat 1 */}
                  <div
                    className="rounded-xl border p-4 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: currentTheme.colors.inkMuted }}>
                      Manifest Scope
                    </span>
                    <div className="text-2xl font-extrabold mt-1 mb-2" style={{ color: currentTheme.colors.ink }}>
                      148 Items
                    </div>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: currentTheme.colors.inkSecondary }}>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          backgroundColor: currentTheme.colors.badgeInfoBg,
                          color: currentTheme.colors.badgeInfoText,
                          borderColor: currentTheme.colors.badgeInfoBorder,
                        }}
                      >
                        24 Apex · 12 Objects · 8 Flows
                      </span>
                    </div>
                  </div>

                  {/* Stat 2 */}
                  <div
                    className="rounded-xl border p-4 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: currentTheme.colors.inkMuted }}>
                      Delta Status
                    </span>
                    <div className="text-2xl font-extrabold mt-1 mb-2" style={{ color: currentTheme.colors.ink }}>
                      18 Changed
                    </div>
                    <div className="flex items-center gap-1.5 text-xs flex-wrap">
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          backgroundColor: currentTheme.colors.badgeSuccessBg,
                          color: currentTheme.colors.badgeSuccessText,
                          borderColor: currentTheme.colors.badgeSuccessBorder,
                        }}
                      >
                        +4 Added
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          backgroundColor: currentTheme.colors.badgeWarnBg,
                          color: currentTheme.colors.badgeWarnText,
                          borderColor: currentTheme.colors.badgeWarnBorder,
                        }}
                      >
                        ~12 Modified
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          backgroundColor: currentTheme.colors.badgeErrorBg,
                          color: currentTheme.colors.badgeErrorText,
                          borderColor: currentTheme.colors.badgeErrorBorder,
                        }}
                      >
                        -2 Deleted
                      </span>
                    </div>
                  </div>

                  {/* Stat 3 */}
                  <div
                    className="rounded-xl border p-4 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: currentTheme.colors.inkMuted }}>
                      Apex Test Suite
                    </span>
                    <div className="text-2xl font-extrabold mt-1 mb-2" style={{ color: currentTheme.colors.ink }}>
                      100% Pass
                    </div>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: currentTheme.colors.inkSecondary }}>
                      <CheckCircle2 size={14} style={{ color: currentTheme.colors.badgeSuccessText }} />
                      <span>36/36 tests succeeded in 8.4s</span>
                    </div>
                  </div>

                  {/* Stat 4 */}
                  <div
                    className="rounded-xl border p-4 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: currentTheme.colors.inkMuted }}>
                      Deployment Queue
                    </span>
                    <div className="text-2xl font-extrabold mt-1 mb-2" style={{ color: currentTheme.colors.ink }}>
                      Validated
                    </div>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: currentTheme.colors.inkSecondary }}>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: currentTheme.colors.accent }} />
                      <span>Ready for live org deploy</span>
                    </div>
                  </div>
                </div>

                {/* Metadata Diff Table in /app */}
                <div
                  className="rounded-xl border overflow-hidden shadow-sm mb-6"
                  style={{
                    backgroundColor: currentTheme.colors.surface,
                    borderColor: currentTheme.colors.line,
                  }}
                >
                  <div
                    className="p-4 border-b flex items-center justify-between"
                    style={{ borderColor: currentTheme.colors.line, backgroundColor: currentTheme.colors.bgSubtle }}
                  >
                    <div className="flex items-center gap-2">
                      <GitCompare size={16} style={{ color: currentTheme.colors.accent }} />
                      <span className="font-bold text-sm" style={{ color: currentTheme.colors.ink }}>
                        Retrieved Component Diff Matrix
                      </span>
                    </div>
                    <span className="text-xs font-mono font-medium" style={{ color: currentTheme.colors.inkMuted }}>
                      Showing 4 of 18 changes
                    </span>
                  </div>

                  <div className="divide-y" style={{ borderColor: currentTheme.colors.line }}>
                    {/* Row 1 */}
                    <div className="p-3.5 flex items-center justify-between gap-4 text-xs font-mono flex-wrap">
                      <div className="flex items-center gap-3">
                        <span
                          className="px-2 py-0.5 rounded font-bold border text-[11px]"
                          style={{
                            backgroundColor: currentTheme.colors.badgeSuccessBg,
                            color: currentTheme.colors.badgeSuccessText,
                            borderColor: currentTheme.colors.badgeSuccessBorder,
                          }}
                        >
                          ADDED
                        </span>
                        <span className="font-bold" style={{ color: currentTheme.colors.ink }}>
                          ApexClass/OrderSyncService.cls
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <span style={{ color: currentTheme.colors.inkMuted }}>142 lines</span>
                        <span
                          className="px-2 py-0.5 rounded text-[11px] border font-sans font-semibold"
                          style={{
                            backgroundColor: currentTheme.colors.bgSubtle,
                            borderColor: currentTheme.colors.line,
                            color: currentTheme.colors.inkSecondary,
                          }}
                        >
                          Selected for Delta
                        </span>
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div className="p-3.5 flex items-center justify-between gap-4 text-xs font-mono flex-wrap">
                      <div className="flex items-center gap-3">
                        <span
                          className="px-2 py-0.5 rounded font-bold border text-[11px]"
                          style={{
                            backgroundColor: currentTheme.colors.badgeWarnBg,
                            color: currentTheme.colors.badgeWarnText,
                            borderColor: currentTheme.colors.badgeWarnBorder,
                          }}
                        >
                          MODIFIED
                        </span>
                        <span className="font-bold" style={{ color: currentTheme.colors.ink }}>
                          CustomObject/Account.object-meta.xml
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <span style={{ color: currentTheme.colors.inkMuted }}>+12 / -4 lines</span>
                        <span
                          className="px-2 py-0.5 rounded text-[11px] border font-sans font-semibold"
                          style={{
                            backgroundColor: currentTheme.colors.bgSubtle,
                            borderColor: currentTheme.colors.line,
                            color: currentTheme.colors.inkSecondary,
                          }}
                        >
                          Selected for Delta
                        </span>
                      </div>
                    </div>

                    {/* Row 3 */}
                    <div className="p-3.5 flex items-center justify-between gap-4 text-xs font-mono flex-wrap">
                      <div className="flex items-center gap-3">
                        <span
                          className="px-2 py-0.5 rounded font-bold border text-[11px]"
                          style={{
                            backgroundColor: currentTheme.colors.badgeWarnBg,
                            color: currentTheme.colors.badgeWarnText,
                            borderColor: currentTheme.colors.badgeWarnBorder,
                          }}
                        >
                          MODIFIED
                        </span>
                        <span className="font-bold" style={{ color: currentTheme.colors.ink }}>
                          PermissionSet/SalesOperationsAdmin.permissionset
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <span style={{ color: currentTheme.colors.inkMuted }}>+38 lines</span>
                        <span
                          className="px-2 py-0.5 rounded text-[11px] border font-sans font-semibold"
                          style={{
                            backgroundColor: currentTheme.colors.bgSubtle,
                            borderColor: currentTheme.colors.line,
                            color: currentTheme.colors.inkSecondary,
                          }}
                        >
                          Selected for Delta
                        </span>
                      </div>
                    </div>

                    {/* Row 4 */}
                    <div className="p-3.5 flex items-center justify-between gap-4 text-xs font-mono flex-wrap">
                      <div className="flex items-center gap-3">
                        <span
                          className="px-2 py-0.5 rounded font-bold border text-[11px]"
                          style={{
                            backgroundColor: currentTheme.colors.badgeErrorBg,
                            color: currentTheme.colors.badgeErrorText,
                            borderColor: currentTheme.colors.badgeErrorBorder,
                          }}
                        >
                          DELETED
                        </span>
                        <span className="font-bold" style={{ color: currentTheme.colors.ink }}>
                          ApexClass/LegacyPricingEngine.cls
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <span style={{ color: currentTheme.colors.inkMuted }}>-320 lines</span>
                        <span
                          className="px-2 py-0.5 rounded text-[11px] border font-sans font-semibold"
                          style={{
                            backgroundColor: currentTheme.colors.bgSubtle,
                            borderColor: currentTheme.colors.line,
                            color: currentTheme.colors.inkMuted,
                          }}
                        >
                          Destructive Change
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Split: Subtle Code Diff Viewer & CLI Terminal */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-2">
                  {/* Subtle Code Diff Viewer */}
                  <div
                    className="rounded-xl border overflow-hidden shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <div
                      className="p-3 border-b flex items-center justify-between text-xs font-semibold"
                      style={{ borderColor: currentTheme.colors.line, backgroundColor: currentTheme.colors.bgSubtle }}
                    >
                      <div className="flex items-center gap-2">
                        <FileCode size={14} style={{ color: currentTheme.colors.accent }} />
                        <span style={{ color: currentTheme.colors.ink }}>Diff: OrderSyncService.cls</span>
                      </div>
                      <span className="text-[11px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>
                        Unified View (Pastel Highlights)
                      </span>
                    </div>

                    <div className="p-3 font-mono text-xs leading-relaxed space-y-1 overflow-x-auto">
                      <div className="text-slate-400 select-none">@@ -42,6 +42,8 @@ public with sharing class OrderSyncService &#123;</div>
                      <div style={{ color: currentTheme.colors.inkSecondary }}>&nbsp;&nbsp;public static void syncOrders(List&lt;Id&gt; orderIds) &#123;</div>
                      <div
                        className="rounded px-2 py-1 font-semibold flex items-center gap-2"
                        style={{
                          backgroundColor: currentTheme.colors.diffDelBg,
                          color: currentTheme.colors.diffDelText,
                          borderLeft: `3px solid ${currentTheme.colors.diffDelBorder}`,
                        }}
                      >
                        <span>-</span>
                        <span>HttpCallout.sendLegacyPayload(orderIds, true);</span>
                      </div>
                      <div
                        className="rounded px-2 py-1 font-semibold flex items-center gap-2"
                        style={{
                          backgroundColor: currentTheme.colors.diffAddBg,
                          color: currentTheme.colors.diffAddText,
                          borderLeft: `3px solid ${currentTheme.colors.diffAddBorder}`,
                        }}
                      >
                        <span>+</span>
                        <span>EventBus.publish(new OrderSyncEvent__e(Payload__c = jsonString));</span>
                      </div>
                      <div
                        className="rounded px-2 py-1 font-semibold flex items-center gap-2"
                        style={{
                          backgroundColor: currentTheme.colors.diffAddBg,
                          color: currentTheme.colors.diffAddText,
                          borderLeft: `3px solid ${currentTheme.colors.diffAddBorder}`,
                        }}
                      >
                        <span>+</span>
                        <span>TelemetryLogger.info('Published async order batch: ' + orderIds.size());</span>
                      </div>
                      <div style={{ color: currentTheme.colors.inkSecondary }}>&nbsp;&nbsp;&#125;</div>
                    </div>
                  </div>

                  {/* CLI Terminal Panel */}
                  <div
                    className="rounded-xl border overflow-hidden shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.terminalBg,
                      borderColor: currentTheme.colors.terminalLine,
                      color: currentTheme.colors.terminalText,
                    }}
                  >
                    <div
                      className="p-3 border-b flex items-center justify-between text-xs font-semibold"
                      style={{ borderColor: currentTheme.colors.terminalLine, backgroundColor: "rgba(0,0,0,0.2)" }}
                    >
                      <div className="flex items-center gap-2">
                        <Terminal size={14} style={{ color: currentTheme.colors.accent }} />
                        <span>sf CLI Integrated Console</span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400">● Live Stream</span>
                    </div>

                    <div className="p-3 font-mono text-xs leading-relaxed space-y-1.5 opacity-90">
                      <div className="text-sky-300">$ sf project deploy validate --manifest package.xml -o prod-production</div>
                      <div className="text-slate-400">[10:14:02] Resolving 148 metadata components...</div>
                      <div className="text-slate-400">[10:14:05] Uploading deployment payload (2.4 MB)...</div>
                      <div className="text-emerald-400 font-semibold">✔ Job Id: 0Af5e00000XyZ123 · Status: Succeeded</div>
                      <div className="text-slate-300">Component Failures: 0 | Test Failures: 0 | Run Time: 11.2s</div>
                      <div className="text-amber-300">Ready to trigger deploy start --job-id 0Af5e00000XyZ123</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: LANDING / MARKETING PAGE MOCKUP */}
            {(activeTab === "all" || activeTab === "landing") && (
              <div>
                <div className="flex items-center justify-between mb-4 pt-6 border-t" style={{ borderColor: currentTheme.colors.line }}>
                  <div className="flex items-center gap-2">
                    <Laptop size={18} style={{ color: currentTheme.colors.accent }} />
                    <h3 className="text-lg font-bold tracking-tight" style={{ color: currentTheme.colors.ink }}>
                      2. Marketing & Landing Site (toolkit.amitbhardwaj.co.uk) Live Simulation
                    </h3>
                  </div>
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-md border font-semibold"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                      color: currentTheme.colors.inkMuted,
                    }}
                  >
                    Homepage Hero & Cards
                  </span>
                </div>

                {/* Hero Showcase inside Mockup */}
                <div
                  className="rounded-2xl border p-8 md:p-12 text-center mb-6 shadow-sm"
                  style={{
                    backgroundColor: currentTheme.colors.surface,
                    borderColor: currentTheme.colors.line,
                  }}
                >
                  <div
                    className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold mb-4"
                    style={{
                      backgroundColor: currentTheme.colors.accentLight,
                      color: currentTheme.colors.accent,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <Zap size={14} />
                    <span>PRECISION SALESFORCE DEVOPS ENGINE</span>
                  </div>

                  <h2
                    className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 max-w-3xl mx-auto leading-tight"
                    style={{ color: currentTheme.colors.ink }}
                  >
                    Deploy Salesforce Metadata with Surgical Precision.
                  </h2>

                  <p
                    className="text-base md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed"
                    style={{ color: currentTheme.colors.inkSecondary }}
                  >
                    Manifest generator, chunked retrievals, and deterministic diff comparisons with zero black-box magic. Built for Salesforce architects who demand total control.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      className="px-6 py-2.5 rounded-xl font-bold shadow-md transition-all text-sm"
                      style={{
                        backgroundColor: currentTheme.colors.accent,
                        color: currentTheme.colors.accentText,
                      }}
                    >
                      Start Free Trial <ArrowRight size={14} className="inline ml-1.5" />
                    </button>
                    <button
                      className="px-6 py-2.5 rounded-xl font-semibold border transition-all text-sm"
                      style={{
                        backgroundColor: currentTheme.colors.bgSubtle,
                        borderColor: currentTheme.colors.line,
                        color: currentTheme.colors.ink,
                      }}
                    >
                      Explore Documentation
                    </button>
                  </div>
                </div>

                {/* 3 Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div
                    className="rounded-xl border p-5 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center mb-3 border"
                      style={{
                        backgroundColor: currentTheme.colors.accentLight,
                        borderColor: currentTheme.colors.line,
                        color: currentTheme.colors.accent,
                      }}
                    >
                      <Layers size={20} />
                    </div>
                    <h4 className="font-bold text-base mb-1" style={{ color: currentTheme.colors.ink }}>
                      Chunked Retrievals
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: currentTheme.colors.inkSecondary }}>
                      Split massive org metadata manifests automatically by metadata type. Never time out on 10,000+ custom field retrievals.
                    </p>
                  </div>

                  <div
                    className="rounded-xl border p-5 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center mb-3 border"
                      style={{
                        backgroundColor: currentTheme.colors.badgeSuccessBg,
                        borderColor: currentTheme.colors.badgeSuccessBorder,
                        color: currentTheme.colors.badgeSuccessText,
                      }}
                    >
                      <GitCompare size={20} />
                    </div>
                    <h4 className="font-bold text-base mb-1" style={{ color: currentTheme.colors.ink }}>
                      Surgical Diff Engine
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: currentTheme.colors.inkSecondary }}>
                      Side-by-side XML and Apex diffs. Generate targeted delta deployment packages containing only modified components.
                    </p>
                  </div>

                  <div
                    className="rounded-xl border p-5 shadow-sm"
                    style={{
                      backgroundColor: currentTheme.colors.surface,
                      borderColor: currentTheme.colors.line,
                    }}
                  >
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center mb-3 border"
                      style={{
                        backgroundColor: currentTheme.colors.badgeInfoBg,
                        borderColor: currentTheme.colors.badgeInfoBorder,
                        color: currentTheme.colors.badgeInfoText,
                      }}
                    >
                      <Shield size={20} />
                    </div>
                    <h4 className="font-bold text-base mb-1" style={{ color: currentTheme.colors.ink }}>
                      Sandboxed Isolation
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: currentTheme.colors.inkSecondary }}>
                      Strict file-level multi-tenant isolation. Your org credentials, auth tokens, and code manifests never touch external cloud servers.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: COLOR TOKEN INSPECTOR */}
            {(activeTab === "all" || activeTab === "tokens") && (
              <div className="pt-6 border-t mt-8" style={{ borderColor: currentTheme.colors.line }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sliders size={18} style={{ color: currentTheme.colors.accent }} />
                    <h3 className="text-lg font-bold tracking-tight" style={{ color: currentTheme.colors.ink }}>
                      3. Color Tokens & CSS Variables Spec
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-medium" style={{ color: currentTheme.colors.inkMuted }}>
                    Ready for single-click rollout
                  </span>
                </div>

                <div
                  className="rounded-xl border p-5 shadow-sm"
                  style={{
                    backgroundColor: currentTheme.colors.surface,
                    borderColor: currentTheme.colors.line,
                  }}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.bg, borderColor: currentTheme.colors.line }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.ink }}>Canvas BG</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.bg}</span>
                    </div>

                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.surface, borderColor: currentTheme.colors.line }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.ink }}>Card Surface</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.surface}</span>
                    </div>

                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.accent }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.ink }}>Primary Accent</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.accent}</span>
                    </div>

                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.badgeSuccessBg, borderColor: currentTheme.colors.badgeSuccessBorder }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.badgeSuccessText }}>Pastel Mint</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.badgeSuccessBg}</span>
                    </div>

                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.badgeWarnBg, borderColor: currentTheme.colors.badgeWarnBorder }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.badgeWarnText }}>Pastel Amber</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.badgeWarnBg}</span>
                    </div>

                    <div className="p-3 rounded-lg border text-center" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                      <div className="h-8 rounded-md mb-2 border shadow-sm mx-auto w-full" style={{ backgroundColor: currentTheme.colors.badgeErrorBg, borderColor: currentTheme.colors.badgeErrorBorder }} />
                      <span className="text-[11px] font-bold block" style={{ color: currentTheme.colors.badgeErrorText }}>Pastel Rose</span>
                      <span className="text-[10px] font-mono" style={{ color: currentTheme.colors.inkMuted }}>{currentTheme.colors.badgeErrorBg}</span>
                    </div>
                  </div>

                  {/* Highlights Bullet points */}
                  <div className="p-4 rounded-lg border" style={{ backgroundColor: currentTheme.colors.bgSubtle, borderColor: currentTheme.colors.line }}>
                    <h5 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: currentTheme.colors.ink }}>
                      Why this theme solves the "Too Dark" problem:
                    </h5>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs" style={{ color: currentTheme.colors.inkSecondary }}>
                      {currentTheme.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={14} style={{ color: currentTheme.colors.accent }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Call to Action for Approval */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-8 text-center max-w-3xl mx-auto shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Ready To Apply Your Preferred Theme?
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-xl mx-auto">
              Select your favorite candidate above and click the button below to copy your approval. As soon as you give the word in chat, we will update the global CSS tokens across both the landing site and the Next.js /app application!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                onClick={handleCopyApproval}
                size="lg"
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 shadow-xl flex items-center gap-2"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Copied Approval Command!" : `I Approve ${currentTheme.name.split(":")[0]}`}
              </Button>
              <a href="/app" target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg" className="gap-2">
                  Open Current /app In New Tab <ExternalLink size={16} />
                </Button>
              </a>
            </div>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
