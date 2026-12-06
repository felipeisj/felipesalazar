import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const SITE_URL = "https://felipesalazar.cl";
const SITE_TITLE = "Software a medida y automatización con IA para empresas | Felipe Salazar";
const SITE_DESCRIPTION =
  "Software a medida y automatización con IA para empresas en Chile: sistemas internos y apps de terreno, automatización de procesos y atención por WhatsApp. Trato directo con un desarrollador senior.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Felipe Salazar",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Felipe Salazar",
    "software a medida chile",
    "desarrollo de software para empresas",
    "automatización de procesos con ia",
    "software para constructoras",
    "control de combustible empresa",
    "software arriendo de maquinaria",
    "sistema de gestión de flota",
    "bot de whatsapp con ia",
    "automatizar whatsapp empresa",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Felipe Salazar",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#16161d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} scroll-smooth`}>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17500708468"
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17500708468');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-paper text-ink">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
