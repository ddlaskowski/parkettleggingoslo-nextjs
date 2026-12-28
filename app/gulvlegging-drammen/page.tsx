import LocalFlooringPage from "@/components/LocalFlooringPage";
import { localMetadata, type LocalPage } from "@/lib/localFlooring";
import { localAreas } from "@/lib/siteConfig";
import photo from "@/public/work/parkettleggingoslo_03.jpg";

const page: LocalPage = {
  area: localAreas.drammen,
  title: "Gulvlegging i Drammen – parkett i flere rom",
  heading: "Gulvlegging og parkettlegging i Drammen",
  description: "Skal du legge nytt gulv i flere rom i Drammen? Vi vurderer høydeforskjeller, terskler og overganger og gir tilbud på legging og nye gulvlister.",
  photo: { ...photo, alt: "Overgang med nivåforskjell mellom to gulvflater" },
};

export const metadata = localMetadata(page);

const questions = [
  {
    question: "Kan gulvet legges uten terskler mellom rommene?",
    answer: "Det avhenger blant annet av gulvtypen, rommenes form og monteringsanvisningen. Vi vurderer hvor gulvet kan legges sammenhengende, og hvor det trengs en overgangslist.",
  },
  {
    question: "Hvordan vet jeg om døren kan åpnes etter legging?",
    answer: "Se hvor det er minst plass under dørbladet når du åpner døren. Vi sammenligner klaringen med den planlagte gulvhøyden og tar hensyn til hva som skal fjernes, eventuelt underlag og tykkelsen på det nye gulvet.",
  },
  {
    question: "Hva hvis jeg også trenger gulvet levert?",
    answer: "Velger du en av de to gulvpakkene våre i Drammen, er transport og innbæring helt inn i boligen inkludert. Trenger du avretting eller nye gulvlister, avtaler vi det i tillegg.",
  },
];

export default function DrammenPage() {
  return (
    <LocalFlooringPage
      page={page}
      intro="Når du går fra gangen inn i stuen, vil du kanskje at gulvet skal fortsette gjennom døråpningen. Før vi avtaler en slik løsning, ser vi på høyden i begge rom, plassen under døren og hvordan gulvet skal legges."
      caption="Fra bildegalleriet vårt · Overgang mellom to gulv i ulik høyde"
      questions={questions}
      laborAdvice="Skal du ha samme gulv og mønster i flere rom, kan du bruke det samlede arealet i kalkulatoren. Beskriv høydeforskjeller og terskler i meldingen, så kan vi vurdere tilpasningene ved hver dør."
      inquiry="Oppgi hvor i Drammen du bor, hvilke rom du vil legge parkett i og arealet i hvert rom. Beskriv gulvet på begge sider av døråpningene. Si også hvor du vil ha nye gulvlister og hvilke terskler du vil beholde."
    >
      <h2 className="text-3xl font-semibold">Gå gjennom rommene før du ber om pris</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          "Noter omtrent hvor stort hvert rom er.",
          "Legg merke til hvor gulvet møter fliser eller et gulv du vil beholde.",
          "Fortell hvilke terskler du vil beholde, og hvor du helst vil ha en åpen overgang.",
        ].map((step, index) => (
          <li key={step} className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-sm font-medium text-[#805B36]" aria-hidden="true">0{index + 1}</span>
            <p className="mt-3 text-lg">{step}</p>
          </li>
        ))}
      </ol>
      <h3 className="mt-8 text-xl font-semibold">Der parketten møter flisene</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-gray-700">
        Skal flisene i gangen bli liggende? Da har vi en fast høyde å gå ut fra. Vi ser på hvor høyt parketten vil bygge med underlag, og vurderer hvilken profil som passer i overgangen. Ved dørkarmen planlegger vi også hvordan de nye gulvlistene skal avsluttes.
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
        Har du ubrukte parkettbord til overs etter leggingen? Hos <a href="https://www.rfd.no/sorteringsguide/ombruk/byggevarer-til-ombruk" className="underline underline-offset-4">RfD</a> kan du se hvilke materialer som kan leveres til ombruk i Drammen.
      </p>
    </LocalFlooringPage>
  );
}
