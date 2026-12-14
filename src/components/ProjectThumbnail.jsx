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
    <div className="relative h-full w-full bg-[#0C0604] overflow-hidden flex items-center justify-center">
      {/* Warm Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,107,26,0.16),transparent_60%)]"
      />

      {/* Background Subtle Grid */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,138,71,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,138,71,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {visualType === 'systems' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          <rect
            x="38"
            y="24"
            width="244"
            height="112"
            rx="10"
            fill="rgba(22, 12, 8, 0.94)"
            stroke="rgba(255,122,47,0.24)"
          />
          <line x1="38" y1="46" x2="282" y2="46" stroke="rgba(255,255,255,0.08)" />
          <circle cx="54" cy="35" r="3" fill="#FF7A2F" />
          <circle cx="64" cy="35" r="3" fill="#FBBF24" />
          <circle cx="74" cy="35" r="3" fill="#78716C" />
          {/* Console & record rows */}
          <rect x="54" y="60" width="96" height="10" rx="3" fill="rgba(255,122,47,0.52)" />
          <rect x="54" y="78" width="168" height="8" rx="3" fill="rgba(255,255,255,0.12)" />
          <rect x="54" y="94" width="134" height="8" rx="3" fill="rgba(255,255,255,0.09)" />
          <rect x="54" y="110" width="84" height="10" rx="3" fill="rgba(251,191,36,0.42)" />
          <rect x="218" y="60" width="46" height="60" rx="6" fill="rgba(255,107,26,0.14)" stroke="rgba(255,122,47,0.4)" />
          <path d="M231 90 L238 97 L251 82" fill="none" stroke="#FF8A47" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {visualType === 'iot' && (
        <svg viewBox="0 0 320 160" className="relative w-full h-full p-5" aria-hidden="true">
          {/* Sensor -> Controller -> Relay pipeline */}
          <rect x="30" y="54" width="64" height="52" rx="10" fill="rgba(22, 12, 8, 0.95)" stroke="rgba(255,138,71,0.4)" />
          <rect x="128" y="48" width="64" height="64" rx="10" fill="rgba(26, 13, 8, 0.95)" stroke="#FF7A2F" strokeWidth="1.4" />
          <rect x="226" y="54" width="64" height="52" rx="10" fill="rgba(22, 12, 8, 0.95)" stroke="rgba(251,191,36,0.42)" />
          <path d="M94 80 L128 80" stroke="#FF7A2F" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M192 80 L226 80" stroke="#FBBF24" strokeWidth="1.6" strokeDasharray="3 3" />
          {/* Moisture wave inside sensor */}
          <path d="M46 84 Q54 70 62 84 T78 84" fill="none" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
          {/* Microcontroller pins */}
          <circle cx="160" cy="80" r="10" fill="rgba(255,107,26,0.22)" stroke="#FF7A2F" strokeWidth="1.5" />
          <circle cx="160" cy="80" r="3.5" fill="#FDBA74" />
          {/* Pump status pulse */}
          <circle cx="258" cy="80" r="9" fill="rgba(251,191,36,0.2)" stroke="#FBBF24" strokeWidth="1.5" />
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
            fill="rgba(22, 12, 8, 0.94)"
            stroke="rgba(255,122,47,0.22)"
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
                  fill={checked ? 'rgba(255,107,26,0.22)' : 'transparent'}
                  stroke={checked ? '#FF7A2F' : 'rgba(255,255,255,0.22)'}
                />
                {checked && (
                  <path
                    d={`M${66} ${y + 8} L${69} ${y + 11} L${74} ${y + 5}`}
                    fill="none"
                    stroke="#FDBA74"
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
                  fill={checked ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.1)'}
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
            fill="rgba(22, 12, 8, 0.92)"
            stroke="rgba(255,122,47,0.22)"
          />
          <rect x="54" y="42" width="110" height="76" rx="8" fill="rgba(255,107,26,0.16)" stroke="rgba(255,122,47,0.35)" />
          <rect x="176" y="42" width="90" height="32" rx="8" fill="rgba(251,191,36,0.14)" stroke="rgba(251,191,36,0.32)" />
          <rect x="176" y="84" width="90" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
          <circle cx="109" cy="80" r="14" fill="rgba(255,107,26,0.22)" stroke="#FF7A2F" strokeWidth="1.4" />
          <polygon points="105,74 117,80 105,86" fill="#FDBA74" />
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
            fill="rgba(22, 12, 8, 0.94)"
            stroke="rgba(255,122,47,0.22)"
          />
          <rect x="74" y="40" width="172" height="18" rx="5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <rect x="74" y="68" width="172" height="18" rx="5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <rect x="74" y="98" width="84" height="22" rx="6" fill="rgba(255,107,26,0.28)" stroke="rgba(255,122,47,0.5)" />
        </svg>
      )}
    </div>
  );
}
