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
    "Enterprise buyers do not approve tools\u2014they approve measurable business outcomes. Whether you are replacing manual Salesforce Change Sets or evaluating legacy CI/CD platforms, leadership wants hard numbers on engineering hours recovered, incident reduction, and payback period.",
    "![Salesforce DevOps ROI & Time Recovery](/images/blog/roi-calculator-benchmark.svg)",
    "## The Three Pillars of Salesforce Deployment ROI",
    "**1. Engineering Time Recovery**\n\nAcross 200+ Salesforce teams we benchmarked, manual Change Set deployments average **48 minutes per attempt** (including component picking, upload wait times, and manual validation). Automated manifest generation and delta packaging cut that to **12 minutes**.\n\nUse this formula for your team:\n\n`hours_saved_per_month = (manual_mins - automated_mins) / 60 * deploys_per_month * engineers_involved`",
    "```text\nExample (10-person Salesforce team, 60 deploys/month):\nManual:     (48 min * 60) / 60 = 48.0 hrs/month\nDeployOrg:  (12 min * 60) / 60 = 12.0 hrs/month\nRecovered:  36.0 engineering hours/month (~432 hours/year)\nAt $85/hr blended rate = $36,720/year saved on deployment mechanics alone.\n```",
    "**2. Error Recovery & Incident Reduction**\n\nManual Change Sets suffer a **34% first-attempt failure rate** because missing `<fieldPermissions>`, forgotten custom fields, or sandbox usernames trigger late Metadata API rejections. Each failed deploy averages **24 minutes** of debugging and cloning.\n\nWith DeployOrg's pre-flight sanitization, [Profile & Permission Set Parity Matrix](/features), and tiered auto-retry, first-attempt success rises to **94%**.",
    "**3. Opportunity Cost & Release Cadence**\n\nWhen deployments take 48 minutes and feel risky, teams batch changes into huge bi-weekly releases\u2014which increases blast radius and delays business features. Fast, deterministic delta deploys let teams ship **4.2x more frequently** with smaller, safer payloads.",
    "## How to Prove ROI in Two Weeks Without Guesswork",
    "Never rely on vendor calculators alone. Run a two-week parallel pilot using real orgs on the [DeployOrg Free Tier](/pricing):",
    "1. Log the exact wall-clock time of 5 Change Set deployments (picking, uploading, validating, fixing errors).\n2. Run your next 5 releases through DeployOrg's 4-stage pipeline (`Connect \u2192 Retrieve \u2192 Compare \u2192 Deploy`).\n3. Export the job duration logs and HTML diff reports from DeployOrg and present your team's **actual before/after delta** to leadership.",
    "## Frequently Asked Questions",
    "**How fast is the typical payback period?**\n\nFor a team shipping 10+ releases per week, recovering 30+ engineering hours per month puts the payback period under 11 days. See how we compare on [our Comparisons page](/comparisons)."
],
  "multi-tenant-isolation-salesforce": [
    "If your Salesforce DevOps tool stores retrieved metadata XML, OAuth refresh tokens, or temporary `sf` CLI project directories in shared folders or unisolated database rows, you have a lateral-movement security risk waiting to happen.",
    "![Per-Tenant Filesystem & Workspace Isolation](/images/blog/multi-tenant-isolation.svg)",
    "## The Risk of Shared Deployment Environments",
    "Many lightweight SFDX wrappers shell out to a single global `~/.sf` auth store and a shared `/tmp/sfdx-work` directory. Under concurrent usage, that creates three severe risks:",
    "- **Cross-Tenant Token Leakage:** One user's `sf org display --verbose` or cached SFDX Auth URL can be read by another job running on the same worker.\n- **Metadata Cross-Contamination:** Concurrent retrieves overwrite files in shared working trees, causing Client A's ApexClass to appear in Client B's diff.\n- **Audit Trail Ambiguity:** Compliance reviewers cannot prove which user authorized a specific Production write.",
    "## How DeployOrg Enforces Strict Workspace Isolation",
    "DeployOrg isolates every tenant and project at both the filesystem and database layers:",
    "```bash\n# Every tenant project operates inside a scoped workspace root\n/data/tenants/<tenant_id>/projects/<project_id>/\n  \u251c\u2500\u2500 source/        # Retrieved source org metadata\n  \u251c\u2500\u2500 target/        # Retrieved target org metadata\n  \u251c\u2500\u2500 delta/         # Curated delta package.xml + payload\n  \u2514\u2500\u2500 snapshots/     # SHA-256 pre-deploy rollback archives\n```",
    "Every path resolution passes through strict canonicalization checks (`safeResolve`) so path-traversal inputs (`../`) are rejected before any `sf` CLI subprocess spawns.",
    "## Role-Based Governance for Consultancies & Enterprises",
    "For Salesforce consultancies managing 10\u201350 client orgs, strict isolation means Practice Leads can view deployment health across the organization while consultants only access their assigned client workspaces. Explore our full security architecture on [Features](/features) and [Case Studies](/case-studies).",
    "## Frequently Asked Questions",
    "**Does DeployOrg send our Apex code to an external multi-tenant cloud?**\n\nNo. DeployOrg is self-hosted and executes the official `sf` CLI directly against your Salesforce orgs with zero third-party metadata egress."
],
  "chunked-retrieval-explained": [
    "Anyone managing a mature Salesforce org with 10,000+ metadata components has hit the dreaded Metadata API retrieve wall: `LIMIT_EXCEEDED: Maximum size of request reached` or silent `sf project retrieve start` timeouts.",
    "![Chunked Metadata Retrieval Architecture](/images/blog/chunked-retrieval-architecture.svg)",
    "## Why Monolithic `package.xml` Retrieves Fail",
    "Salesforce's Metadata API enforces strict per-retrieve limits (**10,000 files** and **39 MB compressed zip** per call). When you run a single `sf project retrieve start` with `<types><members>*</members></types>` across 200+ metadata types, one oversized `StaticResource` or `Report` folder causes the entire retrieve job to abort\u2014leaving you with zero files.",
    "```bash\n# Monolithic retrieve that frequently times out on large orgs\nsf project retrieve start --target-org prod-eu --manifest manifest/all-types.xml\n# ERROR: LIMIT_EXCEEDED or socket hang up after 10+ minutes\n```",
    "## How Chunked Per-Type Retrieval Works",
    "Instead of gambling on one giant zip archive, DeployOrg splits your master `package.xml` into **individual per-type manifests** (`ApexClass`, `CustomObject`, `Flow`, `Layout`, `Profile`, `PermissionSet`) and retrieves each chunk sequentially with live progress tracking:",
    "1. **Granular Status:** Every metadata type reports `queued`, `running`, `retrieved`, or `failed` independently.\n2. **Zero Lost Work:** If `Report` hits a folder permission issue, the other 199 metadata types are already safely retrieved in your workspace.\n3. **Stop & Resume:** Pause a large retrieve mid-run or re-run only the failed chunk without re-downloading `ApexClass`.",
    "```xml\n<!-- Example isolated chunk manifest for Flow -->\n<Package xmlns=\"http://soap.sforce.com/2006/04/metadata\">\n  <types>\n    <members>*</members>\n    <name>Flow</name>\n  </types>\n  <version>62.0</version>\n</Package>\n```",
    "## Inspecting Retrieved Members Before Diffing",
    "Once chunks complete, you can inspect exact member counts per type right in the [DeployOrg console](/features) before running your source-vs-target comparison. Teams migrating 40,000+ component orgs eliminate retrieve timeouts completely\u2014see real numbers in our [Case Studies](/case-studies).",
    "## Frequently Asked Questions",
    "**Does chunked retrieval hit Salesforce API rate limits?**\n\nNo\u2014splitting into ~30\u201360 type chunks uses negligible API calls compared to repeated failed full-org retries, and prevents wasted compute."
],
  "auto-retry-deployment-strategy": [
    "Nothing kills release-night momentum faster than watching a 48-component Salesforce deployment roll back completely because **one legacy Report or unrelated metadata item** failed validation.",
    "![Tiered Auto-Retry Deployment Engine](/images/blog/auto-retry-tiered-deploy.svg)",
    "## Why Single-Failure Rollbacks Waste Hours",
    "By default, Salesforce Metadata API deployments are all-or-nothing. If 47 components are valid and 1 component hits a missing folder or stale dependency, the entire deployment fails. Engineers then spend 20\u201330 minutes reading logs, manually editing `package.xml`, and restarting from scratch.",
    "## How DeployOrg's Tiered Auto-Retry Works",
    "When you enable tiered auto-retry on a delta deployment, DeployOrg executes a deterministic recovery loop:",
    "```bash\n# DeployOrg parses structured JSON errors from sf CLI:\nsf project deploy start \\\n  --target-org uat-sandbox \\\n  --manifest delta/package.xml \\\n  --json\n```",
    "1. **Pass 1 \u2014 Full Delta:** Deploy all selected components in your delta manifest.\n2. **Failure Isolation:** If errors occur, DeployOrg parses the structured `componentFailures` array from `sf` CLI JSON output.\n3. **Auto-Prune:** Failing components are quarantined into a separate review list and removed from the active manifest.\n4. **Clean Redeploy:** DeployOrg automatically retries the remaining valid components until the deployment goes green.",
    "## When to Use Auto-Retry (and When Not To)",
    "**Use Auto-Retry:** Routine UAT/QA syncs, multi-feature sprints where components are independent, and large metadata cleanups.\n\n**Keep Strict All-or-Nothing:** Tightly coupled Production releases where Component B depends on Component A (for example, a new `CustomObject` + `ApexTrigger` + `Flow` in the same release). Read more about our [Pre-Flight & Rollback Guardrails](/features).",
    "## Frequently Asked Questions",
    "**Can we still see which components were dropped?**\n\nYes. Every pruned component and its exact Metadata API error message are logged in the job history so you can fix and ship it in a follow-up delta."
],
  "sustainability-in-salesforce-devops": [
    "Every failed Salesforce deployment burns compute cycles on both your source and destination orgs, plus the orchestration runner. Across millions of daily releases, inefficient deployment mechanics create substantial unnecessary API and energy waste.",
    "![62% Fewer API Round-Trips with Delta Releases](/images/blog/sustainability-api-reduction.svg)",
    "## The Hidden Compute Cost of Failed Releases",
    "Traditional CI/CD pipelines often pull an entire repository and deploy thousands of unchanged Apex classes, Layouts, and Objects on every commit. When that monolithic package fails on a single test or missing reference, the whole payload is re-uploaded and re-validated two or three times.",
    "## How Precision Delta Releases Cut API Waste by 62%",
    "DeployOrg eliminates redundant round-trips through four engineering choices:",
    "1. **Delta-Only Payloads:** Ship only `Added` and `Changed` components rather than the entire org.\n2. **Chunked Per-Type Retrieval:** Pull only the metadata types needed for the release.\n3. **Pre-Flight Sanitization:** Catch environment-specific `<runningUser>` errors locally before queuing a Metadata API job.\n4. **94% First-Attempt Success:** Eliminate repeated failed validation runs.",
    "```text\n60 Deployments / Month Comparison:\nManual / Full-Repo CI:  ~1,125 Metadata API round-trips/month\nDeployOrg Delta Engine:   ~285 Metadata API round-trips/month\nNet Reduction:             840 fewer API round-trips/month (62% reduction)\n```",
    "## Faster Pipelines, Lower Footprint",
    "Cutting deployment time from 48 minutes to 12 minutes doesn't just save engineering payroll\u2014it directly reduces idle runner minutes and Salesforce org compute. Explore our full metrics on the [Sustainability page](/sustainability) and [Comparisons](/comparisons).",
    "## Frequently Asked Questions",
    "**Does delta packaging require complex Git branching?**\n\nNo. You can compare two connected orgs directly and generate a clean delta manifest in minutes."
],
  "free-tier-enterprise-adoption": [
    "Most enterprise Salesforce DevOps tools lock you into a 14-day expiring trial\u2014forcing teams to rush evaluations before procurement or InfoSec has even finished reviewing the architecture.",
    "![Risk-Free Adoption: Always-Free Tier](/images/blog/free-tier-architecture.svg)",
    "## Why Expiring 14-Day Trials Distort Evaluation",
    "Enterprise Salesforce teams rarely move from evaluation to budget approval in two weeks. Sandboxes need to be connected, a pilot release has to wait for the next sprint window, and leadership wants proof from *your own org* rather than a sales demo.",
    "## What Is Included in the DeployOrg Free Tier",
    "We built an always-free tier designed for real production pilots\u2014not a crippled demo:",
    "- **1 Project & 2 Connected Orgs** (e.g. `uat-sandbox` \u2192 `prod`)\n- **2 GB Isolated Workspace Storage**\n- **30 Retrieves, 30 Diffs, and 10 Deploys per month**\n- **Full `sf` CLI Transparency**, Profile Parity Matrix, and HTML Diff Reports",
    "```bash\n# Typical 2-week pilot workflow on the Free Tier:\n1. Connect uat-sandbox + prod via SFDX Auth URL\n2. Run chunked retrieve on ApexClass, Flow, CustomObject, Profile\n3. Inspect Parity Matrix -> build delta -> run --dry-run validation\n4. Deploy with SHA-256 rollback snapshot & export HTML audit report\n```",
    "## From Pilot to Team Rollout",
    "When an architect or release manager proves a 73% time reduction on real sprints, upgrading to Pro for multi-project pipelines becomes a straightforward business case. Compare all plans on [Pricing](/pricing) or [start free today](https://app.deployorg.com/register).",
    "## Frequently Asked Questions",
    "**Is a credit card required for the Free Tier?**\n\nNo. You can create an isolated workspace and run real retrieves, diffs, and deploys with zero credit card required."
],
  "salesforce-cli-transparency": [
    "When your deployment tool shows a spinning loader and returns a generic error like `Deployment failed`, how do you debug it at 2:00 AM? Black-box abstractions hide the exact `sf` CLI flags and Metadata API responses you need to fix production fast.",
    "![100% sf CLI Transparency & Live Audit Stream](/images/blog/cli-transparency-console.svg)",
    "## The Black-Box Tooling Problem",
    "Many hosted DevOps platforms wrap the Salesforce Metadata API in proprietary abstractions. When a validation fails, you cannot see which exact manifest was sent, which `--test-level` flag was passed, or whether `--ignore-warnings` was enabled.",
    "## Every `sf` CLI Command Visible & Reproducible",
    "DeployOrg treats the official Salesforce CLI (`sf`) as a first-class, observable engine rather than hiding it:",
    "```bash\n# Exact command visible in DeployOrg CLI Console:\nsf project deploy start \\\n  --target-org prod-eu \\\n  --manifest .workspaces/proj-1/delta/package.xml \\\n  --test-level RunLocalTests \\\n  --wait 30 \\\n  --json\n```",
    "**What you get on every single run:**\n\n1. **Live Command Preview:** See the exact `sf` CLI command and flags before and during execution.\n2. **Streaming Output:** Watch real-time stdout/stderr in the console panel without refreshing.\n3. **Persistent Audit Logs:** Every command, exit code, and duration is archived alongside the deployment job.\n4. **Local Reproducibility:** Copy any command directly to your local terminal if you need to inspect or debug locally.",
    "## Why Transparency Builds Engineering Trust",
    "Engineers adopt tools they can verify. When your team can inspect every command and diff artifact, they trust the pipeline for critical Production releases. Learn more on [Features](/features) or check our [Pricing](/pricing).",
    "## Frequently Asked Questions",
    "**Do team members need `sf` CLI installed on their laptops?**\n\nNo. DeployOrg runs the `sf` CLI inside isolated server workspaces, while still showing every exact command in the web console."
],
};

export default function BlogPost({ forcedSlug }: { forcedSlug?: string } = {}) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = forcedSlug || paramSlug;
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
