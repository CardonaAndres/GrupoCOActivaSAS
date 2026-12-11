import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/global/seo/og-image';

export const alt = 'Servicio de investigación patrimonial, financiera y comercial de deudores y clientes';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Investigación especializada',
    title: 'Investigación de deudores y clientes',
    subtitle: 'Bienes, activos y realidad patrimonial · Investigue antes de otorgar crédito o cobrar',
  });
}
