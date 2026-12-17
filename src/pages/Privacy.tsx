import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Privacy() {
  return (
    <PageLayout>
      <section className="py-24 md:py-32">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-sm mb-12">
              Last updated: November 2026
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="prose dark:prose-invert max-w-none space-y-8 text-foreground/90">
              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Zero-Data Retention Architecture</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  DeployOrg does not store your Salesforce org credentials, metadata, or customer data on external third-party servers. All CLI executions run inside tenant-scoped isolated sandboxes with strict RBAC boundary checks.
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Authentication & Security</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Connections to Salesforce orgs utilize standard Salesforce CLI Auth URLs with encrypted local storage tokens. MFA and TOTP verification are enforced across administrative endpoints.
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Analytics & Auditing</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Deployment and retrieval job logs are recorded strictly for your project audit history and troubleshooting purposes. You maintain 100% data ownership and may purge project files at any time.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
}
