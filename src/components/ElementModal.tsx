import { useEffect, useState } from 'react';
import type { ElementData } from '../data/types';
import { ELEMENT_BY_NUMBER } from '../data/elements';
import { FAMILY_MAP } from '../data/families';
import { isSpeechSupported, speakEnglish, stopSpeaking } from '../utils/speech';
import { ElementMascot } from './ElementMascot';
import { AtomVisualizer } from './AtomVisualizer';

interface Props {
  element: ElementData;
  isFavorite: boolean;
  isNewDiscovery: boolean;
  onClose: () => void;
  onSelectElement: (element: ElementData) => void;
  onToggleFavorite: (atomicNumber: number) => void;
}

const STATE_INFO: Record<ElementData['state'], { icon: string; label: string }> = {
  solid: { icon: '🧊', label: 'Solid' },
  liquid: { icon: '💧', label: 'Liquid' },
  gas: { icon: '💨', label: 'Gas' },
};

const SAFETY_INFO: Record<ElementData['safety'], { icon: string; label: string; cls: string }> = {
  friendly: { icon: '✅', label: 'Everyday Friendly', cls: 'safety-friendly' },
  careful: { icon: '🧤', label: 'Handle With Care', cls: 'safety-careful' },
  'scientist-only': { icon: '🔬', label: 'Scientists Only', cls: 'safety-scientist' },
};

