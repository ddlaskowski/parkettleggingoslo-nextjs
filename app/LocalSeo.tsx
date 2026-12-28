import Link from "next/link";
import ServiceAreaLinks from "@/components/ServiceAreaLinks";
import { siteConfig } from "@/lib/siteConfig";

export default function LocalSEO() {
  return (
    <section aria-labelledby="omrade" className="mx-auto max-w-4xl px-6 py-16 text-gray-700">
      <h2 id="omrade" className="text-2xl font-semibold">Hvor legger vi gulv?</h2>
      <p className="mt-4">
        {siteConfig.companyName} har base på {siteConfig.city} i Bærum og utfører{" "}
        <Link href="/gulvlegging" className="underline underline-offset-4">gulvlegging</Link> i seks kommuner.
        Vi kan legge et gulv du har kjøpt selv, eller levere og montere en av våre{" "}
        <Link href="/parkett-med-montering" className="underline underline-offset-4">gulvpakker</Link>.
      </p>
      <ServiceAreaLinks home />
      <p className="mt-4">
        Oppgi gjerne rom, areal og gulvtype når du tar kontakt. Vi kan ta med fjerning av gammelt gulv,
        avretting og montering av nye gulvlister i tilbudet.
      </p>
      <p className="mt-4 text-sm">
        {siteConfig.companyName} (org.nr. {siteConfig.orgNr}) · {siteConfig.addressLine}, {siteConfig.postalCode} {siteConfig.city}
      </p>
    </section>
  );
}
