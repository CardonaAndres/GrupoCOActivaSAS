import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME, LOCALE } from "@/global/seo/site.config";

const path = "/casos-de-exito";
const description =
  "Conoce casos reales y verificables de recuperación de cartera empresarial gestionados por Grupo Coactiva S.A.S., con soporte documental anonimizado.";

export const SuccessCasesMetadata: Metadata = {
  title: "Casos de Éxito en Recuperación de Cartera",
  description,

  alternates: { canonical: absoluteUrl(path) },

  openGraph: {
    title: "Casos de Éxito en Recuperación de Cartera | Grupo Coactiva SAS",
    description,
    url: absoluteUrl(path),
    siteName: SITE_NAME,
    locale: LOCALE,
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Casos de Éxito en Recuperación de Cartera | Grupo Coactiva SAS",
    description,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
