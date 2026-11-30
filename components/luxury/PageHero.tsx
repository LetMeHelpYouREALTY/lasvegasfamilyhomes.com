import Image from "next/image";
import Link from "next/link";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
  compact?: boolean;
  showOfficeListings?: boolean;
};

export default function PageHero({
  title,
  subtitle,
  image = "/images/hero/family-homes.jpg",
  imageAlt,
  children,
  compact = false,
  showOfficeListings = true,
}: PageHeroProps) {
  return (
    <>
      <section
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-luxury-charcoal text-white",
          compact ? "min-h-[48vh] pt-28" : "min-h-[70vh] pt-28",
        )}
      >
        <Image
          src={image}
          alt={imageAlt ?? title}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center">
          <h1 className="text-white">{title}</h1>
          {subtitle && (
            <p className="hero-lede mt-6 font-sans text-base leading-relaxed text-white/85 md:text-lg">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </section>
      {showOfficeListings && <OfficeListingsUnderHero />}
    </>
  );
}

export function WorkWithUs({
  className,
  image = "/images/hero/great-room.jpg",
}: {
  className?: string;
  image?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-luxury-charcoal py-24 text-center text-white",
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <h2 className="text-white">Work With Dr. Jan Duffy</h2>
        <p className="mt-6 font-sans text-sm leading-relaxed text-white/80 md:text-base">
          Buyer and seller representation across Las Vegas, Henderson, and
          Summerlin — Live MLS via RealScout, Berkshire Hathaway HomeServices
          Nevada Properties. Call (702) 500-1955.
        </p>
        <Link href="/contact" className="lp-btn lp-btn-light mt-10">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
