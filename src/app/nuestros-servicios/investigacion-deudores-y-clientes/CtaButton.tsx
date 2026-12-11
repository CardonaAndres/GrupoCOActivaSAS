'use client';

import { WhatsAppIcon } from '@/global/components';
import { WhatsAppService } from '@/global/services';

interface Props {
  label?: string;
}

const INVESTIGACION_WHATSAPP_MESSAGE =
  '¡Hola! Quisiera solicitar información sobre el servicio de Investigación de Deudores y Clientes (investigaciones patrimoniales, financieras y comerciales) de Grupo Coactiva S.A.S.';

export const CtaButton = ({ label = 'Solicitar Consulta Gratuita' }: Props) => (
  <a
    href={WhatsAppService.getWhatsAppUrl(
      WhatsAppService.DEFAULT_NUMBER,
      INVESTIGACION_WHATSAPP_MESSAGE
    )}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
    onClick={() => WhatsAppService.trackWhatsAppConversion()}
  >
    <WhatsAppIcon className="w-5 h-5" />
    {label}
  </a>
);
