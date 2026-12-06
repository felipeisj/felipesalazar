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
const SITE_TITLE = "Asistentes de WhatsApp con IA y automatización para empresas | Felipe Salazar";
const SITE_DESCRIPTION =
  "Automatizo la atención y las ventas de tu empresa con IA: asistentes de WhatsApp que responden 24/7, califican y derivan a tus vendedores, más software a medida para tu operación. Chile, trato directo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Felipe Salazar",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Felipe Salazar",
    "bot de whatsapp con ia",
    "asistente de whatsapp para empresas",
    "automatizar whatsapp empresa chile",
    "crm whatsapp chile",
    "automatización con inteligencia artificial",
    "chatbot whatsapp ventas",
    "software a medida chile",
    "software para constructoras",
    "software arriendo de maquinaria",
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
