"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { ArrowDown, Mail } from "lucide-react";
import { PERSONAL } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { LinkedinIcon } from "./icons";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-item]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const WhatsAppIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.025-5.11-2.893-6.98-1.872-1.873-4.36-2.907-6.997-2.908-5.443 0-9.87 4.42-9.874 9.86-.001 1.646.43 3.255 1.249 4.667l-.988 3.606 3.719-.976zm10.165-6.666c-.328-.164-1.942-.958-2.242-1.069-.3-.109-.519-.164-.738.164-.219.328-.848 1.069-1.039 1.288-.19.22-.382.246-.71.082-.328-.164-1.386-.51-2.64-1.627-.975-.87-1.633-1.946-1.825-2.274-.19-.328-.02-.505.145-.668.148-.146.328-.382.492-.574.164-.192.219-.328.328-.547.11-.219.055-.411-.027-.574-.082-.164-.738-1.778-1.012-2.434-.267-.641-.539-.553-.738-.553-.19 0-.41-.009-.629-.009-.219 0-.574.082-.875.411-.3.328-1.147 1.121-1.147 2.736 0 1.614 1.174 3.172 1.338 3.391.164.22 2.313 3.53 5.603 4.954.783.339 1.395.541 1.872.692.786.25 1.5.215 2.066.13.63-.094 1.942-.793 2.216-1.559.273-.766.273-1.422.191-1.559-.082-.137-.3-.22-.628-.383z" />
    </svg>
  );

  const trackConversion = (label: string | undefined) => {
    if (!label || label.includes("AQUÍ")) return;
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "conversion", {
        send_to: `AW-17500708468/${label}`,
      });
    }
  };

  return (
    <section id="top" ref={rootRef} className="relative pt-44 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      {/* Soft Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-3xl px-6 flex flex-col items-center text-center relative z-10">
        <div data-hero-item className="relative mb-6">
          <span className="relative flex h-44 w-44 shrink-0 overflow-hidden rounded-full ring-4 ring-accent/10 border-2 border-line/60">
            <Image
              src="/avatar3.jpg"
              alt={PERSONAL.name}
              fill
              sizes="176px"
              className="object-cover"
              priority
            />
          </span>
          {/* Pulsing Active/Online Indicator */}
          <span className="absolute bottom-2.5 right-2.5 block h-5 w-5 rounded-full bg-emerald-500 ring-4 ring-white z-10" />
          <span className="absolute bottom-2.5 right-2.5 block h-5 w-5 rounded-full bg-emerald-400 ring-4 ring-white animate-ping opacity-75 z-10" />
        </div>

        <p
          data-hero-item
          className="mt-4 text-xs font-bold uppercase tracking-widest text-accent"
        >
          {t("hero.eyebrow")}
        </p>

        <h1
          data-hero-item
          className="mt-4 font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-balance text-ink leading-[1.1]"
        >
          {language === "es" ? (
            <>
              Automatizo la atención y las ventas de tu empresa{" "}
              <span className="text-accent">con IA</span>.
            </>
          ) : (
            <>
              I automate customer service and sales{" "}
              <span className="text-accent">with AI</span>.
            </>
          )}
        </h1>

        <p
          data-hero-item
          className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-ink-soft leading-relaxed"
        >
          {t("hero.subtitle")}
        </p>

        <div data-hero-item className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`${PERSONAL.whatsapp}?text=${encodeURIComponent(t("hero.whatsappMessage"))}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion(process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL)}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white hover:bg-[#20ba5a] px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
          >
            <WhatsAppIcon size={16} />
            {t("hero.whatsappCTA")}
          </a>
          <a
            href="#asistente"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-white hover:bg-accent-ink px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
          >
            {t("hero.howCTA")}
            <ArrowDown size={15} />
          </a>
          <a
            href={`mailto:${PERSONAL.email}?subject=Consulta%20desde%20felipesalazar.cl`}
            onClick={() => trackConversion(process.env.NEXT_PUBLIC_GOOGLE_ADS_EMAIL_CONVERSION_LABEL)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-ink hover:border-accent hover:text-accent transition-colors shadow-sm"
          >
            <Mail size={15} />
            {t("hero.emailCTA")}
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <LinkedinIcon size={15} />
            {t("hero.linkedinCTA")}
          </a>
        </div>
      </div>
    </section>
  );
}
