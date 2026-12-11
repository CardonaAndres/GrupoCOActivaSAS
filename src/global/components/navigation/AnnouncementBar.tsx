const ANNOUNCEMENTS = [
  'SOLO COBRANZA EMPRESARIAL.',
  'COBRANZA EXCLUSIVA B2B.',
  'COBRANZA EMPRESA A EMPRESA.',
  'COBRAMOS ENTRE EMPRESAS.',
  'COBRANZA CORPORATIVA.',
  'CARTERA EMPRESARIAL B2B.',
  'COBRO EMPRESARIAL EXCLUSIVO.',
  'ESPECIALISTAS EN COBRANZA B2B.',
  'SOLO CLIENTES CORPORATIVOS.',
  'COBRANZA B2B, NO PERSONAL.',
];

export const AnnouncementBar = () => {
  return (
    <div
      className="bg-[#0C3956] text-white h-8 overflow-hidden flex items-center select-none border-b border-white/10"
      role="region"
      aria-label="Aviso de servicio exclusivo empresarial B2B"
    >
      <div className="topbar-marquee">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center shrink-0"
          >
            {ANNOUNCEMENTS.map((phrase, index) => (
              <span
                key={`${copy}-${index}`}
                className="inline-flex items-center text-[11px] sm:text-xs font-semibold tracking-wider text-cyan-50 whitespace-nowrap"
              >
                {phrase}
                <span className="mx-5 text-cyan-400" aria-hidden="true">
                  •
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
