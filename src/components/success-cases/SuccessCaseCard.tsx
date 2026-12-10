'use client';

import Image from 'next/image';
import { Download, ExternalLink, Eye, FileText, ShieldCheck } from 'lucide-react';
import type { SuccessCase } from '@/interfaces/success-case.interfaces';

interface SuccessCaseCardProps {
  item: SuccessCase;
  onOpenModal: (item: SuccessCase) => void;
}

export const SuccessCaseCard = ({ item, onOpenModal }: SuccessCaseCardProps) => {
  const hasPreview = Boolean(item.previewImage);
  const hasPdf = Boolean(item.pdfUrl);

  return (
    <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col">
      <div className="relative aspect-[4/3] bg-gray-50 border-b border-gray-100 overflow-hidden">
        {item.previewImage ? (
          <button
            type="button"
            onClick={() => onOpenModal(item)}
            className="group relative block w-full h-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-inset"
            aria-label={`Ampliar soporte documental de ${item.clientName}`}
          >
            <Image
              src={item.previewImage}
              alt={`Soporte censurado caso de éxito ${item.clientName}`}
              fill
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/45 to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-cyan-800 shadow-xs border border-cyan-100">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
              Datos sensibles protegidos
            </span>
          </button>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-linear-to-br from-gray-50 to-cyan-50/50">
            <div className="flex items-center justify-center gap-2 rounded-2xl bg-white border border-cyan-100 p-3.5 shadow-xs mb-3">
              <FileText className="w-7 h-7 text-cyan-700" aria-hidden="true" />
              <ShieldCheck className="w-6 h-6 text-cyan-800" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-gray-800">Soporte documental censurado</p>
            <p className="text-xs text-gray-500 mt-1">Disponible próximamente</p>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        {(item.managementType || item.dateLabel) && (
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            {item.managementType && (
              <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                {item.managementType}
              </span>
            )}
            {item.dateLabel && (
              <span className="text-xs font-medium text-gray-500">{item.dateLabel}</span>
            )}
          </div>
        )}

        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Cliente acreedor
        </p>
        <h3 className="text-xl font-bold text-gray-900 mt-1 leading-snug">{item.clientName}</h3>

        <div className="bg-cyan-50 border border-cyan-100 rounded-xl px-4 py-3 mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
            Cuantía gestionada
          </p>
          <p className="text-2xl font-extrabold text-cyan-800 mt-0.5">{item.amountFormatted}</p>
        </div>

        {item.summary && (
          <p className="text-sm text-gray-600 leading-relaxed mt-4">{item.summary}</p>
        )}

        <div className="mt-auto pt-4 flex flex-wrap gap-2">
          {hasPreview && (
            <button
              type="button"
              onClick={() => onOpenModal(item)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-sm font-semibold px-4 py-2 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              Ver soporte
            </button>
          )}

          {item.pdfUrl && (
            <>
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-700 text-cyan-700 hover:bg-cyan-50 text-sm font-semibold px-3.5 py-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                Ver PDF
              </a>
              <a
                href={item.pdfUrl}
                download
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold px-3.5 py-2 transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                Descargar
              </a>
            </>
          )}

          {!hasPreview && !hasPdf && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium px-3 py-2">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
              Documento en proceso de censura
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
