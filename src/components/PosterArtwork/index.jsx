import React from 'react';

function hashIndex(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getMonogram(title) {
  const words = (title || '')
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return (words[0] || 'UX').slice(0, 2).toUpperCase();
}

// Bespoke geometric poster artwork for key UX concepts, and typographic Swiss plate
// compositions (never repeated generic icons) for every remaining concept.
export default function PosterArtwork({
  id,
  title,
  plateNumber = '01',
  accent = '#FF7D45',
  ink = '#FAF6EE',
  muted = '#B8D0CE',
  className = '',
}) {
  const renderArt = () => {
    switch (id) {
      case 'fitts-law':
        return (
          <>
            <line x1="26" y1="60" x2="178" y2="60" stroke={muted} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
            <circle cx="26" cy="60" r="4" fill={ink} />
            <circle cx="196" cy="60" r="36" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="196" cy="60" r="22" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.45" />
            <circle cx="196" cy="60" r="10" fill={accent} />
            <text x="24" y="26" fill={muted} fontSize="10" fontFamily="var(--font-mono)">D / W RATIO</text>
          </>
        );
      case 'hicks-law':
        return (
          <>
            <circle cx="34" cy="60" r="6" fill={ink} />
            <path d="M40 60 H100 M100 22 V98 M100 22 H214 M100 60 H214 M100 98 H214" stroke={ink} strokeWidth="1.75" fill="none" opacity="0.75" />
            <circle cx="222" cy="22" r="5" fill={muted} opacity="0.55" />
            <circle cx="222" cy="60" r="8" fill={accent} />
            <circle cx="222" cy="98" r="5" fill={muted} opacity="0.55" />
            <text x="24" y="24" fill={muted} fontSize="10" fontFamily="var(--font-mono)">log2(n + 1)</text>
          </>
        );
      case 'millers-law':
      case 'chunking':
        return (
          <>
            <rect x="24" y="34" width="46" height="52" rx="3" fill="none" stroke={ink} strokeWidth="1.75" />
            <rect x="78" y="34" width="46" height="52" rx="3" fill="none" stroke={accent} strokeWidth="2" />
            <rect x="132" y="34" width="46" height="52" rx="3" fill="none" stroke={ink} strokeWidth="1.75" />
            <line x1="198" y1="40" x2="234" y2="40" stroke={muted} strokeWidth="2" />
            <line x1="198" y1="60" x2="234" y2="60" stroke={accent} strokeWidth="2" />
            <line x1="198" y1="80" x2="220" y2="80" stroke={muted} strokeWidth="2" />
            <text x="90" y="65" fill={accent} fontSize="14" fontWeight="700" fontFamily="var(--font-mono)">7±2</text>
          </>
        );
      case 'gestalt-laws-of-grouping':
        return (
          <>
            <circle cx="46" cy="40" r="10" fill={ink} />
            <circle cx="76" cy="40" r="10" fill={ink} />
            <circle cx="46" cy="70" r="10" fill={ink} />
            <circle cx="76" cy="70" r="10" fill={ink} />
            <rect x="150" y="30" width="20" height="20" rx="3" fill={accent} />
            <rect x="180" y="30" width="20" height="20" rx="3" fill={accent} />
            <rect x="150" y="60" width="20" height="20" rx="3" fill={accent} />
            <rect x="180" y="60" width="20" height="20" rx="3" fill={accent} />
          </>
        );
      case '8020-rule':
        return (
          <>
            <rect x="24" y="42" width="168" height="36" rx="3" fill={ink} opacity="0.22" />
            <rect x="196" y="42" width="42" height="36" rx="3" fill={accent} />
            <text x="28" y="32" fill={muted} fontSize="11" fontFamily="var(--font-mono)">80%</text>
            <text x="196" y="32" fill={accent} fontSize="11" fontFamily="var(--font-mono)">20%</text>
          </>
        );
      case 'ab-testing':
        return (
          <>
            <rect x="28" y="24" width="90" height="72" rx="4" fill="none" stroke={ink} strokeWidth="1.75" opacity="0.7" />
            <rect x="142" y="24" width="90" height="72" rx="4" fill="none" stroke={accent} strokeWidth="2.2" />
            <text x="64" y="67" fill={ink} fontSize="22" fontWeight="700" fontFamily="var(--font-display)">A</text>
            <text x="178" y="67" fill={accent} fontSize="22" fontWeight="700" fontFamily="var(--font-display)">B</text>
          </>
        );
      case 'peak-end-rule':
        return (
          <>
            <line x1="24" y1="88" x2="236" y2="88" stroke={muted} strokeWidth="1" opacity="0.4" />
            <path d="M26 84 C68 84, 96 24, 130 24 C166 24, 184 74, 232 34" fill="none" stroke={ink} strokeWidth="2.2" />
            <circle cx="130" cy="24" r="6" fill={accent} />
            <circle cx="232" cy="34" r="6" fill={accent} />
            <text x="114" y="106" fill={muted} fontSize="9.5" fontFamily="var(--font-mono)">PEAK</text>
            <text x="214" y="106" fill={accent} fontSize="9.5" fontFamily="var(--font-mono)">END</text>
          </>
        );
      case 'cognitive-load':
        return (
          <>
            <rect x="26" y="28" width="208" height="10" rx="2" fill={ink} opacity="0.9" />
            <rect x="26" y="48" width="164" height="10" rx="2" fill={ink} opacity="0.65" />
            <rect x="26" y="68" width="112" height="10" rx="2" fill={accent} />
            <rect x="26" y="88" width="60" height="10" rx="2" fill={muted} opacity="0.45" />
          </>
        );
      case 'progressive-disclosure':
        return (
          <>
            <rect x="26" y="24" width="208" height="22" rx="3" fill="none" stroke={ink} strokeWidth="1.75" />
            <circle cx="218" cy="35" r="4" fill={accent} />
            <rect x="40" y="54" width="180" height="18" rx="3" fill={ink} opacity="0.18" />
            <rect x="54" y="80" width="152" height="16" rx="3" fill={ink} opacity="0.1" />
          </>
        );
      case 'ockhams-razor':
        return (
          <>
            <path d="M28 92 C70 24, 190 24, 232 92" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.55" />
            <line x1="28" y1="64" x2="232" y2="64" stroke={accent} strokeWidth="2.75" />
            <circle cx="28" cy="64" r="4.5" fill={ink} />
            <circle cx="232" cy="64" r="4.5" fill={ink} />
          </>
        );
      case 'modular-scale':
        return (
          <>
            <rect x="44" y="20" width="172" height="80" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.7" />
            <line x1="150" y1="20" x2="150" y2="100" stroke={ink} strokeWidth="1.5" opacity="0.7" />
            <line x1="150" y1="64" x2="216" y2="64" stroke={accent} strokeWidth="1.75" />
            <text x="58" y="66" fill={accent} fontSize="18" fontWeight="700" fontFamily="var(--font-mono)">1 : 1.618</text>
          </>
        );
      case 'atomic-design':
        return (
          <>
            <circle cx="42" cy="60" r="10" fill={accent} />
            <circle cx="96" cy="60" r="16" fill="none" stroke={ink} strokeWidth="1.75" />
            <circle cx="96" cy="60" r="5" fill={ink} />
            <rect x="136" y="36" width="44" height="48" rx="3" fill="none" stroke={ink} strokeWidth="1.75" />
            <rect x="196" y="24" width="42" height="72" rx="3" fill="none" stroke={accent} strokeWidth="1.75" />
          </>
        );
      case 'design-systems':
        return (
          <>
            <rect x="26" y="26" width="48" height="48" rx="4" fill={accent} />
            <rect x="86" y="26" width="48" height="48" rx="4" fill={ink} opacity="0.85" />
            <rect x="146" y="26" width="88" height="20" rx="3" fill="none" stroke={ink} strokeWidth="1.5" />
            <rect x="146" y="54" width="88" height="20" rx="3" fill="none" stroke={muted} strokeWidth="1.5" />
            <text x="26" y="96" fill={muted} fontSize="10" fontFamily="var(--font-mono)">--token-surface</text>
          </>
        );
      case 'web-accessibility':
      case 'inclusive-design':
        return (
          <>
            <rect x="28" y="26" width="128" height="68" rx="4" fill="none" stroke={ink} strokeWidth="1.75" />
            <text x="48" y="69" fill={ink} fontSize="28" fontWeight="700" fontFamily="var(--font-display)">Aa</text>
            <rect x="170" y="26" width="64" height="30" rx="3" fill={accent} />
            <text x="180" y="45" fill="#0B1113" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">4.5:1</text>
            <rect x="170" y="64" width="64" height="30" rx="3" fill="none" stroke={muted} strokeWidth="1.5" />
            <text x="180" y="83" fill={ink} fontSize="12" fontFamily="var(--font-mono)">AA+</text>
          </>
        );
      case 'ai-ux-patterns':
        return (
          <>
            <path d="M54 32 L61 52 L82 60 L61 68 L54 88 L47 68 L26 60 L47 52 Z" fill={accent} />
            <line x1="104" y1="40" x2="228" y2="40" stroke={ink} strokeWidth="2.5" />
            <line x1="104" y1="60" x2="206" y2="60" stroke={ink} strokeWidth="2.5" opacity="0.65" />
            <line x1="104" y1="80" x2="172" y2="80" stroke={accent} strokeWidth="2.5" />
          </>
        );
      case 'card-sorting':
        return (
          <>
            <rect x="26" y="24" width="62" height="28" rx="3" fill="none" stroke={ink} strokeWidth="1.6" />
            <rect x="100" y="24" width="62" height="28" rx="3" fill={accent} />
            <rect x="174" y="24" width="62" height="28" rx="3" fill="none" stroke={ink} strokeWidth="1.6" />
            <rect x="26" y="66" width="96" height="30" rx="3" fill={ink} opacity="0.16" />
            <rect x="138" y="66" width="98" height="30" rx="3" fill={ink} opacity="0.16" />
          </>
        );
      case 'wireframe':
        return (
          <>
            <rect x="26" y="22" width="208" height="76" rx="3" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.85" />
            <line x1="26" y1="40" x2="234" y2="40" stroke={ink} strokeWidth="1.2" opacity="0.5" />
            <line x1="88" y1="40" x2="88" y2="98" stroke={ink} strokeWidth="1.2" opacity="0.5" />
            <rect x="104" y="52" width="112" height="16" rx="2" fill={accent} opacity="0.9" />
            <line x1="104" y1="78" x2="188" y2="78" stroke={muted} strokeWidth="2" />
          </>
        );
      case 'user-journey':
      case 'user-flow':
        return (
          <>
            <path d="M32 76 Q82 28 130 62 T228 40" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="32" cy="76" r="5" fill={ink} />
            <circle cx="130" cy="62" r="6" fill={accent} />
            <circle cx="228" cy="40" r="5" fill={ink} />
          </>
        );
      case 'dark-patterns':
        return (
          <>
            <rect x="26" y="28" width="104" height="64" rx="3" fill={accent} />
            <rect x="148" y="28" width="86" height="64" rx="3" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.55" />
            <text x="48" y="65" fill="#0B1113" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">ACCEPT</text>
            <text x="168" y="64" fill={muted} fontSize="10" fontFamily="var(--font-mono)">skip</text>
          </>
        );
      case 'ui-states':
        return (
          <>
            <rect x="34" y="24" width="192" height="72" rx="4" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="6 5" opacity="0.65" />
            <circle cx="130" cy="60" r="14" fill="none" stroke={accent} strokeWidth="2" />
            <line x1="130" y1="53" x2="130" y2="67" stroke={accent} strokeWidth="2" />
            <line x1="123" y1="60" x2="137" y2="60" stroke={accent} strokeWidth="2" />
          </>
        );
      case 'hook-model':
        return (
          <>
            <circle cx="130" cy="60" r="34" fill="none" stroke={ink} strokeWidth="1.75" strokeDasharray="48 16" />
            <circle cx="130" cy="26" r="6" fill={accent} />
            <circle cx="164" cy="60" r="5" fill={ink} />
            <circle cx="130" cy="94" r="5" fill={ink} />
            <circle cx="96" cy="60" r="5" fill={ink} />
          </>
        );
      case 'responsive-web-design':
      case 'mobile-first-design':
        return (
          <>
            <rect x="28" y="26" width="136" height="68" rx="3" fill="none" stroke={ink} strokeWidth="1.6" opacity="0.65" />
            <rect x="182" y="22" width="46" height="76" rx="5" fill="none" stroke={accent} strokeWidth="2" />
            <line x1="196" y1="88" x2="214" y2="88" stroke={accent} strokeWidth="2" />
          </>
        );
      case 'affordance':
        return (
          <>
            <rect x="32" y="34" width="116" height="52" rx="6" fill={accent} />
            <circle cx="196" cy="60" r="22" fill="none" stroke={ink} strokeWidth="2" />
            <line x1="164" y1="60" x2="196" y2="60" stroke={ink} strokeWidth="2" />
          </>
        );
      case 'anchoring':
        return (
          <>
            <text x="28" y="68" fill={muted} fontSize="22" fontFamily="var(--font-mono)" opacity="0.55">$999</text>
            <line x1="24" y1="60" x2="96" y2="60" stroke={accent} strokeWidth="2.5" />
            <text x="122" y="72" fill={ink} fontSize="34" fontWeight="700" fontFamily="var(--font-display)">$499</text>
          </>
        );
      case 'leading':
        return (
          <>
            <text x="26" y="48" fill={ink} fontSize="28" fontWeight="700" fontFamily="var(--font-display)">Aa</text>
            <line x1="26" y1="56" x2="232" y2="56" stroke={accent} strokeWidth="1.5" />
            <line x1="26" y1="74" x2="232" y2="74" stroke={muted} strokeWidth="1.5" opacity="0.6" />
            <text x="172" y="46" fill={accent} fontSize="11" fontFamily="var(--font-mono)">1.62em</text>
          </>
        );
      case 'grid':
        return (
          <>
            <rect x="28" y="20" width="60" height="36" rx="2" fill={ink} opacity="0.2" />
            <rect x="100" y="20" width="60" height="36" rx="2" fill={accent} />
            <rect x="172" y="20" width="60" height="36" rx="2" fill={ink} opacity="0.2" />
            <rect x="28" y="64" width="132" height="36" rx="2" fill={ink} opacity="0.35" />
            <rect x="172" y="64" width="60" height="36" rx="2" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.6" />
          </>
        );
      default: {
        // Swiss typographic poster specimen composition rotating cleanly by plate number
        const plateIdx = parseInt(plateNumber, 10);
        const variant = (Number.isNaN(plateIdx) ? hashIndex(id || title) : plateIdx) % 5;
        const mono = getMonogram(title);
        return (
          <>
            {variant === 0 && (
              <>
                <line x1="24" y1="24" x2="236" y2="24" stroke={muted} strokeWidth="1" opacity="0.35" />
                <line x1="24" y1="96" x2="236" y2="96" stroke={muted} strokeWidth="1" opacity="0.35" />
                <line x1="156" y1="24" x2="156" y2="96" stroke={muted} strokeWidth="1" opacity="0.35" />
                <text x="26" y="84" fill={ink} fontSize="54" fontWeight="700" fontFamily="var(--font-display)" letterSpacing="-0.04em">
                  {mono}
                </text>
                <rect x="176" y="40" width="44" height="44" rx="22" fill={accent} />
                <text x="186" y="67" fill="#0B1113" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">
                  {plateNumber}
                </text>
              </>
            )}
            {variant === 1 && (
              <>
                <rect x="24" y="22" width="118" height="76" fill="none" stroke={muted} strokeWidth="1.2" opacity="0.45" />
                <line x1="24" y1="98" x2="142" y2="22" stroke={accent} strokeWidth="1.75" />
                <text x="158" y="84" fill={ink} fontSize="52" fontWeight="700" fontFamily="var(--font-display)" letterSpacing="-0.04em">
                  {mono}
                </text>
              </>
            )}
            {variant === 2 && (
              <>
                <circle cx="72" cy="60" r="36" fill="none" stroke={muted} strokeWidth="1.2" opacity="0.45" />
                <circle cx="72" cy="60" r="18" fill={accent} />
                <text x="132" y="82" fill={ink} fontSize="52" fontWeight="700" fontFamily="var(--font-display)" letterSpacing="-0.04em">
                  {mono}
                </text>
                <line x1="132" y1="94" x2="232" y2="94" stroke={accent} strokeWidth="2" />
              </>
            )}
            {variant === 3 && (
              <>
                <rect x="24" y="28" width="14" height="64" fill={accent} />
                <rect x="46" y="46" width="14" height="46" fill={ink} opacity="0.55" />
                <rect x="68" y="64" width="14" height="28" fill={ink} opacity="0.3" />
                <text x="116" y="82" fill={ink} fontSize="54" fontWeight="700" fontFamily="var(--font-display)" letterSpacing="-0.04em">
                  {mono}
                </text>
              </>
            )}
            {variant === 4 && (
              <>
                <line x1="24" y1="60" x2="236" y2="60" stroke={muted} strokeWidth="1" opacity="0.35" />
                <line x1="116" y1="18" x2="116" y2="102" stroke={muted} strokeWidth="1" opacity="0.35" />
                <circle cx="116" cy="60" r="6" fill={accent} />
                <text x="134" y="84" fill={ink} fontSize="54" fontWeight="700" fontFamily="var(--font-display)" letterSpacing="-0.04em">
                  {mono}
                </text>
              </>
            )}
          </>
        );
      }
    }
  };

  return (
    <svg
      viewBox="0 0 260 120"
      width="100%"
      height="100%"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {renderArt()}
    </svg>
  );
}
