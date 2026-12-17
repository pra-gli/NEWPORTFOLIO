export default function ProjectThumbnail({ visualType, title, image }) {
  if (image) {
    return (
      <img
        src={image}
        alt={`${title} preview`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative h-full w-full bg-[#0C0604] light:bg-[#F3E7DA] overflow-hidden flex items-center justify-center transition-colors duration-300">
      {/* Warm Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,107,26,0.16),transparent_60%)] light:bg-[radial-gradient(circle_at_70%_25%,rgba(234,88,12,0.12),transparent_60%)]"
      />

      {/* Background Subtle Grid */}
      <div
        className="absolute inset-0 opacity-45 light:opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(234,88,12,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,88,12,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {visualType === 'flood' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="34"
            y="22"
            width="252"
            height="116"
            rx="10"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          {/* Warning threshold dashed line */}
          <line
            x1="48"
            y1="56"
            x2="272"
            y2="56"
            stroke="#EA580C"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          {/* Hydrograph prediction curve */}
          <path
            d="M48 112 C82 110, 108 92, 136 78 C162 65, 186 44, 214 54 C236 62, 252 86, 272 94"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M48 112 C82 110, 108 92, 136 78 C162 65, 186 44, 214 54 C236 62, 252 86, 272 94 L272 122 L48 122 Z"
            fill="rgba(234,88,12,0.16)"
          />
          {/* Telemetry data nodes */}
          <circle cx="136" cy="78" r="3.5" fill="#FDBA74" />
          <circle cx="214" cy="54" r="4" fill="#EA580C" />
          <circle cx="214" cy="54" r="8" fill="none" stroke="#EA580C" strokeOpacity="0.4" />
        </svg>
      )}

      {visualType === 'ordering' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="40"
            y="22"
            width="240"
            height="116"
            rx="10"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          <line x1="40" y1="44" x2="280" y2="44" className="stroke-white/10 light:stroke-orange-950/10" />
          <rect x="56" y="30" width="64" height="6" rx="3" fill="rgba(234,88,12,0.6)" />
          {/* Order rows */}
          {[0, 1, 2].map((row) => {
            const y = 58 + row * 24;
            return (
              <g key={row}>
                <rect
                  x="56"
                  y={y}
                  width="132"
                  height="12"
                  rx="4"
                  className="fill-white/10 light:fill-stone-200"
                />
                <rect
                  x="202"
                  y={y}
                  width="62"
                  height="12"
                  rx="6"
                  fill={row === 0 ? 'rgba(234,88,12,0.28)' : 'rgba(245,158,11,0.22)'}
                  stroke={row === 0 ? 'rgba(234,88,12,0.6)' : 'rgba(245,158,11,0.45)'}
                />
              </g>
            );
          })}
        </svg>
      )}

      {visualType === 'systems' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="38"
            y="24"
            width="244"
            height="112"
            rx="10"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          <line x1="38" y1="46" x2="282" y2="46" className="stroke-white/10 light:stroke-orange-950/10" />
          <circle cx="54" cy="35" r="3" fill="#EA580C" />
          <circle cx="64" cy="35" r="3" fill="#F59E0B" />
          <circle cx="74" cy="35" r="3" fill="#78716C" />
          {/* Console & record rows */}
          <rect x="54" y="60" width="96" height="10" rx="3" fill="rgba(234,88,12,0.55)" />
          <rect x="54" y="78" width="168" height="8" rx="3" className="fill-white/12 light:fill-stone-200" />
          <rect x="54" y="94" width="134" height="8" rx="3" className="fill-white/10 light:fill-stone-200" />
          <rect x="54" y="110" width="84" height="10" rx="3" fill="rgba(245,158,11,0.45)" />
          <rect x="218" y="60" width="46" height="60" rx="6" fill="rgba(234,88,12,0.14)" stroke="rgba(234,88,12,0.45)" />
          <path d="M231 90 L238 97 L251 82" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {visualType === 'iot' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          {/* Sensor -> Controller -> Relay pipeline */}
          <rect x="30" y="54" width="64" height="52" rx="10" className="fill-[#160C08]/95 light:fill-white/90" stroke="rgba(234,88,12,0.45)" />
          <rect x="128" y="48" width="64" height="64" rx="10" className="fill-[#1A0D08]/95 light:fill-white/95" stroke="#EA580C" strokeWidth="1.4" />
          <rect x="226" y="54" width="64" height="52" rx="10" className="fill-[#160C08]/95 light:fill-white/90" stroke="rgba(245,158,11,0.45)" />
          <path d="M94 80 L128 80" stroke="#EA580C" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M192 80 L226 80" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="3 3" />
          {/* Moisture wave inside sensor */}
          <path d="M46 84 Q54 70 62 84 T78 84" fill="none" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
          {/* Microcontroller pins */}
          <circle cx="160" cy="80" r="10" fill="rgba(234,88,12,0.2)" stroke="#EA580C" strokeWidth="1.5" />
          <circle cx="160" cy="80" r="3.5" fill="#F97316" />
          {/* Pump status pulse */}
          <circle cx="258" cy="80" r="9" fill="rgba(245,158,11,0.2)" stroke="#F59E0B" strokeWidth="1.5" />
        </svg>
      )}

      {visualType === 'todo' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="44"
            y="24"
            width="232"
            height="112"
            rx="12"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          {[0, 1, 2].map((row) => {
            const y = 44 + row * 28;
            const checked = row < 2;
            return (
              <g key={row}>
                <rect
                  x="62"
                  y={y}
                  width="16"
                  height="16"
                  rx="4"
                  fill={checked ? 'rgba(234,88,12,0.22)' : 'transparent'}
                  className={checked ? 'stroke-[#EA580C]' : 'stroke-white/25 light:stroke-stone-300'}
                />
                {checked && (
                  <path
                    d={`M${66} ${y + 8} L${69} ${y + 11} L${74} ${y + 5}`}
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
                <rect
                  x="88"
                  y={y + 4}
                  width={row === 0 ? 150 : row === 1 ? 124 : 162}
                  height="8"
                  rx="4"
                  className={checked ? 'fill-white/18 light:fill-stone-300' : 'fill-white/10 light:fill-stone-200'}
                />
              </g>
            );
          })}
        </svg>
      )}

      {visualType === 'interactive' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="38"
            y="26"
            width="244"
            height="108"
            rx="12"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          <rect x="54" y="42" width="110" height="76" rx="8" fill="rgba(234,88,12,0.16)" stroke="rgba(234,88,12,0.38)" />
          <rect x="176" y="42" width="90" height="32" rx="8" fill="rgba(245,158,11,0.16)" stroke="rgba(245,158,11,0.38)" />
          <rect x="176" y="84" width="90" height="34" rx="8" className="fill-white/5 light:fill-stone-100 stroke-white/10 light:stroke-stone-300" />
          <circle cx="109" cy="80" r="14" fill="rgba(234,88,12,0.22)" stroke="#EA580C" strokeWidth="1.4" />
          <polygon points="105,74 117,80 105,86" fill="#EA580C" />
        </svg>
      )}

      {visualType === 'form' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="56"
            y="22"
            width="208"
            height="116"
            rx="12"
            className="fill-[#160C08]/95 light:fill-white/90 stroke-[#FF7A2F]/25 light:stroke-[#C2410C]/25"
          />
          <rect x="74" y="40" width="172" height="18" rx="5" className="fill-white/5 light:fill-stone-100 stroke-white/12 light:stroke-stone-300" />
          <rect x="74" y="68" width="172" height="18" rx="5" className="fill-white/5 light:fill-stone-100 stroke-white/12 light:stroke-stone-300" />
          <rect x="74" y="98" width="84" height="22" rx="6" fill="rgba(234,88,12,0.28)" stroke="rgba(234,88,12,0.55)" />
        </svg>
      )}
    </div>
  );
}
