'use client';

import { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import { Download, ExternalLink, FileText, ShieldCheck, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { SuccessCase } from '@/interfaces/success-case.interfaces';

interface SuccessCaseModalProps {
  item: SuccessCase | null;
  onClose: () => void;
}

interface SuccessCaseModalDialogProps {
  item: SuccessCase;
  onClose: () => void;
}

const SuccessCaseModalDialog = ({ item, onClose }: SuccessCaseModalDialogProps) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="border-b border-gray-200 px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 bg-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-100 px-2.5 py-0.5 text-xs font-medium text-cyan-800">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
                Datos sensibles protegidos
              </span>
              <span className="text-sm font-extrabold text-cyan-800">{item.amountFormatted}</span>
            </div>
            <h2 id={titleId} className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              {item.clientName}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {item.previewImage && (
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold px-3 py-2 transition-colors cursor-pointer"
                aria-pressed={isZoomed}
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">Ajustar</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">Ampliar 150%</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-gray-600 hover:text-gray-900 p-2 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-gray-100 p-4 sm:p-6">
          {item.previewImage ? (
            <div className={isZoomed ? 'w-[150%] max-w-none mx-auto' : 'w-full max-w-3xl mx-auto'}>
              <Image
                src={item.previewImage}
                alt={`Soporte censurado caso de éxito ${item.clientName}`}
                width={1200}
                height={1600}
                className="w-full h-auto rounded-xl shadow-md bg-white"
              />
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-500">
              <FileText className="w-10 h-10 text-cyan-700 mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-gray-700">
                Vista previa no disponible por el momento
              </p>
            </div>
          )}
        </div>

        {item.pdfUrl && (
          <div className="border-t border-gray-200 bg-white px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              Documento verificado por <span className="font-semibold text-gray-700">GRUPO COACTIVA S.A.S.</span> con datos personales protegidos.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-700 text-cyan-700 hover:bg-cyan-50 text-sm font-semibold px-4 py-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                Abrir PDF
              </a>
              <a
                href={item.pdfUrl}
                download
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-sm font-semibold px-4 py-2 transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                Descargar PDF
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const SuccessCaseModal = ({ item, onClose }: SuccessCaseModalProps) => {
  if (!item) return null;
  return <SuccessCaseModalDialog key={item.slug} item={item} onClose={onClose} />;
};
