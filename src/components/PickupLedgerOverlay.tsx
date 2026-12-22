import { useState } from 'react';
import {
  CORRECT_PICKUP_FEEDBACK,
  cyclePickupScratchpadCell,
  getPickupPersonLabel,
  getPickupPersonStorageIndex,
  PICKUP_PEOPLE_DISPLAY,
  PICKUP_SLOTS,
  type PickupPersonId,
  type ScratchMark,
} from '../data/pickupLedger';

type PickupClue = {
  id: string;
  text: string;
  source: string;
};

type PickupLedgerOverlayProps = {
  solved: boolean;
  assignments: Array<PickupPersonId | null>;
  scratchpad: ScratchMark[][];
  feedback: string | null;
  clues: PickupClue[];
  onClose: () => void;
  onAssign: (slotIndex: number, personId: PickupPersonId | null) => void;
  onCycleScratch: (personIndex: number, slotIndex: number) => void;
  onAcceptScratch: (scratchpad: ScratchMark[][]) => void;
  onSubmit: () => void;
};

type LedgerTab = 'assignment' | 'notes';

function scratchLabel(mark: ScratchMark): string {
  if (mark === 'excluded') {
    return 'X';
  }
  if (mark === 'confirmed') {
    return 'O';
  }
  return '·';
}

function scratchMeaning(mark: ScratchMark): string {
  if (mark === 'excluded') {
    return 'Ausgeschlossen';
  }
  if (mark === 'confirmed') {
    return 'Bestätigt';
  }
  return 'Offen';
}

