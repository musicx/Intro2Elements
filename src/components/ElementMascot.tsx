import type { ElementData } from '../data/types';

interface Props {
  element: ElementData;
}

/**
 * A friendly storybook SVG mascot representing the element's real-world state and look.
 */
export function ElementMascot({ element }: Props) {
  const { visual, colorHex, emoji, name } = element;

  const renderFace = (yOffset = 0, darkEyes = true) => {
    const eyeFill = darkEyes ? '#1E293B' : '#FFFFFF';
    const cheekFill = '#FF8FA3';
    return (
      <g transform={`translate(0, ${yOffset})`}>
        <ellipse cx="42" cy="64" rx="5.5" ry="3.2" fill={cheekFill} opacity="0.55" />
        <ellipse cx="78" cy="64" rx="5.5" ry="3.2" fill={cheekFill} opacity="0.55" />
        <circle cx="47" cy="56" r="4.3" fill={eyeFill} />
        <circle cx="73" cy="56" r="4.3" fill={eyeFill} />
        <circle cx="48.5" cy="54.4" r="1.5" fill="#FFFFFF" />
        <circle cx="74.5" cy="54.4" r="1.5" fill="#FFFFFF" />
        <path
          d="M 52 64 Q 60 72 68 64"
          fill="none"
          stroke={eyeFill}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    );
  };

  const renderBody = () => {
    switch (visual) {
      case 'gas-cloud':
        return (
          <g>
            <circle cx="40" cy="62" r="22" fill={colorHex} opacity="0.32" />
            <circle cx="60" cy="48" r="26" fill={colorHex} opacity="0.38" />
            <circle cx="80" cy="62" r="21" fill={colorHex} opacity="0.32" />
            <rect x="34" y="54" width="52" height="30" rx="15" fill={colorHex} opacity="0.38" />
            <circle cx="44" cy="62" r="18" fill="#FFFFFF" opacity="0.72" />
            <circle cx="60" cy="50" r="22" fill="#FFFFFF" opacity="0.78" />
            <circle cx="76" cy="62" r="17" fill="#FFFFFF" opacity="0.72" />
            <rect x="38" y="56" width="44" height="24" rx="12" fill="#FFFFFF" opacity="0.78" />
            <path d="M22 36 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z" fill={colorHex} opacity="0.85" />
            <circle cx="96" cy="36" r="4" fill={colorHex} opacity="0.7" />
            {renderFace(2)}
          </g>
        );
      case 'glow-orb':
        return (
          <g>
            <circle cx="60" cy="60" r="46" fill={colorHex} opacity="0.18" />
            <circle cx="60" cy="60" r="37" fill={colorHex} opacity="0.35" />
            <circle cx="60" cy="60" r="29" fill={colorHex} />
            <ellipse cx="48" cy="46" rx="10" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 48 46)" />
            <path d="M94 28 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z" fill="#FDE047" />
            <path d="M24 88 l2 -4 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 z" fill="#FDE047" />
            {renderFace(2)}
          </g>
        );
      case 'liquid-drop':
        return (
          <g>
            <path
              d="M60 16 C60 16 94 56 94 74 C94 93 79 104 60 104 C41 104 26 93 26 74 C26 56 60 16 60 16 Z"
              fill={colorHex}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeOpacity="0.16"
            />
            <ellipse cx="44" cy="60" rx="6" ry="12" fill="#FFFFFF" opacity="0.52" transform="rotate(18 44 60)" />
            <circle cx="38" cy="44" r="3" fill="#FFFFFF" opacity="0.75" />
            {renderFace(14)}
          </g>
        );
      case 'crystal':
        return (
          <g>
            <polygon
              points="60,14 94,42 84,96 36,96 26,42"
              fill={colorHex}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeOpacity="0.15"
            />
            <polygon points="60,14 94,42 60,52 26,42" fill="#FFFFFF" opacity="0.34" />
            <polygon points="60,14 60,52 26,42" fill="#FFFFFF" opacity="0.22" />
            <polygon points="60,52 94,42 84,96 60,96" fill="#0F172A" opacity="0.08" />
            <path d="M96 24 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" fill="#FDE047" />
            {renderFace(4)}
          </g>
        );
      case 'gold-ingot':
      case 'copper-ingot':
        return (
          <g>
            <path
              d="M28 40 L92 40 L102 88 Q103 94 96 94 L24 94 Q17 94 18 88 Z"
              fill={colorHex}
              stroke="#78350F"
              strokeWidth="2.5"
              strokeOpacity="0.25"
            />
            <path d="M32 34 L88 34 L94 44 L26 44 Z" fill="#FFFFFF" opacity="0.45" />
            <rect x="34" y="48" width="12" height="36" rx="6" fill="#FFFFFF" opacity="0.26" />
            <path d="M94 24 l2.5 -7 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5 z" fill="#FEF08A" />
            <path d="M22 30 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z" fill="#FEF08A" />
            {renderFace(10)}
          </g>
        );
      case 'radioactive-orb':
        return (
          <g>
            <circle cx="60" cy="60" r="45" fill={colorHex} opacity="0.16" />
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="18"
              fill="none"
              stroke={colorHex}
              strokeWidth="3"
              strokeDasharray="6 5"
              transform="rotate(-28 60 60)"
            />
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="18"
              fill="none"
              stroke={colorHex}
              strokeWidth="3"
              strokeDasharray="6 5"
              transform="rotate(28 60 60)"
            />
            <circle cx="60" cy="60" r="28" fill={colorHex} />
            <ellipse cx="49" cy="47" rx="9" ry="5" fill="#FFFFFF" opacity="0.42" transform="rotate(-25 49 47)" />
            <circle cx="100" cy="42" r="4.5" fill="#FDE047" />
            <circle cx="20" cy="78" r="4.5" fill="#FDE047" />
            {renderFace(2)}
          </g>
        );
      case 'shiny-metal':
      default:
        return (
          <g>
            <rect
              x="24"
              y="26"
              width="72"
              height="70"
              rx="20"
              fill={colorHex}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeOpacity="0.15"
            />
            <rect x="30" y="32" width="60" height="16" rx="8" fill="#FFFFFF" opacity="0.42" />
            <rect x="32" y="54" width="10" height="30" rx="5" fill="#FFFFFF" opacity="0.22" />
            <path d="M96 22 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" fill="#FDE047" />
            {renderFace(4)}
          </g>
        );
    }
  };

  return (
    <div className="mascot-wrap" aria-label={`${name} illustrated character`}>
      <svg viewBox="0 0 120 120" className="mascot-svg" role="img" aria-hidden="true">
        {renderBody()}
      </svg>
      <span className="mascot-badge" aria-hidden="true">
        {emoji}
      </span>
    </div>
  );
}
