import type { Metadata } from 'next';
import { absoluteUrl, SITE_NAME, LOCALE } from '@/global/seo/site.config';

const path = '/nuestros-servicios/investigacion-deudores-y-clientes';
const description =
  'Investigaciones patrimoniales, financieras y comerciales de personas naturales y jurídicas en Colombia: inmuebles, vehículos, vinculaciones comerciales y activos para crédito o cobro jurídico.';

export const InvestigacionDeudoresMetadata: Metadata = {
  title: 'Investigación de Deudores y Clientes',
  description,

  alternates: { canonical: absoluteUrl(path) },

  openGraph: {
    title: 'Investigación de Deudores y Clientes en Colombia',
    description,
    type: 'website',
    locale: LOCALE,
    url: absoluteUrl(path),
    siteName: SITE_NAME,
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Investigación de Deudores y Clientes',
    description,
  },
};
