const unsplash = (photo: string, width: number) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`;

export const siteConfig = {
  brandName: "SYNET Formation",
  brandMark: "ADP",
  shortDescription:
    "تكوين Assistante Dentaire Professionnelle حضوري بالدار البيضاء، نظري وتطبيقي.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "",
  locationAr: "الدار البيضاء",
  locationLatin: "Casablanca",
  whatsappNumber: "212775004247",
  whatsappDisplay: "+212 775 004 247",
  // Add the verified profile URL here when supplied.
  instagramUrl: "",
  heroImage: unsplash("photo-1606811971618-4486d14f3f99", 1500),
};
