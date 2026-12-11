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
  {
    icon: Building2,
    title: 'Bienes Inmuebles',
    description:
      'Identificación de propiedades registradas y titularidad inmobiliaria legalmente consultable.',
  },
  {
    icon: Car,
    title: 'Vehículos',
    description:
      'Verificación de activos automotores asociados a personas naturales o jurídicas.',
  },
  {
    icon: Briefcase,
    title: 'Información Empresarial',
    description:
      'Datos societarios, representación legal, estado comercial y estructura de empresas.',
  },
  {
    icon: Network,
    title: 'Vinculaciones Comerciales',
    description:
      'Participaciones, relaciones mercantiles y vínculos relevantes para evaluar el riesgo.',
  },
  {
    icon: FileCheck2,
    title: 'Garantías Mobiliarias',
    description:
      'Consulta de garantías registradas y gravámenes sobre bienes muebles que inciden en la solvencia.',
  },
  {
    icon: ShieldCheck,
    title: 'Información Patrimonial Legal',
    description:
      'Demás información patrimonial legalmente accesible para respaldar decisiones y estrategias.',
  },
];

const useCases = [
  {
    icon: SearchCheck,
    eyebrow: 'Prevención comercial',
    title: 'Investigue antes de otorgar crédito',
    description:
      'Conozca la realidad patrimonial y comercial de sus clientes antes de aprobar cupos, plazos o contratos. Evalúe riesgos con información objetiva para respaldar sus decisiones empresariales.',
  },
  {
    icon: Gavel,
    eyebrow: 'Recuperación y vía jurídica',
    title: 'Investigue antes de cobrar',
    description:
      'Este servicio es fundamental para la cobranza por la vía jurídica, ya que permite identificar posibles bienes y activos del deudor que orientan la estrategia procesal y facilitan la solicitud de medidas cautelares, conforme a los requisitos legales.',
  },
];

const profiles = [
  {
    icon: UserCheck,
    title: 'Personas Naturales',
    description:
      'Análisis patrimonial y comercial de clientes, codeudores o deudores individuales para evaluar capacidad real de respaldo o viabilidad de recuperación.',
  },
  {
    icon: Building2,
    title: 'Personas Jurídicas',
    description:
      'Investigación especializada de sociedades y empresas para conocer su situación empresarial, vinculaciones comerciales, garantías mobiliarias y posibles activos.',
  },
];

const benefits = [
  'Conozca la realidad patrimonial y comercial de clientes y deudores',
  'Evalúe riesgos antes de otorgar crédito o cerrar negocios',
  'Identifique posibles bienes y activos para respaldar la recuperación',
  'Oriente la estrategia procesal en procesos de cobranza jurídica',
  'Facilite la solicitud de medidas cautelares conforme a los requisitos legales',
  'Información obtenida exclusivamente de fuentes legalmente accesibles',
];

