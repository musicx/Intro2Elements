import { useState } from 'react';
import type { ElementData } from '../data/types';
import { FAMILY_MAP } from '../data/families';
import { getElectronShells } from '../utils/shells';

interface Props {
  element: ElementData;
}

export function AtomVisualizer({ element }: Props) {
  const [spinning, setSpinning] = useState(true);
  const [showExplain, setShowExplain] = useState(false);

  const shells = getElectronShells(element.number);
  const family = FAMILY_MAP[element.family];
  const shellCount = shells.length;

  const size = 240;
  const center = size / 2;
  const minR = 32;
  const maxR = 104;

  const getRadius = (index: number) => {
    if (shellCount <= 1) return 68;
    return minR + ((maxR - minR) * index) / (shellCount - 1);
  };

  return (
    <div className="atom-card">
      <div className="atom-header">
        <div>
          <h3 className="section-title">⚛️ Peek Inside an Atom!</h3>
          <p className="atom-subtitle">
            <strong>{element.number}</strong> {element.number === 1 ? 'proton' : 'protons'} in the middle &amp;{' '}
            <strong>{element.number}</strong> {element.number === 1 ? 'electron' : 'electrons'} zooming in{' '}
            <strong>{shellCount}</strong> {shellCount === 1 ? 'ring' : 'rings'}!
          </p>
        </div>
        <button
          type="button"
          className="mini-btn"
          onClick={() => setSpinning((s) => !s)}
          aria-pressed={!spinning}
        >
          {spinning ? '⏸️ Pause' : '▶️ Spin'}
        </button>
      </div>

      <div className="atom-stage">
        <svg viewBox={`0 0 ${size} ${size}`} className="atom-svg" role="img" aria-label={`Bohr atom diagram of ${element.name}`}>
          {/* Soft radial glow */}
          <circle cx={center} cy={center} r={24} fill={family.color} opacity="0.2" />

          {/* Electron shells */}
          {shells.map((electronCount, shellIdx) => {
            const r = getRadius(shellIdx);
            const duration = 7 + shellIdx * 4.5;
            const reverse = shellIdx % 2 === 1;
            const dotRadius = electronCount > 24 ? 2.5 : electronCount > 12 ? 3.2 : 4.2;

            return (
              <g key={shellIdx}>
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  stroke={family.color}
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                  strokeDasharray={shellIdx % 2 === 1 ? '4 4' : undefined}
                />
                <g
                  className={spinning ? (reverse ? 'orbit-spin-rev' : 'orbit-spin') : ''}
                  style={{
                    transformOrigin: `${center}px ${center}px`,
                    animationDuration: `${duration}s`,
                  }}
                >
                  {Array.from({ length: electronCount }, (_, eIdx) => {
                    const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                    const x = center + r * Math.cos(angle);
                    const y = center + r * Math.sin(angle);
                    return (
                      <circle
                        key={eIdx}
                        cx={x}
                        cy={y}
                        r={dotRadius}
                        fill={family.color}
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                    );
                  })}
                </g>
              </g>
            );
          })}

          {/* Nucleus */}
          <circle cx={center} cy={center} r={19} fill={family.color} />
          <circle cx={center - 5} cy={center - 6} r={5} fill="#FFFFFF" opacity="0.3" />
          <text
            x={center}
            y={center + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FFFFFF"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="14"
          >
            {element.symbol}
          </text>
        </svg>

        <div className="shell-pills" aria-label="Electrons per ring">
          <span className="shell-pills-label">Electrons per ring:</span>
          {shells.map((count, i) => (
            <span
              key={i}
              className="shell-pill"
              style={{ background: family.bg, color: family.ink, borderColor: family.border }}
            >
              Ring {i + 1}: <strong>{count}</strong>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="text-link-btn"
        onClick={() => setShowExplain((v) => !v)}
        aria-expanded={showExplain}
      >
        {showExplain ? 'Hide' : '❓ Wait — what is an atom?'}
      </button>

      {showExplain && (
        <p className="atom-explain">
          Everything in the universe — water, rainbows, puppies, and YOU — is built from tiny invisible LEGO bricks
          called <strong>atoms</strong>! Every atom has a cozy middle (packed with <strong>protons</strong>) and
          speedy little <strong>electrons</strong> zooming around it like planets around the Sun. The element’s number
          tells you how many protons live inside!
        </p>
      )}
    </div>
  );
}
