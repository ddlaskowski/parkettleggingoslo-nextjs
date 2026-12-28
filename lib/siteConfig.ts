export const localAreas = {
  baerum: { name: "Bærum", href: "/gulvlegging-baerum" },
  asker: { name: "Asker", href: "/gulvlegging-asker" },
  lillestrom: { name: "Lillestrøm", href: "/gulvlegging-lillestrom" },
  lorenskog: { name: "Lørenskog", href: "/gulvlegging-lorenskog" },
  drammen: { name: "Drammen", href: "/gulvlegging-drammen" },
} as const;

export type LocalArea = (typeof localAreas)[keyof typeof localAreas];
export const serviceAreas = ["Oslo", ...Object.values(localAreas).map(({ name }) => name)] as const;

export const siteConfig = {
  siteName: "Parkettlegging Oslo",
  companyName: "Laskowski Bygg",
  orgNr: "996 768 031",
  phoneE164: "+4796861689",
  phoneDisplay: "+47 968 61 689",
  email: "laskowskibygg@gmail.com",
  addressLine: "Løkebergveien 15",
  postalCode: "1344",
  city: "Haslum",
  country: "NO",
  area: new Intl.ListFormat("nb-NO").format(serviceAreas),
  url: "https://parkettleggingoslo.no",
} as const;
