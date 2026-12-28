import Header from "@/components/Header";
import Services from "@/components/Services";
import HomePackageOffers from "@/components/HomePackageOffers";
import HomeClient from "@/components/HomeClient";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import FAQSchema from "@/components/FAQSchema";
import Hero from "@/components/Hero";
import CustomerReviews from "@/components/CustomerReviews";
import TrustStrip from "./TrustStrip";
import LocalSEO from "./LocalSeo";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { getPublishedProjects } from "@/lib/projects";
import { getNorwegianResponseLine } from "@/lib/responseLine";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-white text-[#1E1E1E]">
      <FAQSchema />
      <Header />
      {/* HERO */}
      <Hero/>
      {/* TRUST STRIP */}
      <TrustStrip/>
      {/* SERVICES */}
        <Services />
      {/* FLOORING, DELIVERY & INSTALLATION PACKAGES */}
      <HomePackageOffers />
      {/* WHY US */}
      <WhyUs />
      {/* GALLERY */}
      <Gallery projectCount={getPublishedProjects().length} />
      {/* Customer Reviews */}
      <CustomerReviews/>
      {/* PROCESS */}
      <Process />
      {/* HOME CLIENT - PRICE CALCULATOR & CONTACT FORM */}
      {/* Keep #pris for existing calculator links and support the #priser alias. */}
      <div id="priser"><HomeClient explainCalculator /></div>
      {/* LOKAL SEO */}
      <LocalSEO/>
      {/* FAQ */}
      <FAQ />
      {/* Keep the mobile CTA spacer after content instead of above the hero. */}
      <StickyMobileCTA contactId="kontakt" initialResponseLine={getNorwegianResponseLine()} />
    </main>
  );
}
