import { useEffect, useMemo, useState } from 'react';
import type { ElementData } from '../data/types';
import { ELEMENTS, buildQuizQuestion } from '../data/elements';
import { FAMILY_MAP } from '../data/families';
import { playStarChime, playWrongBoop } from '../utils/sound';
import { isSpeechSupported, speakEnglish, stopSpeaking } from '../utils/speech';

interface Props {
  soundEnabled: boolean;
  onClose: () => void;
  onExploreElement: (element: ElementData) => void;
}

export function QuizModal({ soundEnabled, onClose, onExploreElement }: Props) {
  const [mode, setMode] = useState<'starters' | 'all'>('starters');
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [asked, setAsked] = useState<Set<number>>(() => new Set());
  const [pickedNumber, setPickedNumber] = useState<number | null>(null);

  const pool = useMemo(
    () => (mode === 'starters' ? ELEMENTS.filter((e) => e.kidFavorite) : ELEMENTS),
    [mode],
  );

  const [question, setQuestion] = useState(() => buildQuizQuestion(pool));

  useEffect(() => {
    stopSpeaking();
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const startNext = (nextPool: readonly ElementData[], nextAsked: Set<number>) => {
    stopSpeaking();
    setPickedNumber(null);
    setQuestion(buildQuizQuestion(nextPool, nextAsked));
  };

  const handleModeChange = (nextMode: 'starters' | 'all') => {
    setMode(nextMode);
    const nextPool = nextMode === 'starters' ? ELEMENTS.filter((e) => e.kidFavorite) : ELEMENTS;
    const freshAsked = new Set<number>();
    setAsked(freshAsked);
    startNext(nextPool, freshAsked);
  };

  const handleGuess = (choice: ElementData) => {
    if (pickedNumber !== null) return;
    setPickedNumber(choice.number);
    const nextAsked = new Set(asked);
    nextAsked.add(question.target.number);
    setAsked(nextAsked);

    if (choice.number === question.target.number) {
      playStarChime(soundEnabled);
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      playWrongBoop(soundEnabled);
      setStreak(0);
    }
  };

  const answered = pickedNumber !== null;
  const isCorrect = pickedNumber === question.target.number;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="quiz-modal">
        <div className="quiz-header">
          <div>
            <h2 id="quiz-title" className="quiz-title">🕵️‍♀️ Element Detective!</h2>
            <p className="quiz-sub">Read the clue and guess which element is hiding!</p>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close game">
            ✕ Done
          </button>
        </div>

        <div className="quiz-bar">
          <div className="quiz-modes" role="group" aria-label="Quiz difficulty">
            <button
              type="button"
              className={`lens-pill${mode === 'starters' ? ' is-active' : ''}`}
              onClick={() => handleModeChange('starters')}
            >
              🌟 Kid Favorites
            </button>
            <button
              type="button"
              className={`lens-pill${mode === 'all' ? ' is-active' : ''}`}
              onClick={() => handleModeChange('all')}
            >
              🌍 All 118 Elements
            </button>
          </div>
          <div className="quiz-stats">
            <span className="stat-chip">⭐ Score: <strong>{score}</strong></span>
            <span className="stat-chip">🔥 Streak: <strong>{streak}</strong></span>
          </div>
        </div>

        <div className="quiz-clue-box">
          <div className="quiz-clue-label">🔍 Mystery Clue:</div>
          <p className="quiz-clue-text">“{question.target.riddle}”</p>
          {isSpeechSupported() && (
            <button
              type="button"
              className="speak-btn"
              onClick={() => speakEnglish(question.target.riddle)}
            >
              🔊 Read Clue Aloud
            </button>
          )}
        </div>

        <div className="quiz-choices">
          {question.choices.map((choice) => {
            const fam = FAMILY_MAP[choice.family];
            let stateClass = '';
            if (answered) {
              if (choice.number === question.target.number) stateClass = ' is-correct';
              else if (choice.number === pickedNumber) stateClass = ' is-wrong';
              else stateClass = ' is-muted';
            }
            return (
              <button
                key={choice.number}
                type="button"
                className={`quiz-choice${stateClass}`}
                style={{
                  ['--fam-bg' as string]: fam.bg,
                  ['--fam-border' as string]: fam.border,
                  ['--fam-color' as string]: fam.color,
                  ['--fam-ink' as string]: fam.ink,
                }}
                onClick={() => handleGuess(choice)}
                disabled={answered}
              >
                <span className="quiz-choice-num">#{choice.number}</span>
                <span className="quiz-choice-sym">{choice.symbol}</span>
                <span className="quiz-choice-name">{choice.name}</span>
                <span className="quiz-choice-emoji" aria-hidden="true">{choice.emoji}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`quiz-feedback ${isCorrect ? 'good' : 'try'}`}>
            <p className="quiz-feedback-title">
              {isCorrect
                ? `🎉 Woohoo! It’s ${question.target.name} (${question.target.symbol})!`
                : `Almost! That clue was ${question.target.name} (${question.target.symbol})!`}
            </p>
            <p className="quiz-feedback-fact">
              {question.target.emoji} {question.target.nickname} — {question.target.funFact}
            </p>
            <div className="quiz-feedback-actions">
              <button
                type="button"
                className="action-btn secondary"
                onClick={() => onExploreElement(question.target)}
              >
                📖 Explore {question.target.name}
              </button>
              <button
                type="button"
                className="action-btn primary"
                onClick={() => startNext(pool, asked)}
              >
                Next Mystery →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
