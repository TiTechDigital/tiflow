"use client";

import React, { useState } from "react";
import {
  ALL_PLANS_INCLUDED,
  CORE_PLANS,
  NOT_INCLUDED,
  ONBOARDING_ADDON,
  PLAN_COMPARISON_ROWS,
  PRICING_META,
  STUDIO_PLAN,
  formatEuro,
  type CorePlan,
  type PlanLocale,
} from "@/lib/plans";

/**
 * One price table instead of cards plus a table that repeats them.
 * Phones pick a plan and see its rows; the prices stay visible in the picker.
 */
export function PricingSection({ locale, onDemo }: { locale: PlanLocale; onDemo: () => void }) {
  const [planId, setPlanId] = useState<CorePlan["id"]>("pro");
  const selected = CORE_PLANS.find((p) => p.id === planId)!;
  const cta = (plan: CorePlan) =>
    `w-full rounded-[6px] px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
      plan.highlight
        ? "bg-[#0066C4] text-white hover:bg-[#0061B8]"
        : "border border-[#D4D3D0] bg-white text-[#191918] hover:bg-[#F6F5F4]"
    }`;
  const extras: { name: string; price?: string; unit?: string; text: string; cta?: string }[] = [
    {
      name: STUDIO_PLAN.name,
      price: formatEuro(STUDIO_PLAN.pricePerClientMonthly, locale),
      unit: STUDIO_PLAN.priceUnit[locale],
      text: STUDIO_PLAN.summary[locale],
      cta: STUDIO_PLAN.cta[locale],
    },
    {
      name: ONBOARDING_ADDON.name,
      price: `${ONBOARDING_ADDON.minPrice}–${formatEuro(ONBOARDING_ADDON.maxPrice, locale)}`,
      unit: locale === "it" ? "una tantum" : "one-time",
      text: ONBOARDING_ADDON.summary[locale],
      cta: ONBOARDING_ADDON.cta[locale],
    },
    { name: PRICING_META.allIncludedTitle[locale], text: ALL_PLANS_INCLUDED[locale] },
    { name: PRICING_META.notIncludedTitle[locale], text: NOT_INCLUDED[locale] },
  ];

  return (
    <section id="prezzi" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#191918]">
        {PRICING_META.title[locale]}
      </h2>
      <p className="mt-2 text-base text-[#615D59]">{PRICING_META.note[locale]}</p>

      {/* Phone: choose a plan */}
      <div className="mt-8 md:hidden">
        <div role="group" aria-label={PRICING_META.title[locale]} className="grid grid-cols-3 rounded-lg bg-[#EAE9E6] p-1">
          {CORE_PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              aria-pressed={plan.id === planId}
              onClick={() => setPlanId(plan.id)}
              className={`rounded-md py-2 text-center cursor-pointer transition ${
                plan.id === planId ? "bg-white text-[#191918] shadow-xs" : "text-[#615D59]"
              }`}
            >
              <span className="block text-xs font-semibold">{plan.name}</span>
              <span className="block text-lg font-semibold tabular-nums">{formatEuro(plan.priceMonthly, locale)}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-base text-[#191918]">{selected.desc[locale]}</p>
        <dl className="mt-3 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6] text-sm">
          {PLAN_COMPARISON_ROWS.map((row) => (
            <div key={row.key} className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#615D59]">{row.label[locale]}</dt>
              <dd className="text-right font-medium text-[#191918]">{selected.limits[row.key][locale]}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={onDemo} className={`mt-5 ${cta({ ...selected, highlight: true })}`}>
          {selected.cta[locale]}
        </button>
      </div>

      {/* Desktop: a single table */}
      <table className="mt-10 hidden w-full table-fixed text-left md:table">
        <thead>
          <tr className="align-top">
            <td className="w-[19%]" />
            {CORE_PLANS.map((plan) => (
              <th key={plan.id} scope="col" className={`px-5 pb-6 pt-5 font-normal ${plan.highlight ? "rounded-t-xl bg-[#F6F5F4]" : ""}`}>
                <span className="block text-base font-semibold text-[#191918]">{plan.name}</span>
                <span className="mt-1 block text-sm text-[#615D59]">{plan.desc[locale]}</span>
                <span className="mt-5 block tabular-nums">
                  <span className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-[#191918]">
                    {formatEuro(plan.priceMonthly, locale)}
                  </span>
                  <span className="ml-1 text-sm text-[#615D59]">{PRICING_META.perMonth[locale]}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {PLAN_COMPARISON_ROWS.map((row) => (
            <tr key={row.key} className="border-t border-[#EAE9E6]">
              <th scope="row" className="py-3 pr-4 text-left font-normal text-[#615D59]">{row.label[locale]}</th>
              {CORE_PLANS.map((plan) => (
                <td key={plan.id} className={`px-5 py-3 text-[#191918] ${plan.highlight ? "bg-[#F6F5F4]" : ""}`}>
                  {plan.limits[row.key][locale]}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-[#EAE9E6]">
            <td />
            {CORE_PLANS.map((plan) => (
              <td key={plan.id} className={`px-5 py-5 ${plan.highlight ? "rounded-b-xl bg-[#F6F5F4]" : ""}`}>
                <button type="button" onClick={onDemo} className={cta(plan)}>{plan.cta[locale]}</button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="mt-12 divide-y divide-[#EAE9E6] border-y border-[#EAE9E6]">
        {extras.map((row) => (
          <div key={row.name} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[19%_minmax(0,1fr)_auto] md:items-baseline">
            <h3 className="text-base font-semibold text-[#191918]">{row.name}</h3>
            <div className="max-w-2xl text-ui leading-[1.6] text-[#615D59]">
              {row.price && (
                <p className="mb-1 text-[#191918] tabular-nums">
                  <span className="font-semibold">{row.price}</span>
                  {row.unit?.startsWith("/") ? "" : " "}
                  {row.unit}
                </p>
              )}
              <p>{row.text}</p>
            </div>
            {row.cta && (
              <button type="button" onClick={onDemo} className="justify-self-start text-sm font-semibold text-[#0061B8] hover:underline cursor-pointer">
                {row.cta}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
