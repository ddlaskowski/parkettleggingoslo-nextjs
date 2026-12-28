import { createPageMetadata } from "@/lib/metadata";
import { getProjectBySlug } from "@/lib/projects";
import { localAreas, type LocalArea } from "@/lib/siteConfig";

export type LocalPage = {
  area: LocalArea;
  title: string;
  heading: string;
  description: string;
  photo: { src: string; alt: string; width: number; height: number };
};

export function localMetadata({ title, description, area, photo }: LocalPage) {
  const metadata = createPageMetadata({
    title,
    description,
    pathname: area.href,
    image: { url: photo.src, alt: photo.alt, width: photo.width, height: photo.height },
  });
  // Frazy dotyczące Oslo są przypisane do głównego layoutu.
  return { ...metadata, keywords: null };
}

// Kolejność odpowiada prezentacji projektów. Powiązania działają w obie strony.
export const localProjects = [
  { area: localAreas.baerum, project: getProjectBySlug("fiskebensparkett-bekkestua") },
  { area: localAreas.baerum, project: getProjectBySlug("fiskebensparkett-hovik") },
  { area: localAreas.baerum, project: getProjectBySlug("herdet-tregulv-fiskeben-jar") },
  { area: localAreas.asker, project: getProjectBySlug("pergo-lofoten-asker") },
  { area: localAreas.asker, project: getProjectBySlug("fiskebenslaminat-asker") },
];

export function projectsFor(area: LocalArea) {
  return localProjects.filter((item) => item.area.href === area.href).map(({ project }) => project);
}
