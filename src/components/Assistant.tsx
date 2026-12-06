"use client";

import { ArrowRight, Bot, CheckCheck, Clock, Filter, Megaphone, Users } from "lucide-react";
import { PERSONAL } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

type Feature = { title: string; description: string };

const FEATURE_ICONS = [Clock, Filter, Users, Megaphone];

// Sección del producto principal: el asistente de WhatsApp con IA (crm-leads).
// La conversación es ilustrativa: muestra el flujo real (atiende → califica →
// deriva sin nombrar al vendedor → lead con origen del anuncio).
export default function Assistant() {
  const { t } = useLanguage();
  const features = t("assistant.features") as Feature[];
  const whatsappUrl = `${PERSONAL.whatsapp}?text=${encodeURIComponent(t("assistant.whatsappMessage"))}`;

  return (
    <section id="asistente" className="py-16 md:py-24 border-t border-line bg-white overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-12 gap-12 md:gap-10 items-center">
        {/* Copy + features */}
        <div className="md:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-widest mb-3">
              <Bot size={14} />
              {t("assistant.label")}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink leading-[1.15] text-balance">
              {t("assistant.title")}
            </h2>
            <p className="mt-4 text-base text-ink-soft leading-relaxed max-w-xl">
              {t("assistant.subtitle")}
            </p>
          </Reveal>

          <Reveal group className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-5">
            {features.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? Bot;
              return (
                <div key={f.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-ink leading-snug">{f.title}</h3>
                    <p className="mt-1 text-xs text-ink-soft leading-relaxed">{f.description}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
            >
              {t("assistant.cta")}
              <ArrowRight size={15} />
            </a>
            <p className="text-xs text-ink-faint leading-relaxed max-w-xs">{t("assistant.note")}</p>
          </Reveal>
        </div>

        {/* Conversación ilustrativa */}
        <Reveal delay={0.1} className="md:col-span-5 relative">
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-accent/10 blur-3xl -z-0" />

          <div className="relative mx-auto max-w-[340px] rounded-[28px] border border-line bg-[#efeae2] shadow-xl overflow-hidden">
            {/* Header estilo WhatsApp */}
            <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                AS
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{t("assistant.chat.header")}</p>
                <p className="text-[11px] text-white/75">{t("assistant.chat.status")}</p>
              </div>
            </div>

            <div className="space-y-2.5 px-3.5 py-4 pb-28 text-[13px] leading-snug">
              <Bubble side="right">{t("assistant.chat.customer1")}</Bubble>
              <Bubble side="left">{t("assistant.chat.bot1")}</Bubble>
              <Bubble side="right">{t("assistant.chat.customer2")}</Bubble>
              <Bubble side="left">{t("assistant.chat.bot2")}</Bubble>
            </div>
          </div>

          {/* Tarjeta del lead que recibe el equipo */}
          <div className="absolute -bottom-6 left-1/2 w-[290px] -translate-x-1/2 md:left-auto md:-right-4 md:translate-x-0 rounded-2xl border border-line bg-white p-4 shadow-[0_20px_45px_-15px_rgba(22,22,29,0.35)]">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-ink">{t("assistant.chat.leadTitle")}</p>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                {t("assistant.chat.leadAssigned")}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-soft">{t("assistant.chat.leadDetail")}</p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
              <Megaphone size={12} />
              {t("assistant.chat.leadSource")}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Bubble({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  const isRight = side === "right";
  return (
    <div className={`flex ${isRight ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[82%] rounded-xl px-3 py-2 text-ink shadow-sm ${
          isRight ? "rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white"
        }`}
      >
        {children}
        {isRight && <CheckCheck size={13} className="ml-1 inline text-sky-500 align-[-2px]" />}
      </p>
    </div>
  );
}
