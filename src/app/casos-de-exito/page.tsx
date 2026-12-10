import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { SuccessCasesMetadata } from '@/global/metadata';
import {
  successCases,
  getSuccessCasesStats,
} from '@/data/success-cases/success-cases.data';
import { SuccessCasesGrid } from '@/components/success-cases';
import { WhatsAppService } from '@/global/services';
import { WhatsAppIcon } from '@/global/components';

export const metadata: Metadata = SuccessCasesMetadata;

export default function CasosDeExitoPage() {
  const stats = getSuccessCasesStats(successCases);
  const whatsappUrl = WhatsAppService.getWhatsAppUrl(
    WhatsAppService.DEFAULT_NUMBER,
    'Hola, vi sus casos de éxito y quiero consultar por la recuperación de cartera de mi empresa.'
  );

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="pt-28 pb-14 bg-linear-to-b from-cyan-50/70 to-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-50 border border-cyan-100 px-4 py-1.5 text-sm font-semibold text-cyan-800 mb-5">
              <ShieldCheck className="w-4 h-4 text-cyan-700" aria-hidden="true" />
              Resultados reales y verificables
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-cyan-800 tracking-tight mb-4">
              Casos de éxito
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              Resultados verificables en recuperación de cartera empresarial
              gestionados por Grupo Coactiva S.A.S., respaldados con evidencia
              documental anonimizada para proteger la privacidad de las partes.
            </p>
          </div>

          {/* Summary Metrics Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Casos documentados
              </p>
              <p className="mt-1 text-3xl font-extrabold text-cyan-800">
                {stats.totalCases}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Cuantía acumulada gestionada
              </p>
              <p className="mt-1 text-3xl font-extrabold text-cyan-800">
                {stats.totalAmountFormatted}{' '}
                <span className="text-base font-bold text-cyan-700">COP</span>
              </p>
              {stats.totalAmountUSD > 0 && (
                <p className="mt-1 text-sm font-bold text-cyan-700">
                  + {stats.totalAmountUSDFormatted}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Privacy Notice Banner */}
          <div
            role="note"
            className="bg-cyan-50 border border-cyan-100 rounded-2xl p-5 flex items-start gap-4"
          >
            <div className="shrink-0 rounded-xl bg-cyan-800/10 p-2.5 text-cyan-800">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-sm text-cyan-950 leading-relaxed">
              <p className="font-semibold text-cyan-900 mb-1">
                Compromiso con la protección de datos y reserva documental
              </p>
              <p className="text-gray-700">
                Por cumplimiento normativo y confidencialidad, los datos
                personales, números de identificación (NIT y cédulas), firmas,
                información de contacto e identidad de los deudores han sido
                ocultados de forma permanente en cada imagen y PDF publicado. En
                los soportes solo permanecen visibles la empresa cliente
                acreedora, la cuantía gestionada y la mención a GRUPO COACTIVA
                S.A.S.
              </p>
            </div>
          </div>

          {/* Full Cases Grid */}
          <SuccessCasesGrid cases={successCases} />

          {/* Bottom CTA Block */}
          <div className="bg-cyan-800 text-white rounded-2xl p-8 sm:p-12 shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  ¿Su empresa tiene cartera vencida por recuperar?
                </h2>
                <p className="mt-3 text-cyan-100 text-base sm:text-lg leading-relaxed">
                  Nuestro equipo jurídico y de negociación evalúa su cartera sin
                  compromiso y diseña una estrategia efectiva de recuperación.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link
                  href="/comunicate-con-grupo-coactiva"
                  className="inline-flex items-center justify-center gap-2 bg-white text-cyan-800 hover:bg-gray-100 px-6 py-3.5 rounded-xl font-semibold transition-colors shadow-sm"
                >
                  <span>Solicitar consulta</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-600 text-white border border-cyan-500/40 px-6 py-3.5 rounded-xl font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
