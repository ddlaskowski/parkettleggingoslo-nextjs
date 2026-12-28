import LocalFlooringPage from "@/components/LocalFlooringPage";
import { localMetadata, type LocalPage } from "@/lib/localFlooring";
import { localAreas } from "@/lib/siteConfig";
import photo from "@/public/bg_02.jpg";

const page: LocalPage = {
  area: localAreas.lillestrom,
  title: "Gulvlegger i Lillestrøm – fjerning og legging av gulv",
  heading: "Legging av parkett og laminat i Lillestrøm",
  description: "Skal du bytte gulv i Lillestrøm? Vi legger parkett og laminat. Du velger om vi også skal fjerne det gamle gulvet og kjøre bort avfallet.",
  photo: { ...photo, alt: "Lyst gulv i åpen stue med spiseplass og vindusrekke" },
};

export const metadata = localMetadata(page);

const options = [
  ["Du kjører bort det gamle gulvet", "Vi tar opp gulvet og legger det nye."],
  ["Du tar opp det gamle gulvet", "Vi legger det nye gulvet og tar med avfallet etter avtale."],
  ["Du vil overlate hele jobben til oss", "Vi avtaler fjerning, klargjøring, legging og bortkjøring samlet."],
];

const questions = [
  {
    question: "Hvordan bruker jeg kalkulatoren når jeg kjører avfallet selv?",
    answer: "Når du krysser av for «Fjerning av gammelt gulv», foreslår kalkulatoren også bortkjøring. Velg «Ingen» under «Avfallshåndtering» hvis du kjører bort alt selv. Fjerning av gulvet vil fortsatt være valgt.",
  },
  {
    question: "Kan dere hente gulvet jeg allerede har tatt opp?",
    answer: "Ja, det kan vi avtale når vi skal legge det nye gulvet. La «Fjerning av gammelt gulv» stå uten kryss og velg «Avfallshåndtering inkl. gammelt gulv». Oppgi hva gulvet består av og omtrent hvor mye som skal hentes. Ved tungt avfall fastsetter vi endelig pris etter befaring.",
  },
  {
    question: "Hva om jeg bare vil ha hjelp med emballasje og kapp?",
    answer: "Velg «Avfall etter legging (emballasje og monteringsavfall)». Det dekker vanlig avfall fra monteringen. Du ordner selv bortkjøring av det gamle gulvet.",
  },
];

export default function LillestromPage() {
  return (
    <LocalFlooringPage
      page={page}
      intro="Har du en tilhenger og vil kjøre bort det gamle gulvet selv? Vi kan ta opp gulvet og legge nytt. Har du allerede fjernet gulvet, kan du i stedet be oss om å ta med avfallet når vi er ferdige."
      caption="Fra bildegalleriet vårt · Åpen stue med spiseplass og lyst gulv"
      questions={questions}
      laborAdvice="Velg gulvet du skal legge, og oppgi arealet. Kryss av for «Fjerning av gammelt gulv» hvis vi skal ta det opp. Kontroller deretter hva som er valgt under «Avfallshåndtering»."
      inquiry="Oppgi adresse eller område i Lillestrøm, areal, gulvtype i dag og hva du vil legge i stedet. Skriv hvem som tar opp gulvet og hvem som kjører bort avfallet. Etasje og adkomst er nyttig å vite hvis vi skal bære ut det gamle gulvet."
    >
      <h2 className="text-3xl font-semibold">Hvem gjør hva når gulvet skal byttes?</h2>
      <dl className="mt-8 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
        {options.map(([choice, work]) => (
          <div key={choice} className="grid gap-2 p-5 sm:grid-cols-2 sm:gap-8 sm:p-6">
            <dt className="font-semibold">{choice}</dt>
            <dd className="text-gray-600">{work}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-3xl leading-relaxed text-gray-700">
        Når det gamle gulvet er borte, kan vi se om undergulvet trenger utbedring før vi legger parkett eller laminat.
        Si fra om du har sett løse partier eller merket at gulvet svikter enkelte steder.
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
        Skal du levere avfallet selv? Hos <a href="https://roaf.no/gjenvinningsstasjoner/" className="underline underline-offset-4">ROAF</a> finner du åpningstidene for gjenvinningsstasjonene på Berger, i Fetsund og på Sørumsand. Sjekk hva du kan levere før du drar.
      </p>
    </LocalFlooringPage>
  );
}
