import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { getProjectCover } from "@/lib/projects";
import LocalFlooringPage from "@/components/LocalFlooringPage";
import { localMetadata, projectsFor, type LocalPage } from "@/lib/localFlooring";
import { localAreas } from "@/lib/siteConfig";
import photo from "@/public/work/parkettleggingoslo_01.jpg";

const [bekkestua, hovik, jar] = projectsFor(localAreas.baerum);

const page: LocalPage = {
  area: localAreas.baerum,
  title: "Gulvlegger i Bærum – parkett og fiskebensgulv",
  heading: "Gulvlegging og parkettlegging i Bærum",
  description: "Se gulv vi har lagt på Bekkestua, Høvik og Jar. Vi kan vurdere undergulvet, legge parkett og montere nye gulvlister i Bærum.",
  photo: bekkestua ? getProjectCover(bekkestua) : { ...photo, alt: "Fiskebensmønster gjennom en dobbel døråpning" },
};

export const metadata = localMetadata(page);

const questions = [
  {
    question: "Kan jeg få ett tilbud på avretting, legging og lister?",
    answer: "Ja. Oppgi hvilke rom det gjelder, og om det gamle gulvet skal fjernes. Vi vurderer om undergulvet må avrettes og tar med de arbeidene du ønsker i tilbudet.",
  },
  {
    question: "Hvordan velger vi retning på fiskebensmønsteret?",
    answer: "Stå i døråpningen og se inn i rommet. Er det en lang vegg eller en åpning mot neste stue du vil at mønsteret skal følge? Vi bruker den linjen som utgangspunkt og ser hvor kuttene vil komme langs veggene.",
  },
  {
    question: "Bør jeg velge gulvlister før det gamle gulvet tas opp?",
    answer: "Du kan gjerne velge profil og farge nå. Vent med å bestemme høyden hvis det nye gulvet bygger mindre enn det gamle. Da kan vi først se hvor høyt merkene etter de gamle listene går opp på veggen.",
  },
];

export default function BaerumPage() {
  return (
    <LocalFlooringPage
      page={page}
      quoteLabel="Be om tilbud på gulvlegging"
      intro={<>
        Har du valgt fiskebensparkett og lurer på hva som må gjøres før den kan legges?{" "}
        {bekkestua
          ? `På Bekkestua avrettet vi undergulvet i to stuer, la rundt ${bekkestua.approximateAreaM2} m² parkett fra ${bekkestua.manufacturer} og monterte nye gulvlister.`
          : "Vi undersøker undergulvet og planlegger mønsteret og avslutningene før vi begynner."}
      </>}
      caption={bekkestua
        ? <Link className="underline underline-offset-4" href={`/prosjekter/${bekkestua.slug}`}>Se prosjektet på Bekkestua</Link>
        : "Fra bildegalleriet vårt · Fiskeben gjennom en dobbel døråpning"}
      questions={questions}
      laborAdvice="Velg gulvtype og «Fiskeben» hvis det er mønsteret du har valgt. Se hva montering av gulvlister gjør med arbeidsprisen. Er du usikker på om gulvet må avrettes, kan du be oss vurdere det i forespørselen."
      inquiry="Oppgi hvor i Bærum du bor, omtrent hvor mange kvadratmeter det gjelder og hvilket gulv du har valgt. Si gjerne om du trenger nye gulvlister, og om rommene har gulvvarme."
    >
      <h2 className="text-3xl font-semibold">{bekkestua && hovik && jar ? "Tre gulv i fiskebensmønster" : "Planlegging av fiskebensgulv"}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
        {bekkestua && "På Bekkestua limte vi stavene til hverandre. Gulvet ligger flytende, uten lim mot undergulvet. "}
        Når vi skal legge fiskeben hos deg, sjekker vi først hvordan stavene i akkurat ditt gulv skal føyes sammen. Monteringsanvisningen avgjør også hva som kreves av undergulvet.
      </p>
      {(hovik || jar) && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {hovik && <ProjectCard project={hovik} showDescription />}
          {jar && <ProjectCard project={jar} showDescription />}
        </div>
      )}
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-600">
        Gulvene i prosjektene er eksempler på tidligere arbeid. Vi har ikke fått bekreftet at modellene er de samme som i dagens gulvpakker.
      </p>
      <Link href="/fiskebensparkett" className="mt-3 inline-flex min-h-11 items-center text-sm text-[#805B36] underline underline-offset-4">
        Les om legging av fiskebensparkett
      </Link>
    </LocalFlooringPage>
  );
}
