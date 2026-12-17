import { PageLayout } from "@/components/PageLayout";
import { Testimonials } from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Database,
  GitCompare,
  Plug,
  Rocket,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const STAGES = [
  {
    icon: Plug,
    badgeClass: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    title: "Connect",
    text: "Register sandboxes and production orgs with an SFDX auth URL. Health, API version, and org type are verified and cached.",
  },
  {
    icon: Database,
    badgeClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    title: "Retrieve",
    text: "Generate or paste package.xml per org, validate against the CLI and target org, and retrieve in chunked streams.",
  },
  {
    icon: ArrowLeftRight,
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    title: "Compare",
    text: "File-level diff across workspaces, a real profile & permission set parity matrix, and a curated delta manifest.",
  },
  {
    icon: Rocket,
    badgeClass: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    title: "Deploy",
    text: "Pre-flight checks, tiered deploys that isolate failing components and retry, validation runs, and rollback snapshots.",
  },
];

const METRICS = [
  { value: "4-Stage", label: "Release Pipeline", sub: "Connect → Retrieve → Compare → Deploy", tone: "text-sky-400" },
  { value: "Zero", label: "Metadata Egress", sub: "Self-hosted sf CLI execution", tone: "text-emerald-400" },
  { value: "Tiered", label: "Auto-Retry Engine", sub: "Isolates & drops failing components", tone: "text-sky-400" },
  { value: "SHA-256", label: "Rollback Snapshots", sub: "Every delta & run archived", tone: "text-emerald-400" },
];

const STREAM_LOGS = [
  { time: "14:22:01", tag: "AUTH", tone: "text-sky-400", msg: "Verified OAuth session uat-sandbox (v62.0) -> prod-eu (v62.0)" },
  { time: "14:22:04", tag: "RETR", tone: "text-teal-400", msg: "Retrieved 142 components from package.xml in 2 chunks (3.1s)" },
  { time: "14:22:07", tag: "DIFF", tone: "text-indigo-400", msg: "Delta built: +18 ApexClass, ~4 Profile, -2 PermissionSet" },
  { time: "14:22:10", tag: "PREF", tone: "text-amber-400", msg: "Sanitized 3 user-specific references & validated test levels" },
  { time: "14:22:16", tag: "DEPL", tone: "text-emerald-400", msg: "Deploy 0Af8d000019xK2Q succeeded (RunLocalTests: 48/48 passed)" },
];

const DIFF_LINES = [
  { sign: " ", text: '<Profile xmlns="http://soap.sforce.com/2006/04/metadata">', cls: "text-slate-400" },
  { sign: " ", text: "  <fieldPermissions>", cls: "text-slate-400" },
  { sign: "-", text: "    <editable>false</editable>", cls: "bg-rose-500/15 text-rose-400" },
  { sign: "+", text: "    <editable>true</editable>", cls: "bg-emerald-500/15 text-emerald-400" },
  { sign: " ", text: "    <field>Account.SLA_Tier__c</field>", cls: "text-slate-200" },
  { sign: " ", text: "  </fieldPermissions>", cls: "text-slate-400" },
  { sign: "+", text: "  <classAccesses><apexClass>BillingSyncSvc</apexClass><enabled>true</enabled></classAccesses>", cls: "bg-emerald-500/15 text-emerald-400" },
];

export default function Index() {
  return (
    <PageLayout>
      {/* Split Hero with Architectural Dot Matrix & Live Metadata Diff Card */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 50% 50%, hsl(var(--border)) 1px, transparent 1.5px), radial-gradient(72rem 34rem at 50% -8%, hsl(var(--primary) / 0.08), transparent 65%)",
            backgroundSize: "24px 24px, 100% 100%",
          }}
        />
        <div className="container relative grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Self-hosted</span>
              <span className="text-border">·</span>
              <span className="font-mono text-[11px]">sf CLI v2</span>
              <span className="text-border">·</span>
              <span>Zero metadata egress</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl">
              Ship Salesforce metadata <span className="text-primary">without the guesswork</span>.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Connect two orgs, retrieve only what matters, inspect real profile and XML diffs, and deploy a curated delta — with every run logged and recoverable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="https://app.deployorg.com/register">
                <Button size="lg">
                  Create an account
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </a>
              <a href="https://app.deployorg.com/login?next=%2Fapp">
                <Button size="lg" variant="outline">
                  Sign in
                </Button>
              </a>
              <a href="https://app.deployorg.com/guide">
                <Button size="lg" variant="ghost">
                  Read the guide
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Metadata Diff Preview Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] text-slate-200 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">Admin.profile-meta.xml</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                  <GitCompare className="h-3 w-3" /> DELTA READY
                </span>
              </div>
              <div className="space-y-1 p-4 font-mono text-xs leading-6">
                {DIFF_LINES.map((line, idx) => (
                  <div key={idx} className={`flex gap-3 rounded px-2 py-0.5 ${line.cls}`}>
                    <span className="w-3 shrink-0 select-none opacity-75">{line.sign}</span>
                    <span className="truncate">{line.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-slate-800 bg-[#0b1220] px-4 py-2.5 font-mono text-[11px] text-slate-400">
                <span>uat-sandbox → prod-eu</span>
                <span className="text-sky-400">14 components staged</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Proof / Metrics Strip */}
      <section className="border-b border-slate-800 bg-[#0b1220] py-8 text-slate-100">
        <div className="container grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className={`font-mono text-2xl font-extrabold tracking-tight sm:text-3xl ${m.tone}`}>{m.value}</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-100">{m.label}</div>
              <div className="text-[11px] text-slate-400">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline Stages + Live sf CLI Stream */}
      <section className="border-b border-border bg-muted/40 py-14 sm:py-16">
        <div className="container grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">Release Workflow</div>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              One screen per stage. Zero spreadsheet manifests.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every stage is deterministic, observable, and backed by your local Salesforce CLI binary.
            </p>
            <div className="mt-6 space-y-3 pt-2">
              {STAGES.map((s, i) => (
                <div key={s.title} className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-4 shadow-sm">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${s.badgeClass}`}>
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">{s.title}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-6">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] text-slate-200 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  <span>deployorg-pipeline-run.log</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  STREAMING
                </span>
              </div>
              <div className="space-y-2.5 p-4 font-mono text-xs">
                {STREAM_LOGS.map((row) => (
                  <div key={row.time} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="shrink-0 text-slate-500">{row.time}</span>
                    <span className={`w-12 shrink-0 font-semibold ${row.tone}`}>[{row.tag}]</span>
                    <span className="text-slate-200">{row.msg}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-800 px-4 py-3 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Full job record, structured events, and rollback bundle persisted.</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
              <div className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Want to see all capabilities?</span> Explore the full feature breakdown or read our release guides.
              </div>
              <Link to="/features" className="shrink-0 text-xs font-semibold text-primary hover:underline">
                Explore features →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Guarantees */}
      <section className="container py-14 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Deployment nuances handled
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tiered deploys, dependency resolution, user-reference sanitising, destructive-change gates, production confirmation, and test-level rules per metadata type.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Database className="h-4 w-4 text-primary" />
              Multi-user and multi-tenant
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Isolated workspaces per user, roles for company and platform admins, feature flags, plan limits, and a tamper-evident audit trail.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Terminal className="h-4 w-4 text-primary" />
              Observable end-to-end
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every retrieve, comparison, and deploy writes a job record, structured events, and a live log stream you can follow or export anytime.
            </p>
          </div>
        </div>
      </section>

      <Testimonials />
    </PageLayout>
  );
}
