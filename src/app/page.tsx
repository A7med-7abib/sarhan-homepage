"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Plane,
  Package,
  MapPin,
  ShieldCheck,
  Feather,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSelector } from "@/components/language-selector";
import { Logo } from "@/components/logo";
import { ConnectUs } from "@/components/connect-us";
import { ShipInquiryDialog } from "@/components/ship-inquiry-dialog";
import { useI18n } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

// Official Google Maps location
const COMPANY_LOCATION = "https://maps.app.goo.gl/v8xWBsuFXnrVjVfj9";

function ScrollReveal({
  children,
  className,
  delayMs = 0,
  variant = "up",
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "scale" | "start" | "end";
  immediate?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (immediate) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={
        delayMs > 0
          ? ({ "--fw-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={cn(
        "fw-reveal min-w-0 max-w-full",
        variant === "scale" && "fw-reveal-scale",
        variant === "start" && "fw-reveal-start",
        variant === "end" && "fw-reveal-end",
        visible && "is-visible",
        className,
      )}
    >
      {children}
    </div>
  );
}

function OptionCard({
  onClick,
  label,
  description,
  ariaLabel,
  icon,
  badge,
  active,
  arrowDirection = "right",
}: {
  onClick?: () => void;
  label: string;
  description?: string;
  ariaLabel: string;
  icon: React.ReactNode;
  badge?: string;
  active?: boolean;
  arrowDirection?: "right" | "down";
}) {
  return (
    <div className="relative flex w-full h-full min-w-0">
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={cn(
          "home-option-card group relative flex w-full h-full min-w-0 cursor-pointer items-center justify-between overflow-hidden text-start",
          // Responsive padding: comfortable cards with generous internal spacing.
          // The grid is always 2 columns side-by-side as in original design.
          "rounded-2xl p-3 sm:p-6 md:p-8",
          "gap-2 text-foreground shadow-sm sm:gap-4 md:gap-6",
          // Metallic gold gradient border; interior tints to accent on hover
          "gf gf-accent card-hover-lift",
          "transition-all duration-300 ease-out",
          "hover:-translate-y-1 hover:shadow-lg",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          active && "ring-2 ring-primary border-primary shadow-md is-active",
        )}
      >
        {/* Subtle gold accent bar that grows on hover / active */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 scale-x-0 gold-line",
            "origin-center transition-transform duration-300 ease-out",
            "group-hover:scale-x-100",
            active && "scale-x-100",
          )}
        />

        <div className="flex min-w-0 items-center gap-2 sm:gap-4 md:gap-5">
          {/* Leading icon container (plane & box) with matching gold hover styling like the arrow */}
          <div
            aria-hidden="true"
            className={cn(
              "arrow-chip flex h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl transition-all duration-300",
              active && "is-active",
            )}
          >
            <span className="flex items-center justify-center">{icon}</span>
          </div>

          <div className="flex flex-col text-start justify-center min-w-0">
            {badge && (
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-primary mb-0.5 sm:mb-1 truncate">
                {badge}
              </span>
            )}
            <span className="home-option-title text-xs sm:text-base md:text-xl font-bold leading-snug tracking-tight truncate sm:whitespace-normal text-black dark:text-white">
              {label}
            </span>
            {description && (
              <span className="mt-0.5 hidden text-xs text-black sm:block md:text-sm line-clamp-2 dark:text-white">
                {description}
              </span>
            )}
          </div>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "arrow-chip flex h-7 w-7 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
            arrowDirection === "down" ? "rotate-90" : "rtl:-scale-x-100",
            active && "is-active",
          )}
        >
          <ArrowRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
        </span>
      </button>
    </div>
  );
}

