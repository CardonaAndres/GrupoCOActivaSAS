'use client';

import { useCallback, useState } from 'react';
import type { SuccessCase } from '@/interfaces/success-case.interfaces';
import { SuccessCaseCard } from './SuccessCaseCard';
import { SuccessCaseModal } from './SuccessCaseModal';

interface SuccessCasesGridProps {
  cases: SuccessCase[];
}

export const SuccessCasesGrid = ({ cases }: SuccessCasesGridProps) => {
  const [selectedCase, setSelectedCase] = useState<SuccessCase | null>(null);

  const handleClose = useCallback(() => {
    setSelectedCase(null);
  }, []);

  if (cases.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-sm">
        <p className="text-gray-600 text-base">
          Próximamente publicaremos nuevos casos de éxito verificados.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((item) => (
          <SuccessCaseCard key={item.slug} item={item} onOpenModal={setSelectedCase} />
        ))}
      </div>

      <SuccessCaseModal item={selectedCase} onClose={handleClose} />
    </>
  );
};
