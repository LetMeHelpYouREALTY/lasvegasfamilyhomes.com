import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { WorkWithUs } from "@/components/luxury/PageHero";
import NapBlock from "@/components/luxury/NapBlock";
import {
  buildMarketingPageGraph,
  type BreadcrumbItem,
  type FAQItem,
} from "@/lib/schema";

export type LuxuryShellSeo = {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
};

type LuxuryShellProps = {
  children: React.ReactNode;
  jsonLd?: object | object[];
  /** Auto WebPage + BreadcrumbList (+ optional FAQ) when jsonLd not enough */
  seo?: LuxuryShellSeo;
  showWorkWithUs?: boolean;
  showNap?: boolean;
};

export default function LuxuryShell({
  children,
  jsonLd,
  seo,
  showWorkWithUs = true,
  showNap = false,
}: LuxuryShellProps) {
  const graphs: object[] = [];
  if (seo) {
    graphs.push(
      buildMarketingPageGraph({
        name: seo.title,
        description: seo.description,
        path: seo.path,
        breadcrumbs: seo.breadcrumbs ?? [
          { name: "Home", url: "/" },
          { name: seo.title, url: seo.path },
        ],
        faqs: seo.faqs,
        dateModified: new Date().toISOString().slice(0, 10),
      }),
    );
  }
  if (jsonLd) {
    graphs.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]));
  }

  return (
    <>
      {graphs.map((graph, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      ))}
      <Navbar />
      <main>{children}</main>
      {showNap && <NapBlock />}
      {showWorkWithUs && <WorkWithUs />}
      <Footer />
    </>
  );
}
