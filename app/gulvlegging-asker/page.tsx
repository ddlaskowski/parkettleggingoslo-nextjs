import ProjectCard from "@/components/ProjectCard";
import LocalFlooringPage from "@/components/LocalFlooringPage";
import { localMetadata, projectsFor, type LocalPage } from "@/lib/localFlooring";
import { localAreas } from "@/lib/siteConfig";
import photo from "@/public/bg_03.jpg";

const [pergo, kronotex] = projectsFor(localAreas.asker);
const room = pergo?.images.find(({ id }) => id === "material");

const page: LocalPage = {
  area: localAreas.asker,
  title: "Gulvlegger i Asker – legging av parkett og laminat",
  heading: "Legging av parkett og laminat i Asker",
  description: "Vurderer du rette bord eller fiskeben? Se to gulv vi har lagt i Asker, og få et tilbud på legging av parkett eller laminat i ett eller flere rom.",
  photo: room ?? { ...photo, alt: "Brede gulvbord i stue med kjøkken og åpning mot terrassen" },
};

export const metadata = localMetadata(page);

const questions = [
  {
    question: "Hva bør jeg oppgi hvis jeg vil sammenligne to alternativer?",
    answer: "Oppgi arealet i hvert rom og hvilke to gulv du vurderer. Fortell om du vil beholde tersklene, og om vi skal fjerne det gamle gulvet. Da kan vi sammenligne alternativene med samme omfang på forarbeidet.",
  },
  {
    question: "Kan jeg velge fiskeben på soverommet og rette bord i gangen?",
    answer: "Ja, vi kan planlegge hvert rom for seg. Ta med tykkelsen på begge gulvene og eventuelle underlag. Da kan vi se hvordan gulvene vil møtes under døren og om det er behov for en overgangslist.",
  },
  {
    question: "Trenger jeg like mye materiale til begge mønstrene?",
    answer: "Antall pakker avhenger av hvor mye hver pakke dekker og hvor mye som går med til kutt. Ved fiskeben ser vi særlig på hvordan stavene møter veggene. Send mål på rommene før du bestiller, så kan vi vurdere mengden for hvert alternativ.",
  },
];

export default function AskerPage() {
  return (
    <LocalFlooringPage
      page={page}
      intro="Ønsker du samme gulv i stuen og på soverommene, eller vil du gi rommene ulikt preg? Vi legger både parkett og laminat. Valg av materiale og mønster påvirker hvordan vi planlegger hvert rom."
      caption={room ? "Pergo Lofoten i stuen i Asker" : "Fra bildegalleriet vårt · Brede gulvbord i en åpen stue"}
      questions={questions}
      laborAdvice="Vil du sammenligne to gulv? Beregn arbeidsprisen for hvert alternativ med samme areal og tilvalg. Bytt gulvtype og mønster, og noter begge estimatene før du sender en forespørsel."
      inquiry="Skriv hvor i Asker boligen ligger. Før opp rommene hver for seg med omtrentlige mål. Legg gjerne ved lenker til gulvene du vurderer, og beskriv ønsket mønster i hvert rom."
    >
      <h2 className="text-3xl font-semibold">Rette parkettbord eller laminat i fiskeben?</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
        {pergo && kronotex
          ? "I disse to oppdragene i Asker la vi begge gulvene flytende. I stuen og to soverom klikket vi parkettbordene sammen i rette rader. I den andre boligen la vi laminat i fiskebensmønster på tre soverom."
          : "Med rette bord velger vi hvilken vei radene skal løpe gjennom rommet. Med fiskeben planlegger vi hvor spissene i mønsteret skal ligge sett fra døråpningen."}
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {pergo && <ProjectCard project={pergo} imageId="detail" showDescription />}
        {kronotex && <ProjectCard project={kronotex} imageId="material" showDescription />}
      </div>
      <p className="mt-6 max-w-3xl leading-relaxed text-gray-700">
        Se inn i rommet fra gangen. Med rette bord kan du la radene følge den lengste veggen. Velger du fiskeben, kan vi prøve ut hvor midtlinjen bør ligge for at mønsteret skal komme godt frem når du åpner døren.
      </p>
    </LocalFlooringPage>
  );
}
