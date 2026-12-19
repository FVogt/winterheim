import {
  getImpulseCountsPerBeat,
  getImpulsePair,
  RHYTHM_BEAT_COUNT,
  RHYTHM_CORRECT_FEEDBACK,
  RHYTHM_GENERATOR_LABELS,
  RHYTHM_GENERATOR_ORDER,
  RHYTHM_INCORRECT_FEEDBACK,
  RHYTHM_INSTRUCTIONS,
  type RhythmGeneratorId,
  type RhythmStarts,
} from '../data/rhythmPuzzle';

type RhythmMechanismOverlayProps = {
  starts: RhythmStarts;
  solved: boolean;
  selectedGeneratorId: RhythmGeneratorId;
  feedback: string | null;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  onClose: () => void;
  onSelectGenerator: (generatorId: RhythmGeneratorId) => void;
  onMove: (direction: -1 | 1) => void;
  onReset: () => void;
  onSubmit: () => void;
};

const GENERATOR_COLORS: Record<RhythmGeneratorId, string> = {
  I: '#c9a35a',
  II: '#6a9e8a',
  III: '#7a8fc4',
  IV: '#b87a7a',
};

export function RhythmMechanismOverlay({
  starts,
  solved,
  selectedGeneratorId,
  feedback,
  canMoveLeft,
  canMoveRight,
  onClose,
  onSelectGenerator,
  onMove,
  onReset,
  onSubmit,
}: RhythmMechanismOverlayProps) {
  const impulseCounts = getImpulseCountsPerBeat(starts);
  const selectedLabel = RHYTHM_GENERATOR_LABELS[selectedGeneratorId];

  return (
    <div
      className="overlay rhythm-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Das Taktwerk"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel rhythm-overlay__panel">
        <div className="overlay__header">
          <h2 className="overlay__title">Das Taktwerk</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Zurück"
          >
            Zurück
          </button>
        </div>

        <div className="rhythm-overlay__scroll">
          <p className="rhythm-overlay__instructions">{RHYTHM_INSTRUCTIONS}</p>

          <div
            className="rhythm-overlay__grid"
            role="group"
            aria-label="Impulsgeber und Takte"
          >
            <div className="rhythm-overlay__beat-header" aria-hidden="true">
              <span className="rhythm-overlay__row-label" />
              {Array.from({ length: RHYTHM_BEAT_COUNT }, (_, index) => {
                const beat = index + 1;
                return (
                  <span
                    key={beat}
                    className={[
                      'rhythm-overlay__beat-num',
                      beat === 9 ? 'rhythm-overlay__beat-num--nine' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {beat}
                  </span>
                );
              })}
            </div>

            {RHYTHM_GENERATOR_ORDER.map((generatorId) => {
              const [first, second] = getImpulsePair(
                generatorId,
                starts[generatorId],
              );
              const label = RHYTHM_GENERATOR_LABELS[generatorId];
              const selected = selectedGeneratorId === generatorId;
              const fixed = generatorId === 'I';
              const color = GENERATOR_COLORS[generatorId];

              return (
                <button
                  key={generatorId}
                  type="button"
                  className={[
                    'rhythm-overlay__row',
                    selected ? 'rhythm-overlay__row--selected' : '',
                    fixed ? 'rhythm-overlay__row--fixed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  disabled={solved}
                  aria-pressed={selected}
                  aria-label={`${label.roman} · ${label.name}${fixed ? ', fest' : ''}`}
                  onClick={() => onSelectGenerator(generatorId)}
                >
                  <span className="rhythm-overlay__row-label">
                    <strong style={{ color }}>{label.roman}</strong>
                    <span>{label.name}</span>
                    {fixed ? (
                      <span className="rhythm-overlay__fixed-tag">fest</span>
                    ) : null}
                  </span>
                  <span className="rhythm-overlay__track" aria-hidden="true">
                    {Array.from({ length: RHYTHM_BEAT_COUNT }, (_, index) => {
                      const beat = index + 1;
                      const hasImpulse = beat === first || beat === second;
                      return (
                        <span
                          key={beat}
                          className={[
                            'rhythm-overlay__cell',
                            beat === 9 ? 'rhythm-overlay__cell--nine' : '',
                            hasImpulse ? 'rhythm-overlay__cell--pulse' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          style={
                            hasImpulse
                              ? { borderColor: color, backgroundColor: `${color}33` }
                              : undefined
                          }
                        >
                          {hasImpulse ? (
                            <span
                              className="rhythm-overlay__pulse"
                              style={{ backgroundColor: color }}
                            />
                          ) : null}
                        </span>
                      );
                    })}
                    <svg
                      className="rhythm-overlay__connector"
                      viewBox="0 0 100 10"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1={((first - 0.5) / RHYTHM_BEAT_COUNT) * 100}
                        y1="5"
                        x2={((second - 0.5) / RHYTHM_BEAT_COUNT) * 100}
                        y2="5"
                        stroke={color}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="rhythm-overlay__overview"
            aria-label="Impulse je Takt"
          >
            <span className="rhythm-overlay__overview-label">Impulse</span>
            {Array.from({ length: RHYTHM_BEAT_COUNT }, (_, index) => {
              const beat = index + 1;
              return (
                <span
                  key={beat}
                  className={[
                    'rhythm-overlay__overview-cell',
                    beat === 9 ? 'rhythm-overlay__overview-cell--nine' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {impulseCounts[beat]}
                </span>
              );
            })}
          </div>

          <ul className="rhythm-overlay__legend">
            {RHYTHM_GENERATOR_ORDER.map((generatorId) => {
              const label = RHYTHM_GENERATOR_LABELS[generatorId];
              return (
                <li key={generatorId}>
                  <span
                    className="rhythm-overlay__legend-swatch"
                    style={{ backgroundColor: GENERATOR_COLORS[generatorId] }}
                    aria-hidden="true"
                  />
                  <span>
                    {label.roman} · {label.name}
                    {generatorId === 'I' ? ' (fest)' : ''}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="rhythm-overlay__controls">
            <p className="rhythm-overlay__selection">
              {solved
                ? 'Taktwerk synchronisiert'
                : `Ausgewählt: ${selectedLabel.roman} · ${selectedLabel.name}${
                    selectedGeneratorId === 'I' ? ' (nicht verschiebbar)' : ''
                  }`}
            </p>
            <div className="rhythm-overlay__move-row">
              <button
                type="button"
                className="rhythm-overlay__move"
                disabled={!canMoveLeft}
                onClick={() => onMove(-1)}
                aria-label="Nach links verschieben"
              >
                Links
              </button>
              <button
                type="button"
                className="rhythm-overlay__move"
                disabled={!canMoveRight}
                onClick={() => onMove(1)}
                aria-label="Nach rechts verschieben"
              >
                Rechts
              </button>
            </div>
          </div>

          <div className="rhythm-overlay__actions">
            <button
              type="button"
              className="rhythm-overlay__secondary"
              disabled={solved}
              onClick={onReset}
            >
              Zurücksetzen
            </button>
            <button
              type="button"
              className="overlay__primary rhythm-overlay__submit"
              disabled={solved}
              onClick={onSubmit}
            >
              Taktwerk überprüfen
            </button>
          </div>

          {feedback ? (
            <p
              className={[
                'rhythm-overlay__feedback',
                feedback === RHYTHM_CORRECT_FEEDBACK
                  ? 'rhythm-overlay__feedback--success'
                  : '',
                feedback === RHYTHM_INCORRECT_FEEDBACK
                  ? 'rhythm-overlay__feedback--error'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
