"use client";

import { useState, useEffect } from "react";
import { formatPriceNumber } from "@/lib/formatPriceNumber";
import PriceCalculator from "@/components/PriceCalculator";
import ContactForm from "@/components/ContactForm";

export default function HomeClient({ explainCalculator = false }: { explainCalculator?: boolean }) {
  const [prefillMessage, setPrefillMessage] = useState<string>("");

  useEffect(() => {
    fetch("/api/handshake", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <>
      <section id="pris" className="max-w-6xl mx-auto px-6 py-20">
        {explainCalculator && <p className="mb-6 max-w-3xl text-gray-600">Velg gulvtype, areal og tilvalg for å få et veiledende arbeidsestimat. «Send forespørsel» overfører valgene til kontaktskjemaet, der du kan legge til opplysninger før du sender.</p>}
        <PriceCalculator
          onSendInquiry={(p) => {
            const addOnsLine = p.addOns.length ? p.addOns.join(", ") : "Ingen";
            const minLine = p.minimumApplied ? "Minimumsjobb er brukt." : "";

            setPrefillMessage(
              `Type gulv: ${p.floorTypeLabel}\n` +
                `Areal: ${p.areaM2} m² \n` +
                `Mønster: ${p.patternLabel}\n` +
                (p.patternExtras.length ? `Ramme/tillegg: ${p.patternExtras.join(", ")}\n` : "") +
                `Tilvalg: ${addOnsLine}\n` +
                `Avfallshåndtering: ${p.wasteDisposal}\n` +
                `Estimert pris: ${formatPriceNumber(p.estimateTotal)} kr ${
                  p.includeVat ? "(inkl. MVA)" : "(eks. MVA)"
                }\n` +
                `Estimert pris per m²: ${formatPriceNumber(p.estimatePerM2)} kr/m²\n` +
                `${minLine}\n\n` +
                `Adresse/etasje/parkering (valgfritt):`
            );
          }}
        />
      </section>

      <section id="kontakt" className="max-w-6xl mx-auto px-6 py-20">
        <ContactForm prefill={{ message: prefillMessage }} />
      </section>
    </>
  );
}
