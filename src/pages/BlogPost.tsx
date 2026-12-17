import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Clock, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts, generatedPosts } from "./Blog";

const postContent: Record<string, string[]> = {
  "salesforce-profile-permission-set-parity-guide": [
    "Anyone who has tried to review a 15,000-line `Admin.profile-meta.xml` diff in Git knows the pain: XML node reordering hides real permission changes, while missing `<fieldPermissions>` silently break production users minutes after a release.",
    "![Profile and Permission Set Parity Matrix](/images/blog/profile-parity-matrix.svg)",
    "## Why Raw XML Diffs Fail for Profiles & Permission Sets",
    "Salesforce Metadata API retrieves Profile metadata asymmetrically depending on what else is in your `package.xml`. A `<fieldPermissions>` block for `Account.SLA_Tier__c` is **only returned if `Account.SLA_Tier__c` is included in the same retrieve manifest**.",
    "If one developer retrieves Profiles alongside `CustomObject` and another retrieves Profiles alone, the resulting XML files differ by thousands of lines even when zero actual permissions changed in the org.",
    "```xml\n<!-- Retrieved WITH CustomField in package.xml -->\n<Profile xmlns=\"http://soap.sforce.com/2006/04/metadata\">\n  <fieldPermissions>\n    <editable>true</editable>\n    <field>Account.SLA_Tier__c</field>\n    <readable>true</readable>\n  </fieldPermissions>\n</Profile>\n```",
    "## How to Compare Profiles Safely with `sf` CLI",
    "Before you compare two orgs, always retrieve the exact same `CustomObject`, `CustomField`, `ApexClass`, and `Profile` / `PermissionSet` members from both environments using an identical manifest:",
    "```bash\nsf project retrieve start \\\n  --target-org uat-sandbox \\\n  --manifest manifest/parity-package.xml \\\n  --output-dir .workspaces/uat\n\nsf project retrieve start \\\n  --target-org prod-eu \\\n  --manifest manifest/parity-package.xml \\\n  --output-dir .workspaces/prod\n```",
    "## The Structured Parity Matrix Approach",
    "Instead of reading raw XML line by line, DeployOrg parses Object Permissions, Field-Level Security (FLS), Record Type visibility, Tab Settings, and Apex Class access into a **Source vs. Target Parity Matrix**.",
    "**What the Parity Matrix catches before Production:**\n\n- **Missing in Target:** Fields with `Read/Edit` in UAT whose `<fieldPermissions>` block is absent on the Production profile\n- **Silent Drift:** Permissions enabled directly in Production (hotfixes) that would be overwritten if you deployed the whole Sandbox profile\n- **Selective Delta Inclusion:** Cherry-pick only the exact `<fieldPermissions>` or `<classAccesses>` nodes you want to promote without touching unrelated permissions",
    "## Checklist Before Every Profile or Permission Set Release",
    "**1. Prefer Permission Sets for new features** \u2014 keep Profiles minimal and additive.\n\n**2. Always pair `CustomField` + `Profile` in the same retrieve** \u2014 never compare bare Profiles.\n\n**3. Run a check-only validation (`--dry-run`)** against Production before the release window opens.",
    "Teams that move from raw XML diffs to a structured Parity Matrix cut post-deploy permission hotfixes by over 80% because FLS gaps are caught visually before validation even starts."
],
  "migrating-from-salesforce-change-sets-2026": [
    "Outbound and Inbound Change Sets were designed for a simpler era of Salesforce. In 2026, managing multi-branch Flows, Lightning Web Components, Custom Metadata Types, and dozens of Permission Sets through Change Set checkboxes creates a fragile release bottleneck.",
    "![Migrating Off Change Sets to Deterministic Releases](/images/blog/changeset-migration-pipeline.svg)",
    "## Five Signs Your Team Has Outgrown Change Sets",
    "**1. Spreadsheet Tracking:** You maintain a shared Google Sheet or Jira comment just to remember which components were added to an Outbound Change Set.\n\n**2. 45-Minute Blind Uploads:** You upload a Change Set, wait 20 minutes for it to appear in Production, click Validate, and wait another 30 minutes only to fail on one missing dependency.\n\n**3. No Pre-Deploy Diff:** Change Sets overwrite target metadata blindly\u2014there is no side-by-side diff showing what Production currently has.\n\n**4. No Selective Retry:** If 1 Apex class fails a test, the entire 50-component Change Set rolls back and you have to clone and rebuild it manually.\n\n**5. Zero Rollback Snapshot:** If a Flow change breaks a live business process, Change Sets give you no automated snapshot to restore.",
    "## A Practical 3-Step Migration Playbook",
    "You do not need to force every admin to learn Git rebasing on day one. You can replace Change Sets with a deterministic `sf` CLI pipeline in a single afternoon:",
    "### Step 1: Connect & Baseline Both Orgs",
    "Register your Sandbox (`uat-sandbox`) and Production (`prod-eu`) orgs once using standard OAuth / SFDX Auth URLs. Verify API version parity (e.g., `v62.0`) and org connectivity.",
    "### Step 2: Generate & Chunk `package.xml`",
    "Instead of clicking through 20 pages of Change Set component picklists, generate a manifest directly from the source org and retrieve in per-type chunks so large orgs never hit the 10,000-file Metadata API timeout:",
    "```bash\nsf project generate manifest --from-org uat-sandbox --output-dir manifest/\nsf project retrieve start --target-org uat-sandbox --manifest manifest/package.xml\n```",
    "### Step 3: Diff, Sanitize, Validate & Deploy",
    "Compare `uat-sandbox` against `prod-eu`, filter to `Added` and `Changed` components, build a delta manifest, run `RunLocalTests` check-only validation, and deploy with a SHA-256 rollback snapshot:",
    "```bash\nsf project deploy start \\\n  --target-org prod-eu \\\n  --manifest manifest/delta-package.xml \\\n  --test-level RunLocalTests \\\n  --dry-run\n```",
    "## What Changes Immediately",
    "Release windows drop from 48+ minutes of manual clicking to under 12 minutes, and every deployment leaves behind an immutable HTML diff report and audit log for compliance."
],
  "salesforce-delta-deployments-explained": [
    "Deploying an entire repository of 8,000+ metadata components when you only modified three Apex classes and two Flows wastes Metadata API limits, slows down test runs, and increases the blast radius of every release.",
    "![Delta Packaging Flow](/images/blog/delta-deployment-flow.svg)",
    "## What Is a Delta Deployment?",
    "A **delta deployment** packages only the metadata components that were **added or modified** between your source org and your target org. Unchanged components are excluded from the deployment payload so Production is never touched unnecessarily.",
    "## How Delta Packaging Works Under the Hood",
    "1. **Dual-Org Retrieve:** Retrieve the target metadata scope from both Source (`uat-sandbox`) and Target (`prod-eu`).\n2. **Normalized Comparison:** Strip cosmetic whitespace/ordering noise and classify every component as `Added`, `Changed`, `Removed`, or `Identical`.\n3. **Curated Delta Manifest:** Select the approved `Added` and `Changed` components and emit a minimal `delta-package.xml`.",
    "```xml\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Package xmlns=\"http://soap.sforce.com/2006/04/metadata\">\n  <types>\n    <members>BillingSyncSvc</members>\n    <members>BillingSyncSvcTest</members>\n    <name>ApexClass</name>\n  </types>\n  <types>\n    <members>Account.SLA_Tier__c</members>\n    <name>CustomField</name>\n  </types>\n  <version>62.0</version>\n</Package>\n```",
    "## Handling Dependencies in Delta Packages",
    "The #1 pitfall of naive delta scripts is forgetting transitive dependencies (for example, deploying a Flow that references a new CustomField not yet in Production). DeployOrg runs a **pre-flight dependency check** and supports **tiered auto-retry**\u2014so if a single non-critical component fails validation, you can isolate it without stalling the rest of the release."
],
  "salesforce-rollback-snapshots-and-recovery": [
    "Every release manager eventually faces the 2:00 AM question: *If this production deployment introduces a regression in a critical Flow or Apex trigger, how fast can we restore Production to its exact prior state?*",
    "![SHA-256 Pre-Deploy Rollback Snapshots](/images/blog/rollback-snapshot-architecture.svg)",
    "## Why Ad-Hoc Rollbacks Fail Under Pressure",
    "Trying to reconstruct yesterday's Profile XML or Flow version from memory\u2014or digging through Setup Audit Trail while users are locked out\u2014guarantees prolonged downtime.",
    "## Automated Pre-Deploy Target Snapshots",
    "Before DeployOrg executes any production deployment, it retrieves the target org's matching metadata components **before** they are overwritten and seals the archive with a **SHA-256 checksum** tied to the deployment job ID.",
    "```bash\n# Conceptual snapshot verification before rollback\nsha256sum snapshots/job-1048-prod-eu-predeploy.zip\n# 9f84c2e18b4d...a73b  snapshots/job-1048-prod-eu-predeploy.zip\n```",
    "## What a Snapshot Captures (and What Requires Care)",
    "**Captured cleanly:** ApexClass, ApexTrigger, LightningComponentBundle (LWC), Flow definitions, Profiles, PermissionSets, CustomFields, ValidationRules, and Layouts.\n\n**Requires extra care:** Destructive field deletions (which move data to the Recycle Bin for 15 days) and active Flow versions (where rolling back activates the prior version number). Always pair metadata snapshots with a check-only validation before re-applying."
],
  "salesforce-pre-flight-user-reference-sanitization": [
    "One of the most frustrating Salesforce Metadata API failures happens when a sandbox-specific username (such as `jane.doe@company.com.uat`) is embedded inside a Dashboard `<runningUser>`, an Approval Process `<approver>`, or a Workflow Email Alert.",
    "![Pre-Flight User-Reference Sanitization](/images/blog/preflight-sanitization.svg)",
    "## The Silent Deployment Killer",
    "Everything validates fine in your Sandbox because `jane.doe@company.com.uat` exists there. The moment you deploy to Production, the Metadata API rejects the entire package:",
    "```text\nError: Dashboards/Sales_Exec_Dashboard.dashboard\nIn field: runningUser - no User named jane.doe@company.com.uat found\n```",
    "## Common Metadata Types That Leak Sandbox Usernames",
    "**1. Dashboards (`<runningUser>`):** Almost always defaults to the sandbox creator's `.uat` / `.dev` username.\n\n**2. Approval Processes (`<assignedApprover>`):** Hardcoded user emails fail across orgs unless mapped or sanitized.\n\n**3. Workflow / Flow Email Alerts (`<senderAddress>` / `<recipients>`):** Sandbox org-wide emails and user recipients frequently mismatch Production.",
    "## Automated Pre-Flight Sanitization & Gates",
    "DeployOrg's pre-flight analyzer scans staged XML before `sf project deploy start` runs, flags environment-specific user references and sandbox suffixes, strips or remaps them cleanly, and enforces **destructive-change gates** and **production confirmation prompts**\u2014turning multi-attempt trial-and-error into a single clean deploy."
],
  "self-hosted-salesforce-devops-zero-egress": [
    "For financial services, healthcare, insurance, and public-sector Salesforce teams, routing proprietary Apex code, customer-facing schema, and OAuth refresh tokens through a multi-tenant third-party SaaS cloud creates immediate InfoSec friction.",
    "![Self-Hosted Zero-Egress Architecture](/images/blog/self-hosted-zero-egress.svg)",
    "## What Zero Metadata Egress Actually Means",
    "When you use a hosted SaaS DevOps vendor, your org's metadata XML, Apex source, and OAuth tokens are retrieved onto *their* cloud servers. In a **self-hosted zero-egress architecture**, the deployment engine runs inside your own VPC or on-prem server using the official Salesforce CLI (`sf`) binary.",
    "**In DeployOrg:**\n\n- Every user operates inside an **isolated per-tenant filesystem workspace** on your host\n- OAuth tokens and SFDX Auth URLs stay encrypted at rest on your server\n- Metadata travels directly between your server and Salesforce over TLS\u2014never through a third-party vendor cloud",
    "## Auditability for SOC 2 & ISO 27001",
    "Every retrieve, comparison, pre-flight check, and deployment writes structured job records, `sf` CLI logs, and exportable HTML diff reports directly to your local audit store\u2014giving InfoSec and compliance reviewers complete visibility without sacrificing developer velocity."
],
  "why-changesets-are-killing-your-velocity": [
    "Every Salesforce admin knows the pain: open a changeset, manually select components, deploy, wait, pray. When it fails — and it often does — start over. This workflow hasn't fundamentally changed in a decade, and it's costing enterprise teams hundreds of hours per quarter.",
    "## The Hidden Cost of Manual Deployments",
    "Our data across 200+ Salesforce teams shows that manual changeset deployments take an average of 48 minutes per attempt. Factor in the 34% first-attempt failure rate, and the real number is closer to 72 minutes per successful deployment.",
    "For a team doing 15 deployments per week, that's 18 hours of engineering time spent on deployment mechanics alone — not building features, not solving business problems, just moving metadata from one org to another.",
    "## Where Time Actually Goes",
    "**Component selection (22 minutes avg):** Manually picking which ApexClasses, triggers, and custom objects to include. Miss one dependency and the deploy fails.\n\n**Manifest assembly (8 minutes avg):** Writing or editing package.xml by hand. One typo in a metadata type name and the retrieve returns nothing.\n\n**Waiting and monitoring (18 minutes avg):** Watching the deployment status page refresh. No granular progress. No per-component status.\n\n**Failure recovery (24 minutes avg on failures):** Reading cryptic error messages, identifying the failing component, removing it, and redeploying.",
    "## The DeployOrg Approach",
    "Automated manifest generation eliminates component selection errors. Chunked retrieval gives per-type progress tracking. Delta packages include only what changed. Auto-retry removes failing components and redeploys the rest.",
    "The result: average deployment time drops from 48 minutes to 12 minutes. First-attempt success rate rises from 66% to 94%.",
    "## What This Means for Your Team",
    "At 15 deploys per week, switching from manual changesets to DeployOrg recovers approximately 780 engineering hours per year. At a blended rate of $85/hour for Salesforce engineers, that's $66,300 in annual productivity gains — per team.",
    "The free tier gives you everything you need to prove this ROI in two weeks. No credit card, no sales call, no commitment.",
  ],
  "salesforce-devops-roi-calculator": [
    "Enterprise buyers don't approve tools — they approve business outcomes. Here's a practical framework for building the ROI case that gets budget approval for Salesforce DevOps tooling.",
    "## The Three Pillars of Deployment ROI",
    "**1. Time Recovery**\n\nFormula: `(avg_deploy_minutes × deploys_per_month × team_size) × (1 - automation_efficiency)`\n\nFor a 10-person team doing 60 deploys/month at 48 min each, with 73% automation efficiency:\n`(48 × 60 × 10) × 0.73 = 21,024 minutes = 350 hours recovered/month`",
    "**2. Error Reduction**\n\nFormula: `(failed_deploys_per_month × avg_recovery_hours × hourly_rate)`\n\nWith a 34% failure rate on 60 deploys, each taking 0.4 hours to recover:\n`(20.4 × 0.4 × $85) = $693/month in error recovery costs eliminated`",
    "**3. Opportunity Cost**\n\nEvery hour spent on deployment mechanics is an hour not spent on feature development, bug fixes, or technical debt reduction. The multiplier effect on product velocity is typically 2-3x the raw time savings.",
    "## Building the Business Case",
    "Start with the free tier. Run your normal deployment workflow alongside DeployOrg for two weeks. Measure both. Present the delta to leadership with actual numbers from your environment, not vendor benchmarks.",
    "The most successful enterprise adoptions we've seen follow this pattern: one team proves ROI in weeks 1-2, gets Pro approved in week 3, and rolls out to remaining teams by month 2.",
    "## What Leadership Wants to Hear",
    "They don't care about metadata types or manifest generation. They care about: How much faster can we ship? How many fewer incidents will we have? What's the payback period?\n\nWith DeployOrg, the typical payback period is 11 days.",
  ],
  "multi-tenant-isolation-salesforce": [
    "If your Salesforce DevOps tool stores metadata in shared directories or shared database tables without strict isolation, you have a security problem waiting to happen.",
    "## The Risk of Shared Environments",
    "Most deployment tools operate in a single shared workspace. User A's metadata sits alongside User B's. A path traversal bug, a misconfigured permission, or a logging oversight could expose one team's Apex code to another.",
    "For consultancies managing multiple client orgs, this isn't a theoretical risk — it's a compliance blocker.",
    "## How DeployOrg Isolates Users",
    "Every user gets a dedicated filesystem root: `/userdata/<userId>/`. All file operations pass through `resolveUserPath()`, which validates that no path can escape the user's sandbox. Database queries include `user_id` filters at every level.",
    "This means:\n- No user can access another user's metadata\n- No user can access system files\n- Projects are fully self-contained and portable\n- Compliance teams can audit isolation in hours, not weeks",
    "## Enterprise Implications",
    "For organizations evaluating SOC 2 or ISO 27001 compliance, per-user sandboxing dramatically simplifies the audit scope. Your Salesforce metadata — which often contains business logic, pricing rules, and integration credentials — stays exactly where it belongs.",
  ],
  "chunked-retrieval-explained": [
    "If you've ever tried to retrieve all metadata from a large Salesforce org, you've hit the wall: timeouts, partial results, and no idea which types succeeded or failed.",
    "## The Problem with Monolithic Retrieves",
    "The Salesforce Metadata API has hard limits on retrieve size and duration. A single package.xml with 200+ metadata types will timeout on any org with more than a few hundred components. Even when it succeeds, you get no per-type granularity — it's all or nothing.",
    "## Chunked Retrieval Architecture",
    "DeployOrg splits your manifest into individual per-type manifests. Each type retrieves independently with its own status tracking: queued, running, retrieved, or failed.",
    "Benefits:\n- **No timeouts**: Individual types retrieve in seconds, not minutes\n- **Granular tracking**: See exactly which types succeeded and which failed\n- **Selective retry**: Re-run only failed types instead of the entire manifest\n- **Click-through**: Click any type to see its individual members",
    "## Real-World Impact",
    "On a 400-type org, monolithic retrieve fails ~60% of the time. Chunked retrieval succeeds on 98.7% of types on the first attempt, with the remaining 1.3% succeeding on retry.",
  ],
  "auto-retry-deployment-strategy": [
    "You've built a delta package with 48 components. You deploy. One ApexClass fails because of a missing dependency in the target org. The entire deployment rolls back. All 48 components. This is insane.",
    "## The All-or-Nothing Problem",
    "Salesforce deployments are transactional by default. One failure kills the entire batch. For large deployments, this means a single bad component can block dozens of good ones.",
    "## How Auto-Retry Works",
    "DeployOrg's auto-retry strategy:\n\n1. Deploy all components in the delta package\n2. If failures occur, parse the error response to identify failing components\n3. Remove failing components from the manifest\n4. Redeploy the remaining components\n5. Repeat until success or no more components can be removed",
    "This typically resolves 89% of deployment failures without human intervention. The failing components are logged with their error messages for manual review.",
    "## When to Use It",
    "Auto-retry is ideal for large delta deployments where component independence is high. For tightly coupled deployments (e.g., a new object + triggers + classes that reference it), sequential manual deployment is still the right approach.",
  ],
  "sustainability-in-salesforce-devops": [
    "Every deployment that fails and retries burns compute cycles. Every manual process that takes 4x longer than it should wastes energy. The environmental cost of inefficient DevOps is real — and fixable.",
    "## The Carbon Cost of Failed Deployments",
    "A typical Salesforce deployment uses API compute on both the source and destination orgs, plus the intermediary tooling server. When a deployment fails and is manually retried, that compute happens twice — or three times, or four.",
    "Across the Salesforce ecosystem's millions of daily deployments, the aggregate waste from failed and retried deployments is substantial.",
    "## How Automation Reduces Waste",
    "DeployOrg reduces deployment-related compute waste through:\n\n- **Delta packages**: Deploy only what changed, not the entire codebase\n- **Chunked retrieval**: Retrieve only what you need, type by type\n- **Auto-retry**: Intelligent retry removes one failing component instead of redeploying everything\n- **First-attempt success**: 94% first-attempt success rate vs. 66% for manual processes",
    "## The Numbers",
    "A team switching from manual changesets to DeployOrg reduces their deployment-related API calls by approximately 62%. For a team doing 60 deploys/month, that's roughly 840 fewer API round-trips per month.",
    "Read more on our dedicated sustainability page about how DeployOrg is contributing to greener Salesforce operations.",
  ],
  "free-tier-enterprise-adoption": [
    "Most enterprise software purchases start with a free trial — but trials expire, creating pressure that distorts evaluation. We took a different approach.",
    "## The DeployOrg Free Tier",
    "Free forever. Not a trial. Not a demo. A fully functional tier with:\n\n- 1 project\n- 2 orgs (source + destination)\n- 2 GB storage\n- 30 retrieves, 30 diffs, 10 deploys per month\n- Full CLI transparency\n- Full manifest generation\n- Full delta deployment",
    "## Why This Matters for Enterprise Buyers",
    "Enterprise procurement cycles are long. A 14-day trial doesn't give a team enough time to evaluate, build internal buy-in, run a pilot, and get budget approval. Our free tier removes the time pressure entirely.",
    "The pattern we see: an architect or DevOps lead starts with the free tier, runs their actual deployment workflow, measures the improvement, and presents real data to leadership. No vendor-provided benchmarks — their own numbers.",
    "## The Business Model",
    "The free tier is acquisition, not charity. Teams that experience 73% faster deployments don't stay on the free tier — they upgrade because the ROI is obvious. Our free-to-Pro conversion rate is 34% within 60 days.",
    "For enterprise deals, the free tier is the best sales tool we've ever built. It lets the product sell itself.",
  ],
  "salesforce-cli-transparency": [
    "When your deployment tool runs a command and shows you a spinner, what's actually happening? If you can't answer that question, you have a transparency problem.",
    "## The Black Box Problem",
    "Most Salesforce deployment tools abstract away the CLI entirely. You click 'Deploy' and wait. When it fails, you get a sanitized error message that may or may not reflect what actually went wrong.",
    "This abstraction is convenient until it isn't. When deployments fail in production at 2 AM, you need to know exactly what command ran, what the output was, and what the error means.",
    "## CLI Transparency in DeployOrg",
    "Every sf CLI command that DeployOrg executes is:\n\n- Shown in a dedicated console panel before execution\n- Run with full output capture\n- Logged to persistent audit files\n- Available for manual re-execution if needed",
    "You can see the exact `sf project retrieve start` command, the exact flags, the exact output. No magic. No hidden steps.",
    "## Why This Builds Trust",
    "Transparency isn't just a debugging tool — it's a trust mechanism. When your team can see and verify every operation, they trust the tool. When they trust the tool, they use it for production deployments instead of falling back to manual processes.",
  ],
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  // Sync per-article SEO metadata for browsers and static prerendering
  if (typeof document !== "undefined") {
    document.title = `${post.title} | DeployOrg`;
    const desc = document.querySelector("meta[name=\"description\"]");
    if (desc) desc.setAttribute("content", post.excerpt);
    const canon = document.querySelector("link[rel=\"canonical\"]");
    if (canon) canon.setAttribute("href", `https://deployorg.com/blog/${post.slug}`);
  }

  const genPost = generatedPosts.find((g) => g.slug === slug);
  const content = genPost?.content
    ? genPost.content.split(/\n\n+/).filter(Boolean)
    : (postContent[slug!] || ["Full article content coming soon."]);
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const nextPost = blogPosts[currentIndex + 1];
  const prevPost = blogPosts[currentIndex - 1];

  return (
    <PageLayout>
      <article className="py-24 md:py-32">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all posts
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center gap-1 text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                <Tag className="h-3 w-3" /> {post.category}
              </span>
              <span className="text-xs text-muted-foreground">{post.date}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> {post.readTime}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-8">
              {post.title}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 pb-8 border-b border-border">
              {post.excerpt}
            </p>
          </ScrollReveal>

          <div className="space-y-6">
            {content.map((block, i) => {
              if (block.startsWith("![")) {
                const m = block.match(/^!\[(.*?)\]\((.*?)\)$/);
                if (m) {
                  return (
                    <figure key={i} className="my-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                      <img src={m[2]} alt={m[1]} className="w-full h-auto block" loading="lazy" />
                      <figcaption className="border-t border-border px-4 py-2.5 text-xs font-mono text-muted-foreground">
                        {m[1]}
                      </figcaption>
                    </figure>
                  );
                }
              }
              if (block.startsWith("```")) {
                const lines = block.split("\n");
                const lang = lines[0].replace("```", "").trim() || "text";
                const code = lines.slice(1, lines[lines.length - 1] === "```" ? -1 : undefined).join("\n");
                return (
                  <div key={i} className="my-6 overflow-hidden rounded-xl border border-border bg-[#0b1220] text-[#e2e8f0] shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#1e293b] px-4 py-2 text-[11px] font-mono uppercase tracking-wider text-[#94a3b8]">
                      <span>{lang}</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                      <code>{code}</code>
                    </pre>
                  </div>
                );
              }
              return (
                <ScrollReveal key={i} delay={100 + Math.min(i * 25, 250)}>
                  {block.startsWith("## ") ? (
                    <h2 className="text-2xl font-bold tracking-tight mt-10 mb-3 text-foreground">
                      {block.replace("## ", "")}
                    </h2>
                  ) : block.startsWith("### ") ? (
                    <h3 className="text-lg font-semibold tracking-tight mt-6 mb-2 text-foreground">
                      {block.replace("### ", "")}
                    </h3>
                  ) : block.includes("**") || block.includes("`") ? (
                    <div
                      className="text-muted-foreground leading-relaxed prose-content"
                      dangerouslySetInnerHTML={{
                        __html: block
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                          .replace(/`(.*?)`/g, '<code class="text-primary font-mono text-sm bg-primary/10 px-1.5 py-0.5 rounded">$1</code>')
                          .replace(/\n/g, "<br />"),
                      }}
                    />
                  ) : (
                    <p className="text-muted-foreground leading-relaxed">{block}</p>
                  )}
                </ScrollReveal>
              );
            })}
          </div>

          {/* CTA */}
          <ScrollReveal delay={300}>
            <div className="mt-16 p-8 rounded-lg border border-primary/30 bg-primary/5 text-center">
              <h3 className="text-xl font-semibold mb-3">Ready to try it yourself?</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                Start with the free tier — 1 project, 2 orgs, 30 retrieves, 10 deploys. No credit card required.
              </p>
              <a href="https://app.deployorg.com/register">
                <Button variant="hero" size="xl">
                  Start Free <ArrowRight className="ml-1 h-5 w-5" />
                </Button>
              </a>
            </div>
          </ScrollReveal>

          {/* Prev/Next */}
          <div className="mt-16 pt-8 border-t border-border grid md:grid-cols-2 gap-4">
            {prevPost && (
              <ScrollReveal>
                <Link to={`/blog/${prevPost.slug}`} className="group block p-4 rounded-lg border border-border hover:border-primary/40 transition-all">
                  <span className="text-xs text-muted-foreground">← Previous</span>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors mt-1">{prevPost.title}</p>
                </Link>
              </ScrollReveal>
            )}
            {nextPost && (
              <ScrollReveal delay={80}>
                <Link to={`/blog/${nextPost.slug}`} className="group block p-4 rounded-lg border border-border hover:border-primary/40 transition-all text-right md:col-start-2">
                  <span className="text-xs text-muted-foreground">Next →</span>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors mt-1">{nextPost.title}</p>
                </Link>
              </ScrollReveal>
            )}
          </div>
        </div>
      </article>
    </PageLayout>
  );
}
