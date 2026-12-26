import type { ElementData, ElementFamilyId } from '../data/types';
import { FAMILY_MAP } from '../data/families';
import { ElementTile } from './ElementTile';

interface Props {
  elements: readonly ElementData[];
  matchedNumbers: ReadonlySet<number>;
  hasActiveFilter: boolean;
  discovered: ReadonlySet<number>;
  favorites: ReadonlySet<number>;
  showStateBadge: boolean;
  viewMode: 'table' | 'cards';
  onSelect: (element: ElementData) => void;
  onFilterFamily: (family: ElementFamilyId) => void;
}

export function PeriodicTable({
  elements,
  matchedNumbers,
  hasActiveFilter,
  discovered,
  favorites,
  showStateBadge,
  viewMode,
  onSelect,
  onFilterFamily,
}: Props) {
  const matchedElements = elements.filter((el) => matchedNumbers.has(el.number));

  if (viewMode === 'cards') {
    return (
      <section className="cards-view" aria-label="Elements card list">
        {matchedElements.length === 0 ? (
          <div className="empty-state">
            <p className="empty-emoji">🔭</p>
            <p className="empty-title">No elements matched that search!</p>
            <p className="empty-hint">Try searching for "gold", "banana", "balloon", "dinosaur", or clear your filters.</p>
          </div>
        ) : (
          <div className="cards-grid">
            {matchedElements.map((el) => {
              const family = FAMILY_MAP[el.family];
              const isDisc = discovered.has(el.number);
              const isFav = favorites.has(el.number);
              return (
                <button
                  key={el.number}
                  type="button"
                  className="big-card"
                  style={{
                    ['--tile-bg' as string]: family.bg,
                    ['--tile-border' as string]: family.border,
                    ['--tile-accent' as string]: family.color,
                    ['--tile-ink' as string]: family.ink,
                  }}
                  onClick={() => onSelect(el)}
                >
                  <div className="big-card-head">
                    <span className="big-card-num">#{el.number}</span>
                    <span className="big-card-badges">
                      {isFav && <span aria-label="Favorite">❤️</span>}
                      {isDisc && <span aria-label="Discovered">⭐</span>}
                    </span>
                  </div>
                  <div className="big-card-main">
                    <span className="big-card-symbol">{el.symbol}</span>
                    <span className="big-card-emoji" aria-hidden="true">{el.emoji}</span>
                  </div>
                  <div className="big-card-name">{el.name}</div>
                  <div className="big-card-nick">{el.nickname}</div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="table-scroll-shell" aria-label="Interactive Periodic Table of Elements">
      <div className="table-scroll-hint">
        <span>👆 Tap any element tile to explore it!</span>
        <span className="scroll-swipe-note">← Swipe sideways on small screens →</span>
      </div>

      <div className="ptable-scroll">
        <div className="ptable-grid">
          {/* Special connector tiles for Lanthanides (57-71) and Actinides (89-103) */}
          <button
            type="button"
            className="series-placeholder lanthanide-slot"
            style={{ gridRow: 6, gridColumn: 3 }}
            onClick={() => onFilterFamily('lanthanide')}
            title="Jump to Rare Shiny Metals (57–71) below!"
          >
            <span className="series-range">57–71</span>
            <span className="series-arrow">↓ Rare</span>
          </button>

          <button
            type="button"
            className="series-placeholder actinide-slot"
            style={{ gridRow: 7, gridColumn: 3 }}
            onClick={() => onFilterFamily('actinide')}
            title="Jump to Glowing Heavy Atoms (89–103) below!"
          >
            <span className="series-range">89–103</span>
            <span className="series-arrow">↓ Heavy</span>
          </button>

          {/* Row labels for the two bottom bonus rows */}
          <button
            type="button"
            className="series-row-label lanthanide-label"
            style={{ gridRow: 9, gridColumn: '1 / span 3' }}
            onClick={() => onFilterFamily('lanthanide')}
          >
            <span>🧲 Rare Shiny Metals</span>
            <small>57–71 · Lanthanides →</small>
          </button>

          <button
            type="button"
            className="series-row-label actinide-label"
            style={{ gridRow: 10, gridColumn: '1 / span 3' }}
            onClick={() => onFilterFamily('actinide')}
          >
            <span>☢️ Glowing Heavy Atoms</span>
            <small>89–103 · Actinides →</small>
          </button>

          {/* Subtle playful banner inside the open space of the periodic table (rows 1-3, cols 3-12) */}
          <div className="ptable-sky-callout" aria-hidden="true">
            <div className="sky-callout-inner">
              <span className="sky-callout-badge">✨ Tip for Explorers</span>
              <p>
                Every square is one ingredient of the universe! The big number at the top counts how many{' '}
                <strong>protons</strong> live inside each atom.
              </p>
            </div>
          </div>

          {elements.map((el) => (
            <ElementTile
              key={el.number}
              element={el}
              dimmed={hasActiveFilter && !matchedNumbers.has(el.number)}
              discovered={discovered.has(el.number)}
              favorite={favorites.has(el.number)}
              showStateBadge={showStateBadge}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>

      {hasActiveFilter && matchedNumbers.size === 0 && (
        <div className="empty-state compact">
          <p>
            🔭 Hmm, no element matched that! Try searching <strong>balloon</strong>, <strong>banana</strong>,{' '}
            <strong>dinosaur</strong>, or <strong>gold</strong>!
          </p>
        </div>
      )}
    </section>
  );
}
