import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { getFeaturedSuccessCases } from '@/data/success-cases/success-cases.data';
import { SuccessCasesGrid } from '@/components/success-cases';

export const SuccessCasesHomeSection = () => {
  const featuredCases = getFeaturedSuccessCases(3);

  return (
    <section className="bg-gray-100 py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-100 text-cyan-800 rounded-full text-sm font-semibold mb-4">
              <ShieldCheck className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
              Resultados verificables
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-cyan-800 mb-4">
              Casos de éxito
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Casos reales de recuperación de cartera empresarial respaldados con documentos
              censurados, donde únicamente se exhibe la empresa cliente, la cuantía gestionada y
              Grupo Coactiva S.A.S. para proteger la privacidad de terceros.
            </p>
          </div>

          <SuccessCasesGrid cases={featuredCases} />

          <div className="mt-12 text-center">
            <Link
              href="/casos-de-exito"
              className="inline-flex items-center gap-2 bg-cyan-700 hover:bg-cyan-600 text-white rounded-full px-8 py-3.5 font-bold shadow-md transition-colors group"
            >
              Ver todos los casos de éxito
              <ArrowRight
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
