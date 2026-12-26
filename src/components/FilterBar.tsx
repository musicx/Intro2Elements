import type { ElementFamilyId } from '../data/types';
import { FAMILIES, FAMILY_MAP } from '../data/families';

export type QuickLens =
  | 'all'
  | 'starters'
  | 'favorites'
  | 'solid'
  | 'liquid'
  | 'gas'
  | 'synthetic';

interface Props {
  search: string;
  onSearchChange: (val: string) => void;
  selectedFamily: ElementFamilyId | null;
  onSelectFamily: (family: ElementFamilyId | null) => void;
  lens: QuickLens;
  onSelectLens: (lens: QuickLens) => void;
  viewMode: 'table' | 'cards';
  onToggleViewMode: (mode: 'table' | 'cards') => void;
  matchCount: number;
  favoritesCount: number;
  hasActiveFilter: boolean;
  onResetFilters: () => void;
}

const LENSES: { id: QuickLens; label: string }[] = [
  { id: 'all', label: '🌍 All 118' },
  { id: 'starters', label: '🌟 Kid Favorites' },
  { id: 'favorites', label: '❤️ My Hearts' },
  { id: 'solid', label: '🧊 Solid' },
  { id: 'liquid', label: '💧 Liquid (only 2!)' },
  { id: 'gas', label: '💨 Gas' },
  { id: 'synthetic', label: '🧪 Lab-Made' },
];

export function FilterBar({
  search,
  onSearchChange,
  selectedFamily,
  onSelectFamily,
  lens,
  onSelectLens,
  viewMode,
  onToggleViewMode,
  matchCount,
  favoritesCount,
  hasActiveFilter,
  onResetFilters,
}: Props) {
  const activeFamily = selectedFamily ? FAMILY_MAP[selectedFamily] : null;

  return (
    <div className="controls-shell">
      <div className="search-row">
        <div className="search-box">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            className="search-input"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search elements or fun clues: gold, banana, balloon, dinosaur, Fe..."
            aria-label="Search elements by name, symbol, number, or clue"
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="view-toggle" role="group" aria-label="Display layout">
          <button
            type="button"
            className={`view-btn${viewMode === 'table' ? ' is-active' : ''}`}
            onClick={() => onToggleViewMode('table')}
          >
            🗺️ Table
          </button>
          <button
            type="button"
            className={`view-btn${viewMode === 'cards' ? ' is-active' : ''}`}
            onClick={() => onToggleViewMode('cards')}
          >
            🃏 Big Cards
          </button>
        </div>
      </div>

      <div className="lens-row" role="group" aria-label="Quick filters">
        {LENSES.map((item) => {
          const isActive = lens === item.id;
          const label =
            item.id === 'favorites' && favoritesCount > 0
              ? `${item.label} (${favoritesCount})`
              : item.label;
          return (
            <button
              key={item.id}
              type="button"
              className={`lens-pill${isActive ? ' is-active' : ''}`}
              onClick={() => onSelectLens(isActive && item.id !== 'all' ? 'all' : item.id)}
              aria-pressed={isActive}
            >
              {label}
            </button>
          );
        })}

        {hasActiveFilter && (
          <button type="button" className="reset-pill" onClick={onResetFilters}>
            ↺ Show All ({matchCount} shown)
          </button>
        )}
      </div>

      <div className="family-row" role="group" aria-label="Element families">
        {FAMILIES.map((fam) => {
          const active = selectedFamily === fam.id;
          return (
            <button
              key={fam.id}
              type="button"
              className={`family-pill${active ? ' is-active' : ''}`}
              style={{
                ['--fam-bg' as string]: fam.bg,
                ['--fam-border' as string]: fam.border,
                ['--fam-color' as string]: fam.color,
                ['--fam-ink' as string]: fam.ink,
              }}
              onClick={() => onSelectFamily(active ? null : fam.id)}
              aria-pressed={active}
            >
              <span className="family-dot" aria-hidden="true" />
              <span>{fam.kidName}</span>
            </button>
          );
        })}
      </div>

      {activeFamily && (
        <div
          className="family-banner"
          style={{
            background: activeFamily.bg,
            borderColor: activeFamily.border,
            color: activeFamily.ink,
          }}
        >
          <span className="family-banner-icon" aria-hidden="true">
            {activeFamily.icon}
          </span>
          <div className="family-banner-text">
            <strong>{activeFamily.kidName}</strong>{' '}
            <span className="family-science-tag">({activeFamily.scienceName})</span>
            <p>{activeFamily.description}</p>
          </div>
          <button
            type="button"
            className="family-banner-close"
            onClick={() => onSelectFamily(null)}
            aria-label="Clear family filter"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
