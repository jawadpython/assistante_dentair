import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-arabic";
import "./globals.css";
import { siteConfig } from "@/config/site";

const metadataBase = siteConfig.siteUrl
  ? new URL(siteConfig.siteUrl)
  : undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default:
      "Assistante Dentaire Professionnelle | SYNET Formation",
    template: "%s | SYNET Formation",
  },
  description:
    "تكوين Assistante Dentaire Professionnelle حضوري بالدار البيضاء لمدة 6 أشهر، يجمع بين التكوين النظري والتطبيقي والتدريب الميداني داخل عيادة طب الأسنان.",
  ...(siteConfig.siteUrl
    ? { alternates: { canonical: "/" } }
    : {}),
  keywords: [
    "SYNET Formation",
    "Assistante Dentaire Professionnelle",
    "تكوين مساعد طبيب الأسنان الدار البيضاء",
    "formation assistante dentaire Casablanca",
    "تكوين مساعد طبيب الأسنان بالمغرب",
  ],
  openGraph: {
    type: "website",
    locale: "ar_MA",
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    siteName: siteConfig.brandName,
    title:
      "Assistante Dentaire Professionnelle | SYNET Formation",
    description:
      "تكوين في 8 محاور أساسية، مع يوم تطبيقي داخل عيادة الأسنان وStage مضمون.",
    images: [
      {
        url: siteConfig.heroImage,
        width: 1500,
        height: 1000,
        alt: "تطبيق مهني داخل بيئة طب الأسنان",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assistante Dentaire Professionnelle | SYNET Formation",
    description:
      "تكوين حضوري تطبيقي بالدار البيضاء في مساعد طبيب الأسنان.",
    images: [siteConfig.heroImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#174b36",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