export default function Home() {
  const { t, dir } = useI18n();
  const [shipInquiryOpen, setShipInquiryOpen] = React.useState(false);
  const [showProductCard, setShowProductCard] = React.useState(false);
  const scrollProgressRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const bar = scrollProgressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      dir={dir}
      className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground transition-colors duration-300"
    >
      {/* ---------- Top Navigation ---------- */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <nav
          aria-label="Utility"
          className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-8"
        >
          {/* Top Left: Theme toggle */}
          <ThemeToggle />

          {/* Center Brand Identity without Logo (Matches Product Page) */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-center group cursor-pointer"
          >
            <span className="brand-wordmark font-serif text-sm sm:text-base md:text-lg font-bold tracking-[0.2em] sm:tracking-[0.25em] text-black dark:text-white group-hover:text-primary transition-colors uppercase leading-none">
              SARHAN
            </span>
            <span className="brand-wordmark text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-muted-foreground dark:text-white/70 group-hover:text-primary transition-colors mt-0.5">
              IMPORT & EXPORT
            </span>
          </button>

          {/* Top Right: Language selector */}
          <LanguageSelector />
        </nav>

        {/* Smooth 60fps Metallic-Gold Scroll Progress Bar */}
        <div aria-hidden="true" className="home-scroll-progress-track">
          <div
            ref={scrollProgressRef}
            style={{ transform: "scaleX(0)" }}
            className="home-scroll-progress"
          />
        </div>
      </header>

      {/* ---------- Main Content ---------- */}
      <main className="mx-auto flex w-full min-w-0 max-w-6xl flex-1 flex-col items-center overflow-x-clip px-4 sm:px-6 md:px-8">
        {/* ===================================================================
            SECTION 1: HERO SECTION
            Desktop: Logo on the left, Description on the right
            Mobile:  Logo on top, Description below it
            =================================================================== */}
        <section
          id="hero-section"
          aria-label="Hero"
          className="flex w-full min-w-0 max-w-full flex-col items-center justify-between gap-8 py-10 sm:py-14 md:flex-row md:gap-12 md:py-20 lg:gap-16 lg:py-24"
        >
          {/* Hero Left (Desktop) / Top (Mobile): Brand Logo */}
          <ScrollReveal
            immediate
            variant="start"
            className="order-1 flex w-full min-w-0 items-center justify-center md:order-1 md:w-5/12 lg:w-1/2 md:justify-start"
          >
            <div className="gold-glow relative flex max-w-full items-center justify-center p-2 sm:p-4">
              <Logo className="h-52.5 w-auto max-w-[min(100%,215px)] drop-shadow-md sm:h-67.5 sm:max-w-full md:h-82.5 lg:h-97.5" />
            </div>
          </ScrollReveal>

          {/* Hero Right (Desktop) / Below Logo (Mobile): Description */}
          <ScrollReveal
            immediate
            variant="end"
            delayMs={180}
            className="order-2 flex w-full min-w-0 flex-col items-center text-center md:order-2 md:w-7/12 lg:w-1/2 md:items-start md:text-start"
          >
            {/* Main Headline */}
            <h1 className="w-full font-serif text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl md:text-5xl lg:text-5xl">
              <span>{t.hero.title}</span>
              <span className="block mt-1 sm:mt-1.5 text-xl font-medium tracking-normal text-black dark:text-white sm:text-2xl md:text-3xl">
                {t.hero.subtitle}
              </span>
            </h1>

            {/* Description Paragraph */}
            <p
              className={cn(
                "home-hero-desc mt-4 w-full max-w-xl text-sm leading-relaxed text-black dark:text-white sm:text-base md:text-lg sm:leading-relaxed wrap-break-word",
                dir === "rtl" && "leading-[1.9] sm:leading-loose",
              )}
            >
              {t.hero.description}
            </p>

            {/* Value Highlight Badges (Staggered Entrance) */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:justify-start sm:gap-2.5">
              <span
                style={{ "--fw-row-delay": "300ms" } as React.CSSProperties}
                className="fw-stagger-row inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground dark:text-white backdrop-blur-sm sm:text-sm"
              >
                <Plane className="gi h-3.5 w-3.5" />
                {t.hero.featureShipping}
              </span>
              <span
                style={{ "--fw-row-delay": "440ms" } as React.CSSProperties}
                className="fw-stagger-row inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground dark:text-white backdrop-blur-sm sm:text-sm"
              >
                <Package className="gi h-3.5 w-3.5" />
                {t.hero.featureCustom}
              </span>
              <span
                style={{ "--fw-row-delay": "580ms" } as React.CSSProperties}
                className="fw-stagger-row inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground dark:text-white backdrop-blur-sm sm:text-sm"
              >
                <ShieldCheck className="gi h-3.5 w-3.5" />
                {t.hero.featureReliability}
              </span>
            </div>
          </ScrollReveal>
        </section>

        {/* ===================================================================
            SECTION 2: ABOUT US (Split Half-Card Ship Background like Hero & Delta)
            =================================================================== */}
        <section
          id="about-section"
          aria-labelledby="about-us-heading"
          className="w-full max-w-5xl pt-4 sm:pt-6 md:pt-8"
        >
          <ScrollReveal variant="scale">
            <div
              dir={dir}
              className="gf-card about-ship-wrap group card-hover-lift overflow-hidden rounded-2xl sm:rounded-3xl bg-card shadow-sm flex flex-col justify-center"
            >
              {/* Full-Card Ship Background Image + Readability Overlay */}
              <div aria-hidden="true" className="about-ship-full">
                <div className="about-ship-bg fw-bg-zoom transition-transform duration-700 ease-out " />
                <div className="about-ship-overlay" />
              </div>

              {/* Foreground Text (Left in LTR / Right in RTL) */}
              <div className="about-ship-text-col px-6 pt-6 pb-3 sm:px-8 sm:pt-8 sm:pb-4 md:p-10 lg:p-12 flex flex-col justify-center items-start text-start">
                {/* Eyebrow with leading horizontal gold rule */}
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-[1.5px] w-6 sm:w-8 bg-primary"
                  />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    {t.about.badge}
                  </span>
                </div>

                {/* Editorial Two-Tone Heading */}
                <h2
                  id="about-us-heading"
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black dark:text-white leading-tight"
                >
                  {(() => {
                    const raw = t.about.heading.trim();
                    const lastSpace = raw.lastIndexOf(" ");
                    if (lastSpace > 0) {
                      return (
                        <>
                          <span>{raw.slice(0, lastSpace + 1)}</span>
                          <span className="text-gold-grad">
                            {raw.slice(lastSpace + 1)}
                          </span>
                        </>
                      );
                    }
                    const mid = Math.ceil(raw.length / 2);
                    return (
                      <>
                        <span>{raw.slice(0, mid)}</span>
                        <span className="text-gold-grad">{raw.slice(mid)}</span>
                      </>
                    );
                  })()}
                </h2>

                {/* Main Paragraph */}
                <p
                  className={cn(
                    "mt-3.5 font-serif max-w-lg text-sm leading-relaxed sm:text-base sm:leading-relaxed lg:text-[17px] lg:leading-[1.8] text-black dark:text-white",
                    dir === "rtl" && "leading-loose",
                  )}
                  style={dir === "rtl" ? { lineHeight: 2 } : undefined}
                >
                  {t.about.paragraph}
                </p>
              </div>

            </div>
          </ScrollReveal>
        </section>

        {/* ===================================================================
            SECTION 3: CORE SERVICES & PRODUCTS (Equal size cards)
            - Ship: Opens interactive quote modal (WhatsApp / Email)
            - Products: Click reveals FLAX & LINEN PRODUCTS full-width card under both
            =================================================================== */}
        <section
          id="services-section"
          aria-labelledby="services-heading"
          className="mt-14 w-full max-w-5xl sm:mt-18 md:mt-24"
        >
          {/* Section Header: Matching About Us size and typography */}
          <ScrollReveal className="mb-8 flex flex-col items-center text-center gap-3 sm:gap-4 sm:mb-10">
            <h2
              id="services-heading"
              className="font-serif text-2xl font-bold tracking-tight text-black dark:text-white sm:text-3xl md:text-4xl"
            >
              {t.options.heading}
            </h2>
            <p
              className={cn(
                "font-serif max-w-3xl text-sm leading-relaxed sm:text-base sm:leading-relaxed md:text-lg md:leading-[1.8] text-black dark:text-white",
                dir === "rtl" && "leading-loose",
              )}
              style={dir === "rtl" ? { lineHeight: 2 } : undefined}
            >
              {t.options.subheading}
            </p>
          </ScrollReveal>

          {/* Cards Grid: 2 columns side by side, strictly equal size & height */}
          <div className="home-services-grid grid w-full min-w-0 grid-cols-2 items-stretch gap-3 sm:gap-5 md:gap-6">
            {/* Card 1: Ship For You (Opens interactive inquiry modal) */}
            <ScrollReveal variant="scale" delayMs={120} className="h-full min-w-0">
              <OptionCard
                onClick={() => setShipInquiryOpen(true)}
                label={t.options.shipForYou}
                description={t.options.shipForYouDesc}
                ariaLabel={t.options.shipForYou}
                icon={
                  <Plane
                    className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7"
                    strokeWidth={1.5}
                  />
                }
              />
            </ScrollReveal>

            {/* Card 2: Our Products (Click shows FLAX & LINEN PRODUCTS card below both) */}
            <ScrollReveal variant="scale" delayMs={280} className="h-full min-w-0">
              <OptionCard
                onClick={() => setShowProductCard((prev) => !prev)}
                label={t.options.customProduct}
                description={t.options.customProductDesc}
                ariaLabel={t.options.customProduct}
                icon={
                  <Package
                    className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7"
                    strokeWidth={1.5}
                  />
                }
                active={showProductCard}
                arrowDirection={showProductCard ? "down" : "right"}
              />
            </ScrollReveal>
          </div>

          {/* FLAX & LINEN PRODUCTS Card: Takes WHOLE WIDTH under both services */}
          {showProductCard && (
            <div
              className={cn(
                "mt-4 sm:mt-6 w-full relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8",
                "gf-card bg-card/95 backdrop-blur-md shadow-xl border border-(--gold-border)",
                "animate-in fade-in-0 slide-in-from-top-3 duration-300",
              )}
            >
              {/* Subtle ambient gold glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-primary/10 blur-3xl rtl:-left-12 rtl:right-auto"
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowProductCard(false)}
                className="absolute top-4 inset-e-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-black hover:text-black dark:text-white dark:hover:text-white hover:bg-muted/60 transition-colors"
                aria-label={t.productEgyFlax.close}
              >
                <X className="h-4 w-4" />
              </button>

              {/* Product Header & Content */}
              <div className="flex min-w-0 items-start gap-3.5 sm:gap-4 pe-8">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary border border-(--gold-arrow-border) shadow-sm">
                  <Feather className="gi h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <div className="flex min-w-0 flex-col text-start">
                  <h4
                    className="font-serif text-xl sm:text-2xl md:text-3xl font-black tracking-tight"
                    style={{
                      background: "var(--gold-grad-bright)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "var(--gold-primary)",
                    }}
                  >
                    {t.productEgyFlax.name}
                  </h4>
                  <p className="text-xs sm:text-sm md:text-base font-medium text-black dark:text-white mt-1 leading-snug">
                    {t.productEgyFlax.tagline}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-black dark:text-white max-w-3xl">
                    {t.productEgyFlax.description}
                  </p>

                  {/* Go to Product Page Link Button */}
                  <div className="mt-4 pt-1">
                    <Link
                      href="/products/flax-and-linen"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold gold-fill shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <span>{t.productEgyFlax.viewProduct}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Natural vertical spacer */}
        <div className="h-16 sm:h-24 md:h-28" aria-hidden="true" />
      </main>

      {/* ===================================================================
          SECTION 4: MODERN FOOTER & DIRECT CONTACT
          =================================================================== */}
      <footer
        id="contact-section"
        className="mt-auto w-full border-t border-border/40 bg-card/40 backdrop-blur-md"
      >
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-14">
          {/* Top row: Brand & Quick Links & Modern Action Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border/50">
            {/* Brand column */}
            <div className="flex flex-col items-center md:items-start text-center md:text-start gap-1.5">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white">
                {t.logo.wordmark}
              </span>
              <p className="text-xs sm:text-sm text-black dark:text-white max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            {/* Modern Contact Buttons: Horizontal Icon Select Bar + Location */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {/* Modern Connect Us Select Bar (Horizontal Icons Only) */}
              <ConnectUs />

              {/* Modern Location Badge */}
              <a
                href={COMPANY_LOCATION}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.locationAria}
                title={t.contact.locationLabel}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full px-4 sm:px-5",
                  "gf bg-card/90 text-black dark:text-white shadow-md",
                  "transition-all duration-300 ease-out",
                  "hover:-translate-y-0.5 hover:shadow-lg hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              >
                <MapPin className="gi h-4 w-4" aria-hidden="true" />
                <span className="text-sm font-semibold tracking-tight">
                  {t.contact.locationLabel}
                </span>
              </a>
            </div>
          </div>

          {/* Bottom row: Subtle copyright & brand notice */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-black dark:text-white">
            <span className="inline-flex items-center gap-1.5">
              <span className="font-semibold tracking-[0.15em] text-black dark:text-white">
                {t.logo.wordmark}
              </span>
              <span aria-hidden="true"></span>
              <span>{new Date().getFullYear()}</span>
              <span aria-hidden="true"></span>
              <span>{t.footer.rights}</span>
            </span>

            <span className="text-[11px] text-black dark:text-white">
              {t.footer.subFooterNotice}
            </span>
          </div>
        </ScrollReveal>
      </footer>

      {/* Interactive Shipping Quote Modal */}
      <ShipInquiryDialog
        open={shipInquiryOpen}
        onClose={() => setShipInquiryOpen(false)}
      />
    </div>
  );
}
