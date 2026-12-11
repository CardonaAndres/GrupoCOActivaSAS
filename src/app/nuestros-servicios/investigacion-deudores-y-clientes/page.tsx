import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Car,
  CheckCircle,
  FileCheck2,
  Gavel,
  Network,
  Scale,
  SearchCheck,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CtaButton } from './CtaButton';
import { investigacionDeudoresFAQs } from '@/data';
import { InvestigacionDeudoresMetadata } from '@/global/metadata';
import { SITE_NAME, SITE_URL, absoluteUrl } from '@/global/seo/site.config';
import { FAQSchema } from '@/components/common/faq/FAQSchema';
import { FAQSection } from '@/components/common/faq/FAQSection';
import { CompaniesCarouselSection } from '@/global/components';

export const metadata = InvestigacionDeudoresMetadata;

const pageUrl = absoluteUrl('/nuestros-servicios/investigacion-deudores-y-clientes');

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: 'Investigación de Deudores y Clientes',
      serviceType: 'Investigaciones patrimoniales, financieras y comerciales',
      description:
        'Investigaciones especializadas de personas naturales y jurídicas para identificar bienes inmuebles, vehículos, información empresarial, vinculaciones comerciales, garantías mobiliarias y demás información patrimonial legalmente accesible.',
      url: pageUrl,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Colombia' },
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Empresas acreedoras y áreas de crédito y cartera en Colombia',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Investigación de Deudores y Clientes',
          item: pageUrl,
        },
      ],
    },
  ],
};

const scopeItems = [
  { icon: Building2, title: 'Bienes inmuebles' },
  { icon: Car, title: 'Vehículos' },
  { icon: Briefcase, title: 'Información empresarial' },
  { icon: Network, title: 'Vinculaciones comerciales' },
  { icon: FileCheck2, title: 'Garantías mobiliarias' },
  { icon: ShieldCheck, title: 'Información patrimonial legal' },
];

const useCases = [
  {
    icon: SearchCheck,
    eyebrow: 'Prevención comercial',
    title: 'Investigue antes de otorgar crédito',
    description:
      'Nuestro servicio permite conocer la realidad patrimonial y comercial de clientes y deudores, evaluar riesgos, identificar posibles activos y obtener información estratégica para respaldar decisiones empresariales y fortalecer las estrategias de recuperación de cartera.',
  },
  {
    icon: Gavel,
    eyebrow: 'Cobranza jurídica y medidas cautelares',
    title: 'Investigue antes de cobrar',
    description:
      'Este servicio es fundamental para la cobranza por la vía jurídica, ya que permite identificar posibles bienes y activos del deudor que pueden orientar la estrategia procesal y facilitar la solicitud de medidas cautelares, conforme a los requisitos legales.',
  },
];

const benefits = [
  'Personas naturales y personas jurídicas en toda Colombia',
  'Evaluación de riesgos antes de otorgar crédito o firmar contratos',
  'Identificación de posibles bienes y activos del deudor',
  'Base estratégica para orientar la vía jurídica y medidas cautelares',
  'Información obtenida exclusivamente de fuentes legalmente accesibles',
  'Integración directa con nuestra gestión de cobro de cartera',
];

export default function InvestigacionDeudoresPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero compacto en 2 columnas */}
      <section className="bg-linear-to-br from-cyan-900 via-cyan-800 to-cyan-900 text-white py-8 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Ruta de navegación" className="mb-4">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-cyan-200">
                <li>
                  <Link href="/" className="hover:text-white hover:underline">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white font-medium">
                  Investigación de Deudores y Clientes
                </li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Columna izquierda: título, propuesta y CTAs */}
              <div className="lg:col-span-7">
                <p className="inline-block bg-white/10 border border-white/20 text-cyan-100 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  Investigación Deudores y Clientes
                </p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-3">
                  Investigaciones Patrimoniales, Financieras y Comerciales para Deudores y Clientes
                </h1>
                <p className="text-sm sm:text-base text-cyan-100 leading-relaxed mb-4">
                  En {SITE_NAME} realizamos investigaciones especializadas de personas naturales y jurídicas para identificar bienes inmuebles, vehículos, información empresarial, vinculaciones comerciales, garantías mobiliarias y demás información patrimonial legalmente accesible.
                </p>
                <p className="text-sm sm:text-base font-semibold text-white mb-5">
                  Investigue antes de otorgar crédito. Investigue antes de cobrar.
                </p>
                <div className="flex flex-wrap gap-3">
                  <CtaButton label="Solicitar Consulta Gratuita" />
                  <Link
                    href="/comunicate-con-grupo-coactiva"
                    className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all shadow-lg border border-cyan-500/40"
                  >
                    Formulario de Contacto
                  </Link>
                </div>
              </div>

              {/* Columna derecha: resumen visual de qué identificamos */}
              <div className="lg:col-span-5">
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-200 mb-3">
                    ¿Qué identificamos?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {scopeItems.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3 py-2.5"
                        >
                          <Icon className="w-4 h-4 text-cyan-200 shrink-0" />
                          <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                            {item.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-cyan-100">
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-cyan-200" />
                      Personas naturales y jurídicas
                    </span>
                    <span className="font-semibold text-white">Cobertura nacional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dos momentos clave + Valor estratégico */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {useCases.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 sm:p-7 border border-cyan-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 bg-cyan-800 rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                          {item.eyebrow}
                        </p>
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios + Integración con Cobro de Cartera en un solo bloque compacto */}
      <section className="py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-linear-to-br from-cyan-900 via-cyan-800 to-cyan-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
              <h2 className="text-xl sm:text-2xl font-bold mb-5">
                Ventajas de Investigar con Grupo Coactiva S.A.S.
              </h2>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-cyan-300 shrink-0 mt-1" />
                    <p className="text-cyan-50 text-sm leading-snug">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-cyan-50 border border-cyan-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 bg-cyan-800 rounded-xl flex items-center justify-center mb-4">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  ¿Además necesita recuperar cartera vencida?
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Integramos la investigación patrimonial directamente con nuestra estrategia de cobro prejurídico y jurídico a nivel nacional para maximizar la recuperación y respaldar medidas cautelares.
                </p>
              </div>
              <Link
                href="/nuestros-servicios/cobro-de-cartera"
                className="inline-flex items-center justify-center gap-2 bg-cyan-800 hover:bg-cyan-700 text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors w-full sm:w-auto"
              >
                Ver Cobro de Cartera
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <div className="py-4">
        <CompaniesCarouselSection />
      </div>

      {/* FAQ */}
      <FAQSchema faqs={investigacionDeudoresFAQs} />
      <FAQSection
        title="Preguntas Frecuentes sobre Investigación de Deudores y Clientes"
        subtitle="Resolvemos las dudas más comunes sobre nuestras investigaciones patrimoniales, financieras y comerciales"
        faqs={investigacionDeudoresFAQs}
      />

      {/* CTA Final compacto */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Investigue antes de otorgar crédito. Investigue antes de cobrar.
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Hable con nuestro equipo y conozca cómo una investigación patrimonial, financiera y comercial puede respaldar sus decisiones empresariales.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <CtaButton label="Hablar por WhatsApp" />
              <Link
                href="/comunicate-con-grupo-coactiva"
                className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all shadow-lg"
              >
                Formulario de Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
