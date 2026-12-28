"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getNorwegianResponseLine } from "@/lib/responseLine";
import { siteConfig } from "@/lib/siteConfig";
import { track } from "@/lib/track";

export function PhoneLink({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <a href={`tel:${siteConfig.phoneE164}`} onClick={() => track("phone_click")} className={className}>
      {children}
    </a>
  );
}

type StickyMobileCTAProps = {
  contactId?: string;
  initialResponseLine: string;
};

function subscribeToClock(onChange: () => void) {
  const id = window.setInterval(onChange, 5 * 60 * 1000);
  return () => window.clearInterval(id);
}

export default function StickyMobileCTA({ contactId = "kontakt", initialResponseLine }: StickyMobileCTAProps) {
  const [hiddenBySection, setHiddenBySection] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [showAfterScroll, setShowAfterScroll] = useState(false);
  // Hydrate with the static page's message before checking the visitor's clock.
  const responseLine = useSyncExternalStore(
    subscribeToClock,
    getNorwegianResponseLine,
    () => initialResponseLine,
  );

  // Krótszy numer na przycisk (bez +47), jeśli chcesz:
  const phoneShort = useMemo(() => {
    // np. "+47 968 61 689" -> "968 61 689"
    const digits = siteConfig.phoneDisplay.replace(/[^\d ]/g, "").trim();
    // jeśli masz "47 " na początku, zetnij
    return digits.startsWith("47 ") ? digits.slice(3) : siteConfig.phoneDisplay;
  }, []);

  useEffect(() => {
    // Pokaż dopiero po lekkim scrollu (mniej nachalnie na hero)
    const onScroll = () => {
      setShowAfterScroll(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById(contactId);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHiddenBySection(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [contactId]);

  // Na końcu strony udostępnij także ostatnie linki w stopce.
  useEffect(() => {
    const footer = document.querySelector("body > footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const isHidden = hiddenBySection || footerVisible || !showAfterScroll;

  function scrollToContact() {
    document.getElementById(contactId)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <>
      {/* Spacer, żeby nie zasłaniać treści */}
      <div className="md:hidden h-20" />

      <div
        inert={isHidden}
        aria-hidden={isHidden}
        className={`md:hidden fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ${
          isHidden ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-2xl border border-gray-200 bg-white/95 backdrop-blur shadow-lg p-2">
            {/* Układ 60/40: telefon większy */}
            <div className="grid grid-cols-5 gap-2">
              <PhoneLink
                className="col-span-3 inline-flex items-center justify-center rounded-xl bg-[#C69C6D] px-4 py-3 text-sm font-semibold text-white"
              >
                Ring {phoneShort}
              </PhoneLink>

              <button
                type="button"
                onClick={() => {
                  track("sticky_cta_click");
                  scrollToContact();
                }}
                className="col-span-2 inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-900"
              >
                Gratis befaring
              </button>
            </div>

            <div className="mt-1 px-1 text-[11px] text-gray-500 text-center">
                {responseLine}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
