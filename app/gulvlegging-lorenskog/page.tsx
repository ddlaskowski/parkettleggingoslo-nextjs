import LocalFlooringPage from "@/components/LocalFlooringPage";
import { localMetadata, type LocalPage } from "@/lib/localFlooring";
import { localAreas } from "@/lib/siteConfig";
import photo from "@/public/work/parkettleggingoslo_08.jpg";

const page: LocalPage = {
  area: localAreas.lorenskog,
  title: "Legging av parkett i Lørenskog – har du eget gulv?",
  heading: "Gulvlegger i Lørenskog",
  description: "Har du kjøpt parkett til boligen i Lørenskog? Vi vurderer undergulvet og kan gi tilbud på avretting, legging og montering av nye gulvlister.",
  photo: { ...photo, alt: "Gulvpakke på lyse gulvbord i rett mønster" },
};

export const metadata = localMetadata(page);

const questions = [
  {
    question: "Hva om jeg ikke vet om gulvet er plant?",
    answer: "Fortell oss hvor du har lagt merke til ujevnheter. Hvis du er usikker på hva som skjuler seg under det gamle gulvet, kan vi avtale når undergulvet kan undersøkes.",
  },
  {
    question: "Bør jeg kjøpe underlag samtidig med parketten?",
    answer: "Sjekk først om parketten har underlag fra før, og hva produsenten anbefaler for undergulvet ditt. Bor du i et sameie eller borettslag? Nevn gjerne om styret har gitt deg informasjon om trinnlyd eller valg av underlag før du kjøper det.",
  },
  {
    question: "Kan dere også levere og montere nye gulvlister?",
    answer: "Ja. Fortell hvilke rom som skal ha nye lister, og om de gamle fortsatt sitter på veggen. Vi kan ta med både listene og monteringen i tilbudet. Oppgi gjerne ønsket profil, høyde og farge.",
  },
];

export default function LorenskogPage() {
  return (
    <LocalFlooringPage
      page={page}
      intro="Har du allerede kjøpt parketten? Vi kan legge den for deg. Før vi gir et tilbud, avklarer vi hva som ligger på gulvet i dag, om undergulvet må avrettes og hvilke lister du ønsker."
      caption="Fra bildegalleriet vårt · Gulvpakke på lyse gulvbord i rett mønster"
      questions={questions}
      laborAdvice="Velg klikkparkett eller limt parkett ut fra hvordan gulvet ditt skal monteres. Du kan beregne arbeidspris med og uten avretting og legge til montering av nye gulvlister."
      inquiry="Skriv hvor i Lørenskog jobben skal gjøres, hvilke rom parketten skal legges i og hvor mange kvadratmeter du har kjøpt. Fortell om du har skaffet underlag og nye lister, eller om du ønsker at vi tar dem med i tilbudet."
    >
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-3xl font-semibold">Dette kan du finne på pakken</h2>
          <p className="mt-4 leading-relaxed text-gray-700">
            Se etter produsent, produktnavn og tykkelse på etiketten. Har du en lenke til gulvet, kan du lime den inn i meldingen. Da kan vi sjekke hvordan akkurat ditt gulv skal monteres.
          </p>
          <h3 className="mt-6 text-xl font-semibold">Fra undergulv til nye lister</h3>
          <p className="mt-3 leading-relaxed text-gray-700">
            Vi vurderer om undergulvet er plant nok for parketten, og avtaler eventuell avretting før legging.
            Tykkelsen på parketten og underlaget har betydning for hvor høyt det nye gulvet kommer opp på veggen. Det er nyttig å vite når du velger nye lister.
          </p>
        </div>
        <aside className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <h3 className="font-semibold text-[#805B36]">Eksempel på forespørsel</h3>
          <p className="mt-4 text-lg leading-relaxed">
            «Jeg har kjøpt parkett til stuen og gangen i Lørenskog. Det er ca. 45 m² til sammen. Jeg ønsker pris på legging og nye lister. Kan dere også vurdere om gulvet må avrettes?»
          </p>
        </aside>
      </div>
    </LocalFlooringPage>
  );
}
