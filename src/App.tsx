import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ElementData, ElementFamilyId } from './data/types';
import { ELEMENTS, findElement, matchesSearch } from './data/elements';
import {
  loadDiscovered,
  loadFavorites,
  loadSoundEnabled,
  saveDiscovered,
  saveFavorites,
  saveSoundEnabled,
} from './utils/storage';
import { playHeartPop, playPop, playStarChime } from './utils/sound';
import { FilterBar, type QuickLens } from './components/FilterBar';
import { PeriodicTable } from './components/PeriodicTable';
import { ElementModal } from './components/ElementModal';
import { QuizModal } from './components/QuizModal';

function readElementFromHash(): ElementData | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/element\/([^/?#]+)/i);
  if (!match) return null;
  return findElement(decodeURIComponent(match[1])) ?? null;
}

export function App() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(() =>
    readElementFromHash(),
  );
  const [justDiscoveredNumber, setJustDiscoveredNumber] = useState<number | null>(null);
  const [discovered, setDiscovered] = useState<Set<number>>(() => loadDiscovered());
  const [favorites, setFavorites] = useState<Set<number>>(() => loadFavorites());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());

  const [search, setSearch] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<ElementFamilyId | null>(null);
  const [lens, setLens] = useState<QuickLens>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 680 ? 'cards' : 'table',
  );
  const [quizOpen, setQuizOpen] = useState(false);

  const openElement = useCallback(
    (el: ElementData) => {
      setQuizOpen(false);
      setSelectedElement(el);

      const targetHash = `#/element/${el.symbol}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      setDiscovered((prev) => {
        if (prev.has(el.number)) {
          setJustDiscoveredNumber(null);
          playPop(soundEnabled);
          return prev;
        }
        const next = new Set(prev);
        next.add(el.number);
        saveDiscovered(next);
        setJustDiscoveredNumber(el.number);
        playStarChime(soundEnabled);
        return next;
      });
    },
    [soundEnabled],
  );

  const closeElement = useCallback(() => {
    setSelectedElement(null);
    setJustDiscoveredNumber(null);
    if (window.location.hash.startsWith('#/element/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Sync browser Back/Forward buttons with hash URL
  useEffect(() => {
    const onHashOrPop = () => {
      const fromUrl = readElementFromHash();
      setSelectedElement(fromUrl);
      if (fromUrl) {
        setDiscovered((prev) => {
          if (prev.has(fromUrl.number)) return prev;
          const next = new Set(prev);
          next.add(fromUrl.number);
          saveDiscovered(next);
          return next;
        });
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  // Mark initial hash element as discovered if loaded directly
  useEffect(() => {
    if (!selectedElement) return;
    setDiscovered((prev) => {
      if (prev.has(selectedElement.number)) return prev;
      const next = new Set(prev);
      next.add(selectedElement.number);
      saveDiscovered(next);
      return next;
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleToggleFavorite = useCallback(
    (atomicNumber: number) => {
      playHeartPop(soundEnabled);
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(atomicNumber)) next.delete(atomicNumber);
        else next.add(atomicNumber);
        saveFavorites(next);
        return next;
      });
    },
    [soundEnabled],
  );

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      if (next) playPop(true);
      return next;
    });
  };

  const handleSurpriseMe = () => {
    const undiscovered = ELEMENTS.filter((e) => !discovered.has(e.number));
    const pool = undiscovered.length > 0 ? undiscovered : ELEMENTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openElement(pick);
  };

  const hasActiveFilter = Boolean(search.trim() || selectedFamily || lens !== 'all');

  const matchedNumbers = useMemo(() => {
    const set = new Set<number>();
    for (const el of ELEMENTS) {
      if (selectedFamily && el.family !== selectedFamily) continue;
      if (lens === 'starters' && !el.kidFavorite) continue;
      if (lens === 'favorites' && !favorites.has(el.number)) continue;
      if (lens === 'solid' && el.state !== 'solid') continue;
      if (lens === 'liquid' && el.state !== 'liquid') continue;
      if (lens === 'gas' && el.state !== 'gas') continue;
      if (lens === 'synthetic' && !el.isSynthetic) continue;
      if (!matchesSearch(el, search)) continue;
      set.add(el.number);
    }
    return set;
  }, [search, selectedFamily, lens, favorites]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedFamily(null);
    setLens('all');
  };

  const showStateBadge = lens === 'solid' || lens === 'liquid' || lens === 'gas';
  const progressPct = Math.round((discovered.size / ELEMENTS.length) * 100);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-block">
          <div className="brand-logo" aria-hidden="true">⚛️</div>
          <div>
            <h1 className="brand-title">Intro2Elements</h1>
            <p className="brand-tagline">
              Tap any square in the Periodic Table to meet the building blocks of our universe!
            </p>
          </div>
        </div>

        <div className="header-actions">
          <div className="progress-card" title="Open elements to collect golden stars!">
            <div className="progress-text">
              <span>⭐ {discovered.size} / {ELEMENTS.length} Discovered</span>
              <span className="progress-pct">{progressPct}%</span>
            </div>
            <div className="progress-track" role="progressbar" aria-valuenow={discovered.size} aria-valuemin={0} aria-valuemax={ELEMENTS.length}>
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button type="button" className="action-btn surprise" onClick={handleSurpriseMe}>
            🎲 Surprise Me!
          </button>

          <button
            type="button"
            className="action-btn quiz"
            onClick={() => {
              playPop(soundEnabled);
              setQuizOpen(true);
            }}
          >
            🕵️‍♀️ Quiz Game
          </button>

          <button
            type="button"
            className="icon-toggle-btn"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Turn on sound effects'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      <main className="main-content">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          selectedFamily={selectedFamily}
          onSelectFamily={(fam) => {
            playPop(soundEnabled);
            setSelectedFamily(fam);
          }}
          lens={lens}
          onSelectLens={(nextLens) => {
            playPop(soundEnabled);
            setLens(nextLens);
          }}
          viewMode={viewMode}
          onToggleViewMode={(mode) => {
            playPop(soundEnabled);
            setViewMode(mode);
          }}
          matchCount={matchedNumbers.size}
          favoritesCount={favorites.size}
          hasActiveFilter={hasActiveFilter}
          onResetFilters={handleResetFilters}
        />

        <PeriodicTable
          elements={ELEMENTS}
          matchedNumbers={matchedNumbers}
          hasActiveFilter={hasActiveFilter}
          discovered={discovered}
          favorites={favorites}
          showStateBadge={showStateBadge}
          viewMode={viewMode}
          onSelect={openElement}
          onFilterFamily={(fam) => {
            playPop(soundEnabled);
            setSelectedFamily((cur) => (cur === fam ? null : fam));
          }}
        />
      </main>

      <footer className="site-footer">
        <p>
          ✨ Made for curious young scientists — all <strong>118 elements</strong> of the Periodic Table!
          Tap <strong>🌟 Kid Favorites</strong> for a fun starter tour or <strong>🎲 Surprise Me!</strong> for a random adventure.
        </p>
      </footer>

      {selectedElement && (
        <ElementModal
          element={selectedElement}
          isFavorite={favorites.has(selectedElement.number)}
          isNewDiscovery={justDiscoveredNumber === selectedElement.number}
          onClose={closeElement}
          onSelectElement={openElement}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {quizOpen && (
        <QuizModal
          soundEnabled={soundEnabled}
          onClose={() => setQuizOpen(false)}
          onExploreElement={openElement}
        />
      )}
    </div>
  );
}