export default function InvestigacionDeudoresPage() {
  return (
    <div className="min-h-screen bg-white pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-linear-to-br from-cyan-900 via-cyan-800 to-cyan-900 text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ruta de navegación" className="max-w-4xl mx-auto mb-6">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-sm text-cyan-200">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-cyan-100">Servicios</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white font-medium">
                Investigación de Deudores y Clientes
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl mx-auto text-center">
            <p className="inline-block bg-white/10 border border-white/20 text-cyan-100 text-xs sm:text-sm font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Investigación Deudores y Clientes
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
              Investigaciones Patrimoniales, Financieras y Comerciales para Deudores y Clientes
            </h1>
            <p className="text-lg sm:text-xl text-cyan-100 leading-relaxed max-w-3xl mx-auto mb-6">
              En {SITE_NAME} realizamos investigaciones especializadas de personas naturales y jurídicas para identificar bienes inmuebles, vehículos, información empresarial, vinculaciones comerciales, garantías mobiliarias y demás información patrimonial legalmente accesible.
            </p>
            <p className="text-base sm:text-lg font-semibold text-white tracking-wide mb-8">
              Investigue antes de otorgar crédito. Investigue antes de cobrar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CtaButton label="Solicitar Consulta Gratuita" />
              <Link
                href="/comunicate-con-grupo-coactiva"
                className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg border border-cyan-500/40"
              >
                Formulario de Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Propuesta de valor / Resumen */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-2xl border-l-4 border-cyan-700 bg-cyan-50/70 p-8 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Información estratégica para decidir y recuperar
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Nuestro servicio permite conocer la realidad patrimonial y comercial de clientes y deudores, evaluar riesgos, identificar posibles activos y obtener información estratégica para respaldar decisiones empresariales y fortalecer las estrategias de recuperación de cartera.
            </p>
          </div>
        </div>
      </section>

      {/* Dos momentos clave */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                ¿Cuándo conviene solicitar una investigación?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Acompañamos tanto la prevención del riesgo crediticio como la preparación estratégica de procesos de cobranza jurídica.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {useCases.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-linear-to-br from-cyan-50 to-white rounded-2xl p-8 border border-cyan-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-16 h-16 bg-cyan-700 rounded-full flex items-center justify-center mb-5">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-700 mb-2">
                      {item.eyebrow}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Qué identificamos */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                ¿Qué identificamos en nuestra investigación?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Recopilamos y analizamos información patrimonial, financiera y comercial legalmente accesible para ofrecerle un panorama claro y accionable.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {scopeItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all"
                  >
                    <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-cyan-700" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Enfoque en Cobranza Jurídica y Alcance */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-cyan-800 rounded-xl flex items-center justify-center shrink-0">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Clave para la cobranza por la vía jurídica
                  </h2>
                  <p className="text-sm text-cyan-700 font-semibold mt-1">
                    Estrategia procesal y solicitud de medidas cautelares
                  </p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Este servicio es fundamental para la cobranza por la vía jurídica, ya que permite identificar posibles bienes y activos del deudor que pueden orientar la estrategia procesal y facilitar la solicitud de medidas cautelares, conforme a los requisitos legales.
              </p>

              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                {profiles.map((profile, index) => {
                  const Icon = profile.icon;
                  return (
                    <div key={index} className="border-l-4 border-cyan-700 pl-5">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-5 h-5 text-cyan-700" />
                        <h3 className="text-lg font-bold text-gray-900">
                          {profile.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {profile.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cross-link a Cobro de Cartera */}
            <div className="bg-cyan-50 border border-cyan-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  ¿Además necesita recuperar cartera vencida?
                </h3>
                <p className="text-gray-600 text-sm">
                  Integramos la investigación patrimonial con nuestra gestión prejurídica y jurídica a nivel nacional.
                </p>
              </div>
              <Link
                href="/nuestros-servicios/cobro-de-cartera"
                className="inline-flex items-center gap-2 bg-cyan-800 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors shrink-0"
              >
                Ver Cobro de Cartera
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-12 sm:py-16 bg-linear-to-br from-cyan-900 via-cyan-800 to-cyan-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
              Ventajas de Investigar con Grupo Coactiva S.A.S.
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-cyan-300 shrink-0 mt-1" />
                  <p className="text-cyan-50">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <div className="py-5">
        <CompaniesCarouselSection />
      </div>

      {/* FAQ */}
      <FAQSchema faqs={investigacionDeudoresFAQs} />
      <FAQSection
        title="Preguntas Frecuentes sobre Investigación de Deudores y Clientes"
        subtitle="Resolvemos las dudas más comunes sobre nuestras investigaciones patrimoniales, financieras y comerciales"
        faqs={investigacionDeudoresFAQs}
      />

      {/* CTA Final */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-cyan-700 font-bold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Investigación Deudores y Clientes
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Investigue antes de otorgar crédito. Investigue antes de cobrar.
            </h2>
            <p className="text-gray-600 mb-8">
              Hable con nuestro equipo y conozca cómo una investigación patrimonial, financiera y comercial puede respaldar sus decisiones y fortalecer su recuperación de cartera.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CtaButton label="Hablar por WhatsApp" />
              <Link
                href="/comunicate-con-grupo-coactiva"
                className="inline-flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg"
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
