import {
  getPickupPersonLabel,
  PICKUP_PEOPLE,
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
  onSubmit: () => void;
};

function scratchLabel(mark: ScratchMark): string {
  if (mark === 'excluded') {
    return 'X';
  }
  if (mark === 'confirmed') {
    return 'O';
  }
  return '·';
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
  onSubmit,
}: PickupLedgerOverlayProps) {
  const assignedPeople = new Set(
    assignments.filter((entry): entry is PickupPersonId => entry !== null),
  );

  const allAssigned = assignments.every((entry) => entry !== null);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Abholliste"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel pickup-ledger-overlay">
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

        <p className="pickup-ledger-overlay__intro">
          Ordne jedem Paket die Person zu, die es im Postamt abgeholt hat.
          Danach zeigst du die Liste deiner Schwester.
        </p>

        <div className="pickup-ledger-overlay__slots" role="list">
          {PICKUP_SLOTS.map((slotId, slotIndex) => {
            const assigned = assignments[slotIndex];
            const position = slotIndex + 1;
            return (
              <div
                key={slotId}
                className="pickup-ledger-overlay__slot"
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
                    {PICKUP_PEOPLE.map((person) => {
                      const taken =
                        assignedPeople.has(person.id) &&
                        assigned !== person.id;
                      return (
                        <option
                          key={person.id}
                          value={person.id}
                          disabled={taken}
                        >
                          {person.label}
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

        <details className="pickup-ledger-overlay__scratch">
          <summary>Notizenraster (optional)</summary>
          <p className="pickup-ledger-overlay__scratch-help">
            Tippe eine Zelle, um zwischen offen, ausgeschlossen und bestätigt zu
            wechseln. Das Raster prüft nichts selbst.
          </p>
          <div
            className="pickup-ledger-overlay__grid"
            role="grid"
            aria-label="Abzugraster"
          >
            <div className="pickup-ledger-overlay__grid-row pickup-ledger-overlay__grid-row--head">
              <span />
              {PICKUP_SLOTS.map((slotId) => (
                <span key={slotId} className="pickup-ledger-overlay__grid-head">
                  {slotId}
                </span>
              ))}
            </div>
            {PICKUP_PEOPLE.map((person, personIndex) => (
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
                    scratchpad[personIndex]?.[slotIndex] ?? 'unknown';
                  return (
                    <button
                      key={`${person.id}-${slotId}`}
                      type="button"
                      role="gridcell"
                      className={`pickup-ledger-overlay__grid-cell pickup-ledger-overlay__grid-cell--${mark}`}
                      aria-label={`${person.label} / ${slotId}: ${mark}`}
                      disabled={solved}
                      onClick={() => onCycleScratch(personIndex, slotIndex)}
                    >
                      {scratchLabel(mark)}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </details>

        <details className="pickup-ledger-overlay__clues" open={clues.length > 0}>
          <summary>Gesammelte Hinweise</summary>
          {clues.length === 0 ? (
            <p className="pickup-ledger-overlay__clues-empty">
              Noch keine passenden Hinweise entdeckt. Sprich mit Schwester und
              lies die Notizen im Postamt.
            </p>
          ) : (
            <ul className="pickup-ledger-overlay__clue-list">
              {clues.map((clue) => (
                <li key={clue.id}>
                  <span className="pickup-ledger-overlay__clue-source">
                    {clue.source}
                  </span>
                  {clue.text}
                </li>
              ))}
            </ul>
          )}
        </details>

        {feedback ? (
          <p className="pickup-ledger-overlay__feedback" aria-live="polite">
            {feedback}
          </p>
        ) : null}

        {solved ? (
          <p className="pickup-ledger-overlay__solved">
            Die Schwester bestätigt die Liste. W-17 holte der Meisterdetektiv ab.
          </p>
        ) : (
          <button
            type="button"
            className="overlay__primary"
            disabled={!allAssigned}
            onClick={onSubmit}
          >
            Liste der Schwester zeigen
          </button>
        )}
      </div>
    </div>
  );
}
