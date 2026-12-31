import { useState, useMemo } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check, Download, Terminal, FileCode2, AlertTriangle, ArrowRight } from "lucide-react";

interface ErrorRule {
  id: string;
  label: string;
  patterns: RegExp[];
  cause: string;
  fixCommand: string;
  steps: string[];
}

const ERROR_RULES: ErrorRule[] = [
  {
    id: "deploy-failed",
    label: "SFDX: Deploy This Source to Org failed to run",
    patterns: [/deploy this source to org failed to run/i, /sf project deploy start/i],
    cause: "Usually caused by an expired org session, a missing transitive dependency in package.xml, an API version mismatch, or a VS Code Salesforce CLI extension path issue.",
    fixCommand: "sf org display --target-org myOrg && sf project deploy start --source-dir force-app --target-org myOrg --dry-run",
    steps: [
      "Verify the default org is still authenticated (`sf org display`). If expired, run `sf org login web`.",
      "Check `sfdx-project.json` `sourceApiVersion` matches or is ≤ your target org's API version.",
      "Run `--dry-run` from the terminal to reveal the full Metadata API component error masked by VS Code.",
    ],
  },
  {
    id: "retrieve-failed",
    label: "SFDX: Retrieve This Source from Org failed to run",
    patterns: [/retrieve this source from org failed to run/i, /no such entity/i],
    cause: "The CLI cannot locate the requested metadata member, the component name/namespace is misspelled, or `.sf`/`.sfdx` local cache is locked.",
    fixCommand: "sf project retrieve start --manifest manifest/package.xml --target-org myOrg --verbose",
    steps: [
      "Check for typos in `package.xml` metadata type names (e.g. `ApexClass` not `ApexClasss`).",
      "For managed package components, include the namespace prefix (`ns__ComponentName`).",
      "Clear stale `.sf` / `.sfdx` cache files if the retrieve hangs or fails on unchanged files.",
    ],
  },
  {
    id: "auth-expired",
    label: "Expired access/refresh token (401 / RefreshTokenAuthError)",
    patterns: [/expired access\/refresh token/i, /invalid_grant/i, /RefreshTokenAuthError/i, /401/],
    cause: "The OAuth session or refresh token was revoked, expired, or invalidated by a Salesforce password reset / My Domain change.",
    fixCommand: "sf org login web --alias myOrg --set-default",
    steps: [
      "Re-authenticate via web OAuth or refresh your JWT / SFDX Auth URL.",
      "In CI/CD pipelines, verify the Connected App allows 'Refresh token is valid until revoked'.",
    ],
  },
  {
    id: "lock-row",
    label: "UNABLE_TO_LOCK_ROW",
    patterns: [/UNABLE_TO_LOCK_ROW/i, /unable to obtain exclusive access/i],
    cause: "Concurrent deployments, parallel Apex tests, or active automation are locking the same parent record or metadata container.",
    fixCommand: "sf project deploy start --manifest manifest/delta-package.xml --target-org myOrg --test-level RunLocalTests --wait 30",
    steps: [
      "Re-run the deployment outside peak batch/integration windows.",
      "In Setup → Apex Test Execution → Options, disable parallel test execution if tests share setup records.",
    ],
  },
  {
    id: "cross-ref",
    label: "INVALID_CROSS_REFERENCE_KEY / Not found in target",
    patterns: [/INVALID_CROSS_REFERENCE_KEY/i, /does not exist/i, /dependent class is invalid/i],
    cause: "A Flow, Profile, Permission Set, or Apex class references a field, object, or user/queue ID that does not exist in the target org.",
    fixCommand: "sf project deploy validate --manifest manifest/delta-package.xml --target-org myOrg --test-level RunLocalTests",
    steps: [
      "Include the missing referenced `CustomField` or `CustomObject` in the same delta `package.xml`.",
      "Replace hardcoded sandbox RecordType/Queue IDs in Flows with DeveloperName lookups.",
    ],
  },
  {
    id: "validation-exception",
    label: "FIELD_CUSTOM_VALIDATION_EXCEPTION",
    patterns: [/FIELD_CUSTOM_VALIDATION_EXCEPTION/i],
    cause: "An Apex test inserted or updated a record that violated an active Validation Rule in the target org.",
    fixCommand: "sf apex run test --class-names MyTestClass --target-org myOrg --result-format human --code-coverage",
    steps: [
      "Inspect which Validation Rule fired in the test stack trace.",
      "Update test data factories to populate required fields, or bypass validation in test context via Custom Permission.",
    ],
  },
];

const METADATA_TYPES = [
  "ApexClass",
  "ApexTrigger",
  "LightningComponentBundle",
  "Flow",
  "CustomObject",
  "CustomField",
  "PermissionSet",
  "Profile",
  "Layout",
  "ValidationRule",
];

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </Button>
  );
}

