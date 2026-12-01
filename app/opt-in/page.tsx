import type { Metadata } from "next";
import LuxuryShell from "@/components/luxury/LuxuryShell";
import PageHero from "@/components/luxury/PageHero";
import ConnectForm from "@/components/luxury/ConnectForm";
import { smsConsentCopy } from "@/lib/luxury";

export const metadata: Metadata = {
  title: "Register for Deals | Opt In | Dr. Jan Duffy",
  description:
    "Opt in for new Las Vegas listings, off-market homes, and rental alerts from Dr. Jan Duffy. Call (702) 500-1955.",
};

export default function OptInPage() {
  return (
    <LuxuryShell
      seo={{
        title: "SMS Opt-In",
        description: "Opt in to text updates from Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties. Call (702) 500-1955.",
        path: "/opt-in",
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "SMS Opt-In", url: "/opt-in" },
        ],
      }}>
      <PageHero
        title="Register for Deals"
        subtitle="New listings, quiet shops, and rental inventory — sent when it matches what you asked for."
        image="/images/hero/coming-soon.jpg"
        compact
      />
      <section className="lp-section bg-white">
        <div className="lp-container max-w-3xl">
          <ConnectForm
            source="opt-in"
            heading="Opt In"
            subheading={smsConsentCopy}
          />
        </div>
      </section>
    </LuxuryShell>
  );
}
