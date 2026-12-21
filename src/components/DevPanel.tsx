import { useEffect, useState } from 'react';
import type { ConfrontationEvaluation } from '../data/confrontationValidation';
import type { StorySequenceId } from '../data/storySequences';
import type { InvestigationSuspectId } from '../data/suspectTheories';
import { openChapter4TestTab } from '../game/devChapter4Test';
import { DevConfrontationControl } from './DevConfrontationControl';
import { DevInventoryControl } from './DevInventoryControl';
import { DevResetControl } from './DevResetControl';
import { DevStoryDialogueControl } from './DevStoryDialogueControl';

type DevPanelProps = {
  open: boolean;
  debugHotspots: boolean;
  onClose: () => void;
  onToggleHotspots: () => void;
  onGrantSampleItems: () => void;
  onResetProgress: () => void;
  onReplayStorySequence: (sequenceId: StorySequenceId) => void;
  onEvaluateTheoryConfrontation: (
    suspectId: InvestigationSuspectId,
  ) => ConfrontationEvaluation;
  /** True when contactPlatePuzzleSolved — enables presentation-only replay. */
  contactPlatePuzzleSolved?: boolean;
  onReplayContactPlateSuccess?: () => void;
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function DevPanel({
  open,
  debugHotspots,
  onClose,
  onToggleHotspots,
  onGrantSampleItems,
  onResetProgress,
  onReplayStorySequence,
  onEvaluateTheoryConfrontation,
  contactPlatePuzzleSolved = false,
  onReplayContactPlateSuccess,
}: DevPanelProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (!import.meta.env.DEV || !open) {
    return null;
  }

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Entwicklerwerkzeuge"
    >
      <div
        className="overlay__backdrop"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="overlay__panel dev-panel">
        <div className="overlay__header">
          <h2 className="overlay__title">Entwickler</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
          >
            Schließen
          </button>
        </div>

        <div className="dev-panel__body">
          <section className="dev-panel__section" aria-label="Spielstand">
            <DevInventoryControl onGrantSampleItems={onGrantSampleItems} />
            <DevResetControl onReset={onResetProgress} />
          </section>

          <section className="dev-panel__section" aria-label="Kapitelübergang">
            <button type="button" className="dev-reset" onClick={openChapter4TestTab}>
              Übergang Kapitel IV → V testen
            </button>
            <p className="dev-panel__hint">
              Start vor der Notentriegelung in einem neuen Tab mit eigenem Testspielstand.
            </p>
          </section>

          <section className="dev-panel__section" aria-label="Hotspots">
            <button
              type="button"
              className="dev-reset"
              onClick={onToggleHotspots}
              title="Entwicklung: Hotspot-Visualisierung umschalten (auch Taste H)"
            >
              {debugHotspots
                ? 'Hotspots ausblenden'
                : 'Hotspots einblenden'}
            </button>
          </section>

          <section
            className="dev-panel__section"
            aria-label="Bildbetrachter"
          >
            <button
              type="button"
              className="dev-reset"
              disabled={
                !contactPlatePuzzleSolved || !onReplayContactPlateSuccess
              }
              onClick={() => {
                if (!contactPlatePuzzleSolved || !onReplayContactPlateSuccess) {
                  return;
                }
                onClose();
                onReplayContactPlateSuccess();
              }}
              title={
                contactPlatePuzzleSolved
                  ? 'Nur Präsentation – kein Speichern, keine Flags'
                  : 'Kontaktplattenrätsel noch nicht gelöst'
              }
            >
              Bildbetrachter – Erfolgsanimation wiederholen
            </button>
            {reducedMotion ? (
              <p className="dev-panel__hint" role="status">
                prefers-reduced-motion aktiv – Erfolgsanimation wird
                übersprungen (nur dauerhafter Leuchteffekt).
              </p>
            ) : null}
            {!contactPlatePuzzleSolved ? (
              <p className="dev-panel__hint">
                Verfügbar, sobald contactPlatePuzzleSolved gesetzt ist.
              </p>
            ) : null}
          </section>

          <DevConfrontationControl
            onEvaluate={onEvaluateTheoryConfrontation}
          />

          <DevStoryDialogueControl
            onReplayStorySequence={(sequenceId) => {
              onClose();
              onReplayStorySequence(sequenceId);
            }}
          />
        </div>

        <p className="dev-panel__hint">
          Ctrl+Shift+D: Panel · H: Hotspots
        </p>
      </div>
    </div>
  );
}