export function ElementModal({
  element,
  isFavorite,
  isNewDiscovery,
  onClose,
  onSelectElement,
  onToggleFavorite,
}: Props) {
  const [speakingMode, setSpeakingMode] = useState<'none' | 'name' | 'story'>('none');
  const family = FAMILY_MAP[element.family];
  const stateInfo = STATE_INFO[element.state];
  const safetyInfo = SAFETY_INFO[element.safety];
  const speechOk = isSpeechSupported();

  const prevEl = ELEMENT_BY_NUMBER.get(element.number - 1);
  const nextEl = ELEMENT_BY_NUMBER.get(element.number + 1);
  const buddies = element.buddies
    .map((n) => ELEMENT_BY_NUMBER.get(n))
    .filter((b): b is ElementData => Boolean(b));

  // Stop speech when switching element or closing modal
  useEffect(() => {
    stopSpeaking();
    setSpeakingMode('none');
    return () => stopSpeaking();
  }, [element.number]);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevEl) {
        onSelectElement(prevEl);
      } else if (e.key === 'ArrowRight' && nextEl) {
        onSelectElement(nextEl);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onSelectElement, prevEl, nextEl]);

  const handleSayName = () => {
    if (speakingMode === 'name') {
      stopSpeaking();
      setSpeakingMode('none');
      return;
    }
    setSpeakingMode('name');
    speakEnglish(element.name, {
      rate: 0.85,
      onEnd: () => setSpeakingMode('none'),
    });
  };

  const handleReadStory = () => {
    if (speakingMode === 'story') {
      stopSpeaking();
      setSpeakingMode('none');
      return;
    }
    setSpeakingMode('story');
    const script = `${element.name}. ${element.nickname}. ${element.story} Fun fact: ${element.funFact}`;
    speakEnglish(script, {
      rate: 0.94,
      onEnd: () => setSpeakingMode('none'),
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="element-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article
        className="element-modal"
        style={{
          ['--el-bg' as string]: family.bg,
          ['--el-border' as string]: family.border,
          ['--el-accent' as string]: family.color,
          ['--el-ink' as string]: family.ink,
        }}
      >
        {/* Top bar */}
        <div className="modal-topbar">
          <span className="discovery-pill">
            {isNewDiscovery ? '🎉 New Element Discovered! ⭐' : '⭐ Discovered'}
          </span>
          <div className="modal-topbar-actions">
            <button
              type="button"
              className={`fav-btn${isFavorite ? ' is-fav' : ''}`}
              onClick={() => onToggleFavorite(element.number)}
              aria-pressed={isFavorite}
            >
              {isFavorite ? '❤️ Favorited!' : '🤍 Add Heart'}
            </button>
            <button
              type="button"
              className="close-btn"
              onClick={onClose}
              aria-label="Back to Periodic Table"
            >
              ✕ Back
            </button>
          </div>
        </div>

        {/* Hero banner */}
        <header className="modal-hero">
          <div className="hero-tile">
            <span className="hero-tile-num">#{element.number}</span>
            <span className="hero-tile-sym">{element.symbol}</span>
            <span className="hero-tile-emoji" aria-hidden="true">{element.emoji}</span>
          </div>

          <div className="hero-copy">
            <div className="hero-family-chip">
              {family.icon} {family.kidName} <span className="hero-science-sub">· {family.scienceName}</span>
            </div>
            <h2 id="element-modal-title" className="hero-title">
              {element.name}
            </h2>
            <p className="hero-nickname">“{element.nickname}”</p>

            <div className="pronounce-row">
              <span className="pronounce-pill">🗣️ Say it: <strong>{element.pronunciation}</strong></span>
              {speechOk && (
                <>
                  <button type="button" className="speak-btn" onClick={handleSayName}>
                    {speakingMode === 'name' ? '⏹️ Stop' : '🔊 Say Name'}
                  </button>
                  <button type="button" className="speak-btn primary" onClick={handleReadStory}>
                    {speakingMode === 'story' ? '⏹️ Stop Reading' : '📖 Read to Me'}
                  </button>
                </>
              )}
            </div>
          </div>

          <ElementMascot element={element} />
        </header>

        {/* Quick facts strip */}
        <div className="quick-facts">
          <div className="fact-chip">
            <span className="fact-chip-label">At Room Temp</span>
            <span className="fact-chip-val">
              {stateInfo.icon} {stateInfo.label}
              {element.isSynthetic ? ' · 🧪 Lab-Made' : ''}
            </span>
          </div>
          <div className="fact-chip">
            <span className="fact-chip-label">What It Looks Like</span>
            <span className="fact-chip-val">{element.appearance}</span>
          </div>
          <div className={`fact-chip ${safetyInfo.cls}`}>
            <span className="fact-chip-label">Safety Check</span>
            <span className="fact-chip-val">
              {safetyInfo.icon} {safetyInfo.label}
            </span>
            <span className="fact-chip-note">{element.safetyNote}</span>
          </div>
        </div>

        {/* Main story body */}
        <div className="modal-body">
          <section className="story-card">
            <h3 className="section-title">👋 Meet {element.name}!</h3>
            <p className="story-text">{element.story}</p>
          </section>

          <section className="uses-section">
            <h3 className="section-title">🔎 Where You Can Find It</h3>
            <div className="uses-grid">
              {element.uses.map((u, idx) => (
                <div key={idx} className="use-card">
                  <span className="use-icon" aria-hidden="true">{u.icon}</span>
                  <span className="use-label">{u.label}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="two-col-facts">
            <section className="funfact-card">
              <h3 className="section-title">🤯 Whoa! Fun Fact</h3>
              <p>{element.funFact}</p>
            </section>

            <section className="origin-card">
              <h3 className="section-title">🏷️ How It Got Its Name</h3>
              <p>{element.nameOrigin}</p>
            </section>
          </div>

          <AtomVisualizer element={element} />

          {buddies.length > 0 && (
            <section className="buddies-section">
              <h3 className="section-title">🤝 Element Buddies to Visit Next</h3>
              <div className="buddies-row">
                {buddies.map((b) => {
                  const bf = FAMILY_MAP[b.family];
                  return (
                    <button
                      key={b.number}
                      type="button"
                      className="buddy-chip"
                      style={{
                        background: bf.bg,
                        borderColor: bf.border,
                        color: bf.ink,
                      }}
                      onClick={() => onSelectElement(b)}
                    >
                      <span className="buddy-sym">{b.symbol}</span>
                      <span className="buddy-info">
                        <strong>
                          #{b.number} {b.name} {b.emoji}
                        </strong>
                        <small>{b.nickname}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Prev / Next footer */}
        <footer className="modal-footer">
          {prevEl ? (
            <button type="button" className="nav-step-btn" onClick={() => onSelectElement(prevEl)}>
              ← #{prevEl.number} {prevEl.name}
            </button>
          ) : (
            <span />
          )}

          <button type="button" className="nav-back-btn" onClick={onClose}>
            🗺️ Periodic Table
          </button>

          {nextEl ? (
            <button type="button" className="nav-step-btn" onClick={() => onSelectElement(nextEl)}>
              #{nextEl.number} {nextEl.name} →
            </button>
          ) : (
            <span />
          )}
        </footer>
      </article>
    </div>
  );
}
