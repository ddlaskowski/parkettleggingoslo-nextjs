import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { PhoneLink } from "@/components/StickyMobileCTA";
import type { LocalPage } from "@/lib/localFlooring";
import { formatPackagePrice } from "@/lib/packagePricing";
import { packageProducts, packageTerms } from "@/lib/packageProducts";
import { siteConfig } from "@/lib/siteConfig";

type Props = {
  page: LocalPage;
  intro: ReactNode;
  caption: ReactNode;
  children: ReactNode;
  questions: readonly { question: string; answer: ReactNode }[];
  laborAdvice: string;
  inquiry: string;
  quoteLabel?: string;
};

const button = "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#C69C6D] px-5 py-3 text-sm font-medium hover:bg-[#B68655] transition-colors";

function PriceOptions({ area, laborAdvice }: { area: string; laborAdvice: string }) {
  const linkStyle = "mt-3 inline-flex min-h-11 items-center text-sm font-medium text-[#805B36] underline underline-offset-4 hover:text-black";
  return (
    <section aria-labelledby="prisvalg" className="mx-auto max-w-6xl px-6 pt-14 md:pt-16">
      <h2 id="prisvalg" className="text-3xl font-semibold">Hva vil du beregne pris på?</h2>
      <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold">Jeg har kjøpt gulvet</h3>
          <p className="mt-3 leading-relaxed text-gray-600">{laborAdvice}</p>
          <Link className={linkStyle} href="/priser">Beregn pris på legging</Link>
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold">Jeg trenger også gulvet</h3>
          <p className="mt-3 leading-relaxed text-gray-600">
            Begge pakkene har samme pris og vilkår i {area} som i Oslo. Gulv med nødvendig materialtillegg, transport, innbæring i boligen og montering er inkludert.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {packageProducts.map((product) => (
              <li key={product.id}>
                {product.name} · <strong className="whitespace-nowrap">{formatPackagePrice(product.pricePerM2)}/m²</strong>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Veiledende priser inkl. {packageTerms.vatRate * 100} % mva. Minimum {packageTerms.minimumAreaM2} m², kun hele kvadratmeter.
            Underlag, gulvlister, listemontering, klargjøring av undergulvet og annet tilleggsarbeid prises separat.
          </p>
          <Link className={linkStyle} href="/parkett-med-montering">Se gulv med levering og montering</Link>
        </div>
      </div>
    </section>
  );
}

export default function LocalFlooringPage({
  page, intro, caption, children, questions, laborAdvice, inquiry, quoteLabel = "Be om tilbud",
}: Props) {
  const { area, title, description, photo, heading } = page;
  const url = siteConfig.url + area.href;
  const crumbs = [
    { name: "Forside", href: "/" },
    { name: "Gulvlegging", href: "/gulvlegging" },
    { name: area.name, href: area.href },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
        inLanguage: "nb-NO", breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map(({ name, href }, i) => ({
          "@type": "ListItem", position: i + 1, name, item: new URL(href, siteConfig.url).href,
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-white text-[#1E1E1E] [overflow-wrap:anywhere]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <section className="mx-auto max-w-6xl px-6 pt-24 pb-14 md:pb-20">
          <nav aria-label="Brødsmuler" className="mb-6 text-sm text-gray-600">
            <ol className="flex flex-wrap items-center gap-x-2">
              {crumbs.map(({ name, href }, i) => (
                <li key={href} className="flex min-h-11 items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {href === area.href
                    ? <span aria-current="page">{name}</span>
                    : <Link href={href} className="inline-flex min-h-11 items-center underline underline-offset-4">{name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold leading-tight text-balance sm:text-4xl lg:text-5xl">{heading}</h1>
              <p className="mt-5 text-lg text-gray-600">{intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/#kontakt" className={button}>{quoteLabel}</Link>
                <PhoneLink className="inline-flex min-h-11 items-center rounded-xl border border-gray-300 px-5 py-3 text-sm hover:border-gray-500">
                  Ring oss<span className="sr-only"> på {siteConfig.phoneDisplay}</span>
                </PhoneLink>
              </div>
            </div>
            <figure className="min-w-0">
              <Image
                src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority
                sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1152px) calc((100vw - 80px) / 2), 528px"
                className="h-auto w-full rounded-2xl border border-gray-200 bg-[#F5F3EF]"
              />
              <figcaption className="mt-3 text-sm text-gray-600">{caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="border-y border-gray-200 bg-[#F5F3EF]">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">{children}</div>
        </section>

        <PriceOptions area={area.name} laborAdvice={laborAdvice} />

        <section aria-labelledby="sporsmal" className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <h2 id="sporsmal" className="text-3xl font-semibold">Spørsmål før du bestiller</h2>
          <div className="mt-7 divide-y divide-gray-200 rounded-2xl border border-gray-200">
            {questions.map(({ question, answer }) => (
              <details key={question} className="px-5 sm:px-6">
                <summary className="cursor-pointer py-5 font-medium">{question}</summary>
                <p className="max-w-3xl pb-5 leading-relaxed text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-semibold">Hva skal vi ta med i tilbudet?</h2>
            <p className="mt-4 leading-relaxed text-gray-600">{inquiry}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/#kontakt" className={button}>Be om tilbud</Link>
              <Link href="/prosjekter" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                Se tidligere gulvprosjekter
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
