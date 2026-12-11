import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  Scale,
  SearchCheck,
} from 'lucide-react';
import { CtaButton } from './CtaButton';

export const ServicesSection = () => {
  return (
    <section className="bg-gray-100">
      {/* ── Hero Banner ── */}
      <div className="py-12 text-center bg-gray-100">
        <h2 className="text-4xl md:text-5xl font-extrabold text-cyan-800 leading-tight">
          Recuperación
          <br />
          <span className="text-cyan-800">de cartera vencida</span>
        </h2>
        <p className="mt-3 text-xl sm:text-2xl font-semibold text-cyan-900/70 tracking-wide">
          Personalizada vía Pre-Jurídica, Jurídica e Investigación Patrimonial
        </p>
      </div>

      {/* ── Divider ── */}
      <div className="w-full h-px bg-gray-300" />

      {/* ── Nuestros Servicios Especializados ── */}
      <div className="py-14 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-700 mb-2">
              Portafolio Empresarial
            </p>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Nuestros Servicios Especializados
            </h3>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Soluciones jurídicas y estratégicas para proteger el crédito y recuperar la cartera de su empresa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Servicio 1: Cobro de Cartera */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col shadow-sm hover:shadow-lg hover:border-cyan-200 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-cyan-100 text-cyan-800 flex items-center justify-center mb-6">
                <Scale className="w-7 h-7" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-700 mb-2">
                Gestión Prejurídica y Jurídica
              </p>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">
                Cobro y Recuperación de Cartera
              </h4>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Recuperamos obligaciones vencidas de altas cuantías con un equipo propio de ejecutivos y abogados especializados, cobertura nacional y modelo de pago por resultados.
              </p>
              <Link
                href="/nuestros-servicios/cobro-de-cartera"
                className="mt-auto inline-flex items-center gap-2 text-cyan-800 hover:text-cyan-600 font-bold text-sm uppercase tracking-wider group"
              >
                Conocer servicio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Servicio 2: Investigación de Deudores y Clientes */}
            <div className="bg-linear-to-br from-cyan-50 via-white to-white border border-cyan-200 rounded-2xl p-8 flex flex-col shadow-sm hover:shadow-lg hover:border-cyan-300 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-cyan-800 text-white flex items-center justify-center mb-6">
                <SearchCheck className="w-7 h-7" strokeWidth={1.75} />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-700 mb-2">
                Investigación Patrimonial, Financiera y Comercial
              </p>
              <h4 className="text-2xl font-bold text-gray-900 mb-3">
                Investigación de Deudores y Clientes
              </h4>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                Identificamos bienes inmuebles, vehículos, información empresarial, vinculaciones comerciales y garantías mobiliarias de personas naturales y jurídicas para evaluar riesgos y orientar medidas cautelares.
              </p>
              <p className="text-sm font-semibold text-cyan-900 mb-6">
                Investigue antes de otorgar crédito. Investigue antes de cobrar.
              </p>
              <Link
                href="/nuestros-servicios/investigacion-deudores-y-clientes"
                className="mt-auto inline-flex items-center gap-2 text-cyan-800 hover:text-cyan-600 font-bold text-sm uppercase tracking-wider group"
              >
                Conocer servicio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content block ── */}
      <div className="py-15 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Sub-header */}
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              No pierda su dinero
            </h3>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Descubra cómo podemos ayudar a recuperar lo que le pertenece a su empresa
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card 1 — Hablar con un experto (PRIMARY) */}
            <div className="relative bg-cyan-800 rounded-2xl p-10 flex flex-col items-center text-center text-white shadow-xl shadow-cyan-900/30 overflow-hidden">
              {/* decorative circle */}
              <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />

              <div className="mb-6 p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
                <CalendarCheck className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl font-bold mb-3">Hablar con un experto</h3>
              <p className="text-white/80 text-base leading-relaxed mb-8">
                Hable con uno de nuestros asesores especializados en{' '}
                <strong className="text-white">cobro de cartera vencida de altas cuantías</strong>{' '}
                y obtenga un plan personalizado para su empresa.
              </p>

              <Link
                href="/comunicate-con-grupo-coactiva"
                className="mt-auto inline-flex items-center gap-2 bg-white text-cyan-800 font-bold px-8 py-3.5 rounded-full hover:bg-cyan-50 transition-colors text-sm uppercase tracking-widest shadow-md"
              >
                Agendar reunión
                <CalendarCheck className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 2 — WhatsApp (SECONDARY) */}
            <div className="bg-white border border-gray-200 rounded-2xl p-10 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="mb-6 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <MessageCircle className="w-10 h-10 text-cyan-800" strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">Consúltenos</h3>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                Si quiere conocer más sobre nuestros servicios de{' '}
                <strong className="text-gray-700">cobro de cartera e investigación patrimonial</strong>{' '}
                y cómo podemos ser un aliado para su empresa, estamos esperando su mensaje.
              </p>

              <CtaButton />
            </div>
          </div>

          {/* Bottom trust line */}
          <p className="text-center text-sm text-gray-400 mt-12 font-medium tracking-wide uppercase">
            15 años de experiencia · Cobro de cartera · Investigación patrimonial · Resultados comprobados
          </p>
        </div>
      </div>
    </section>
  );
};