export function PickupLedgerOverlay({
  solved,
  assignments,
  scratchpad,
  feedback,
  clues,
  onClose,
  onAssign,
  onCycleScratch,
  onAcceptScratch,
  onSubmit,
}: PickupLedgerOverlayProps) {
  const [activeTab, setActiveTab] = useState<LedgerTab>('assignment');
  const [cluesOpen, setCluesOpen] = useState(clues.length > 0);
  const [hypothesis, setHypothesis] = useState<ScratchMark[][] | null>(null);
  const workingNotes = !solved ? hypothesis : null;

  const assignedPeople = new Set(
    assignments.filter((entry): entry is PickupPersonId => entry !== null),
  );

  const allAssigned = assignments.every((entry) => entry !== null);
  const w17SlotIndex = PICKUP_SLOTS.indexOf('W-17');

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Abholliste"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel pickup-ledger-overlay">
        <div className="pickup-ledger-overlay__chrome">
          <div className="overlay__header">
            <h2 className="overlay__title">Abholliste</h2>
            <button
              type="button"
              className="overlay__close"
              onClick={onClose}
              aria-label="Schließen"
            >
              Schließen
            </button>
          </div>

          <div
            className="pickup-ledger-overlay__tabs"
            role="tablist"
            aria-label="Abholliste Ansichten"
          >
            <button
              type="button"
              role="tab"
              id="pickup-tab-assignment"
              aria-selected={activeTab === 'assignment'}
              aria-controls="pickup-panel-assignment"
              className={
                activeTab === 'assignment'
                  ? 'pickup-ledger-overlay__tab pickup-ledger-overlay__tab--active'
                  : 'pickup-ledger-overlay__tab'
              }
              onClick={() => setActiveTab('assignment')}
            >
              Zuordnung
            </button>
            <button
              type="button"
              role="tab"
              id="pickup-tab-notes"
              aria-selected={activeTab === 'notes'}
              aria-controls="pickup-panel-notes"
              className={
                activeTab === 'notes'
                  ? 'pickup-ledger-overlay__tab pickup-ledger-overlay__tab--active'
                  : 'pickup-ledger-overlay__tab'
              }
              onClick={() => setActiveTab('notes')}
            >
              Notizenraster
            </button>
          </div>
        </div>

        {solved ? (
          <p className="pickup-ledger-overlay__intro pickup-ledger-overlay__intro--solved">
            {CORRECT_PICKUP_FEEDBACK}
          </p>
        ) : (
          <p className="pickup-ledger-overlay__intro">
            Ordne jedem Paket die Person zu, die es im Postamt abgeholt hat.
            Danach zeigst du die Liste deiner Schwester.
          </p>
        )}

        {activeTab === 'assignment' ? (
          <div
            className="pickup-ledger-overlay__tab-panel"
            role="tabpanel"
            id="pickup-panel-assignment"
            aria-labelledby="pickup-tab-assignment"
          >
            <div className="pickup-ledger-overlay__slots" role="list">
              {PICKUP_SLOTS.map((slotId, slotIndex) => {
                const assigned = assignments[slotIndex];
                const position = slotIndex + 1;
                const confirmed =
                  solved && slotIndex === w17SlotIndex;
                return (
                  <div
                    key={slotId}
                    className={
                      confirmed
                        ? 'pickup-ledger-overlay__slot pickup-ledger-overlay__slot--confirmed'
                        : 'pickup-ledger-overlay__slot'
                    }
                    data-assigned={Boolean(assigned)}
                    role="listitem"
                  >
                    <span className="pickup-ledger-overlay__slot-id">
                      {position}. {slotId}
                    </span>
                    <label className="pickup-ledger-overlay__slot-label">
                      <select
                        className="pickup-ledger-overlay__select"
                        aria-label={`Abholer für Position ${position}, ${slotId}`}
                        value={assigned ?? ''}
                        disabled={solved}
                        onChange={(event) => {
                          const value = event.target.value;
                          onAssign(
                            slotIndex,
                            value === '' ? null : (value as PickupPersonId),
                          );
                        }}
                      >
                        <option value="">— Abholer auswählen —</option>
                        {PICKUP_PEOPLE_DISPLAY.map((person) => {
                          const taken =
                            assignedPeople.has(person.id) &&
                            assigned !== person.id;
                          return (
                            <option
                              key={person.id}
                              value={person.id}
                              disabled={taken}
                            >
                              {person.label}{taken ? ' · bereits zugeordnet' : ''}
                            </option>
                          );
                        })}
                      </select>
                    </label>
                    {assigned ? (
                      <span className="pickup-ledger-overlay__assigned">
                        {getPickupPersonLabel(assigned)}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {!solved ? (
              <button
                type="button"
                className="overlay__primary pickup-ledger-overlay__submit"
                disabled={!allAssigned}
                onClick={onSubmit}
              >
                Liste der Schwester zeigen
              </button>
            ) : null}
          </div>
        ) : (
          <div
            className="pickup-ledger-overlay__tab-panel"
            role="tabpanel"
            id="pickup-panel-notes"
            aria-labelledby="pickup-tab-notes"
          >
            <p className="pickup-ledger-overlay__scratch-help">
              Tippe eine Zelle, um zwischen offen, ausgeschlossen und bestätigt zu
              wechseln. Das Raster prüft nichts selbst.
            </p>

            {!solved ? (
              <div className="pickup-ledger-overlay__hypothesis">
                {workingNotes ? (
                  <>
                    <p role="status">Annahme aktiv. Änderungen gelten nur für diesen Versuch.</p>
                    <div className="pickup-ledger-overlay__hypothesis-actions">
                      <button type="button" className="overlay__close" onClick={() => setHypothesis(null)}>
                        Annahme verwerfen
                      </button>
                      <button type="button" className="overlay__primary" onClick={() => {
                        onAcceptScratch(workingNotes);
                        setHypothesis(null);
                      }}>
                        Notizen übernehmen
                      </button>
                    </div>
                  </>
                ) : (
                  <button type="button" className="overlay__close" onClick={() => setHypothesis(scratchpad)}>
                    Annahme testen
                  </button>
                )}
              </div>
            ) : null}

            <div
              className="pickup-ledger-overlay__legend"
              aria-label="Legende Notizenraster"
            >
              <span className="pickup-ledger-overlay__legend-item">
                <span className="pickup-ledger-overlay__grid-cell pickup-ledger-overlay__grid-cell--unknown pickup-ledger-overlay__legend-swatch">
                  ·
                </span>
                Offen
              </span>
              <span className="pickup-ledger-overlay__legend-item">
                <span className="pickup-ledger-overlay__grid-cell pickup-ledger-overlay__grid-cell--excluded pickup-ledger-overlay__legend-swatch">
                  X
                </span>
                Ausgeschlossen
              </span>
              <span className="pickup-ledger-overlay__legend-item">
                <span className="pickup-ledger-overlay__grid-cell pickup-ledger-overlay__grid-cell--confirmed pickup-ledger-overlay__legend-swatch">
                  O
                </span>
                Bestätigt
              </span>
            </div>

            <div
              className="pickup-ledger-overlay__grid"
              role="grid"
              aria-label="Abzugraster"
            >
              <div className="pickup-ledger-overlay__grid-row pickup-ledger-overlay__grid-row--head">
                <span />
                {PICKUP_SLOTS.map((slotId, slotIndex) => (
                  <span
                    key={slotId}
                    className="pickup-ledger-overlay__grid-head"
                  >
                    <span className="pickup-ledger-overlay__grid-head-pos">
                      {slotIndex + 1}.
                    </span>
                    <span className="pickup-ledger-overlay__grid-head-id">
                      {slotId}
                    </span>
                  </span>
                ))}
              </div>
              {PICKUP_PEOPLE_DISPLAY.map((person) => {
                const storageIndex = getPickupPersonStorageIndex(person.id);
                return (
                  <div
                    key={person.id}
                    className="pickup-ledger-overlay__grid-row"
                    role="row"
                  >
                    <span className="pickup-ledger-overlay__grid-person">
                      {person.label}
                    </span>
                    {PICKUP_SLOTS.map((slotId, slotIndex) => {
                      const mark =
                        (workingNotes ?? scratchpad)[storageIndex]?.[slotIndex] ?? 'unknown';
                      return (
                        <button
                          key={`${person.id}-${slotId}`}
                          type="button"
                          role="gridcell"
                          className={`pickup-ledger-overlay__grid-cell pickup-ledger-overlay__grid-cell--${mark}`}
                          aria-label={`${person.label} / ${slotId}: ${scratchMeaning(mark)}`}
                          disabled={solved || storageIndex < 0}
                          onClick={() => {
                            if (workingNotes) {
                              setHypothesis((current) => current
                                ? cyclePickupScratchpadCell(current, storageIndex, slotIndex)
                                : null);
                            } else {
                              onCycleScratch(storageIndex, slotIndex);
                            }
                          }}
                        >
                          {scratchLabel(mark)}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <details
          className="pickup-ledger-overlay__clues"
          open={cluesOpen}
          onToggle={(event) => {
            setCluesOpen(event.currentTarget.open);
          }}
        >
          <summary>Gesammelte Hinweise</summary>
          {clues.length === 0 ? (
            <p className="pickup-ledger-overlay__clues-empty">
              Noch keine passenden Hinweise entdeckt. Sprich mit Schwester und
              lies die Notizen im Postamt.
            </p>
          ) : (
            <ul className="pickup-ledger-overlay__clue-list">
              {clues.map((clue) => (
                <li key={clue.id} className="pickup-ledger-overlay__clue-item">
                  <span className="pickup-ledger-overlay__clue-source">
                    {clue.source}
                  </span>
                  <span className="pickup-ledger-overlay__clue-text">
                    {clue.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </details>

        {/*
          When solved, useGameState also sets `feedback` to CORRECT_PICKUP_FEEDBACK.
          Confirmation is already shown once at the top — skip feedback then.
        */}
        {!solved && feedback ? (
          <p className="pickup-ledger-overlay__feedback" aria-live="polite">
            {feedback}
          </p>
        ) : null}
      </div>
    </div>
  );
}
