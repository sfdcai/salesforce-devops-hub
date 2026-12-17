import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Terms() {
  return (
    <PageLayout>
      <section className="py-24 md:py-32">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Terms of Service
            </h1>
            <p className="text-muted-foreground text-sm mb-12">
              Last updated: November 2026
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="prose dark:prose-invert max-w-none space-y-8 text-foreground/90">
              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Platform Usage</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The DeployOrg provides automated tooling for Salesforce metadata manifest creation, chunked retrieval, delta comparison, and deployment orchestration. You are responsible for ensuring that your Salesforce authorizations comply with your organization’s internal policies.
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Fair Use & Rate Limits</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  API usage, chunked retrieves, and automated self-healing runs are bounded by tier limits to guarantee predictable performance and prevent upstream Salesforce API exhaustion.
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-3">
                <h2 className="text-xl font-semibold text-foreground">Liability & Disclaimers</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All deployments are dry-run validated prior to execution. Users are advised to utilize staging scratch orgs and sandboxes prior to applying changes to production instances.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
}