export default function Tools() {
  // 1. SFDX Error Decoder state
  const [errorInput, setErrorInput] = useState(
    "Error: SFDX: Deploy This Source to Org failed to run"
  );

  const matchedRule = useMemo(() => {
    const trimmed = errorInput.trim();
    if (!trimmed) return null;
    return (
      ERROR_RULES.find((r) => r.patterns.some((p) => p.test(trimmed))) || {
        id: "generic",
        label: "Unrecognized SFDX / Metadata API Error",
        patterns: [],
        cause:
          "VS Code often masks the underlying Metadata API error behind a generic exit code 1. Run the command directly with --verbose or --json to expose the exact component failure.",
        fixCommand:
          "sf project deploy start --manifest manifest/package.xml --target-org myOrg --verbose --json",
        steps: [
          "Run the exact `sf` command in your terminal with `--verbose` to inspect the raw SOAP/REST response.",
          "Verify org authentication (`sf org display`) and `sourceApiVersion` in `sfdx-project.json`.",
          "Test with a minimal single-component `package.xml` to isolate whether the issue is org auth or a specific file.",
        ],
      }
    );
  }, [errorInput]);

  // 2. package.xml Generator state
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    "ApexClass",
    "LightningComponentBundle",
    "Flow",
  ]);
  const [membersInput, setMembersInput] = useState("*");
  const [apiVersion, setApiVersion] = useState("62.0");

  const toggleType = (typeName: string) => {
    setSelectedTypes((prev) =>
      prev.includes(typeName) ? prev.filter((t) => t !== typeName) : [...prev, typeName]
    );
  };

  const generatedXml = useMemo(() => {
    const members = membersInput
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean);
    const effectiveMembers = members.length > 0 ? members : ["*"];
    const blocks = selectedTypes
      .map((t) => {
        const memberLines = effectiveMembers
          .map((m) => `    <members>${m}</members>`)
          .join("\n");
        return `  <types>\n${memberLines}\n    <name>${t}</name>\n  </types>`;
      })
      .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>\n<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n${blocks}\n  <version>${apiVersion}</version>\n</Package>\n`;
  }, [selectedTypes, membersInput, apiVersion]);

  const xmlWarnings = useMemo(() => {
    const warnings: string[] = [];
    if (selectedTypes.length === 0) warnings.push("Select at least one metadata type.");
    if (selectedTypes.includes("CustomField") && membersInput.trim() === "*") {
      warnings.push("Wildcard (*) does not retrieve all CustomFields; specify Object.Field__c or include CustomObject.");
    }
    if (selectedTypes.includes("Profile") && !selectedTypes.includes("CustomObject")) {
      warnings.push("Tip: Include CustomObject/CustomField alongside Profile to avoid asymmetric FLS retrieval.");
    }
    return warnings;
  }, [selectedTypes, membersInput]);

  const downloadXml = () => {
    const blob = new Blob([generatedXml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "package.xml";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PageLayout>
      <section className="py-24 md:py-32">
        <div className="container max-w-5xl space-y-16">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-mono uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded mb-4">
              Free Salesforce DevOps Utilities
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              SFDX Error Decoder &amp; <code className="text-primary">package.xml</code> Generator
            </h1>
            <p className="text-lg text-muted-foreground">
              Diagnose cryptic Salesforce CLI failures and build clean delta manifests in seconds — 100% client-side with zero metadata egress.
            </p>
          </div>

          {/* Tool 1: SFDX Error Decoder */}
          <div id="error-decoder" className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-primary" />
              <h2 className="text-xl md:text-2xl font-semibold">1. SFDX / sf CLI Error Decoder</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ERROR_RULES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setErrorInput(r.label)}
                  className="text-xs px-2.5 py-1.5 rounded-md border border-border bg-muted/40 hover:bg-muted text-foreground transition-colors"
                >
                  {r.label}
                </button>
              ))}
            </div>

            <textarea
              value={errorInput}
              onChange={(e) => setErrorInput(e.target.value)}
              rows={3}
              placeholder="Paste your sf / sfdx CLI or VS Code error message here..."
              className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {matchedRule && (
              <div className="rounded-lg border border-border bg-muted/30 p-5 space-y-4">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-base">{matchedRule.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{matchedRule.cause}</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono uppercase text-muted-foreground">Recommended CLI Fix</span>
                    <CopyButton text={matchedRule.fixCommand} label="Copy Command" />
                  </div>
                  <pre className="rounded-md bg-background border border-border p-3 text-xs font-mono overflow-x-auto">
                    {matchedRule.fixCommand}
                  </pre>
                </div>

                <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
                  {matchedRule.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Tool 2: package.xml Generator */}
          <div id="package-xml" className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <FileCode2 className="h-5 w-5 text-primary" />
              <h2 className="text-xl md:text-2xl font-semibold">2. Interactive package.xml Manifest Generator</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Metadata Types</label>
                  <div className="flex flex-wrap gap-2">
                    {METADATA_TYPES.map((t) => {
                      const active = selectedTypes.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleType(t)}
                          className={`text-xs font-mono px-2.5 py-1.5 rounded-md border transition-colors ${
                            active
                              ? "border-primary bg-primary/15 text-primary font-semibold"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Members (comma-separated or *)</label>
                    <input
                      type="text"
                      value={membersInput}
                      onChange={(e) => setMembersInput(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">API Version</label>
                    <select
                      value={apiVersion}
                      onChange={(e) => setApiVersion(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-mono"
                    >
                      <option value="62.0">62.0</option>
                      <option value="61.0">61.0</option>
                      <option value="60.0">60.0</option>
                      <option value="59.0">59.0</option>
                    </select>
                  </div>
                </div>

                {xmlWarnings.length > 0 && (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs space-y-1">
                    {xmlWarnings.map((w, i) => (
                      <p key={i}>{w}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-muted-foreground">Generated package.xml</span>
                  <div className="flex items-center gap-2">
                    <CopyButton text={generatedXml} label="Copy XML" />
                    <Button type="button" variant="outline" size="sm" onClick={downloadXml} className="gap-1.5">
                      <Download className="h-3.5 w-3.5" /> Download
                    </Button>
                  </div>
                </div>
                <pre className="rounded-lg border border-border bg-background p-4 text-xs font-mono overflow-x-auto max-h-80">
                  {generatedXml}
                </pre>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Want automated delta manifests, profile parity, and SHA-256 rollbacks?</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Start free on DeployOrg with 1 project, 2 orgs, and full <code className="text-xs">sf</code> CLI transparency.
              </p>
            </div>
            <Button asChild>
              <a href="https://app.deployorg.com" className="gap-2 shrink-0">
                Try DeployOrg Free <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
