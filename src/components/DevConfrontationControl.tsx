import { useState } from 'react';
import {
  formatConfrontationEvaluationForDev,
  type ConfrontationEvaluation,
} from '../data/confrontationValidation';
import {
  INVESTIGATION_SUSPECT_IDS,
  getInvestigationSuspectCharacter,
  type InvestigationSuspectId,
} from '../data/suspectTheories';

type DevConfrontationControlProps = {
  onEvaluate: (suspectId: InvestigationSuspectId) => ConfrontationEvaluation;
};

export function DevConfrontationControl({
  onEvaluate,
}: DevConfrontationControlProps) {
  const [suspectId, setSuspectId] =
    useState<InvestigationSuspectId>('detective');
  const [result, setResult] = useState<string | null>(null);

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <section
      className="dev-panel__section"
      aria-label="Theorie-Validierung"
    >
      <h3 className="dev-panel__section-title">Theorie-Validierung (D5.2)</h3>
      <p className="dev-panel__hint">
        Nur Anzeige — ändert keinen Spielstand.
      </p>
      <label className="dev-confrontation__label">
        Verdächtiger
        <select
          className="dev-confrontation__select"
          value={suspectId}
          onChange={(event) =>
            setSuspectId(event.target.value as InvestigationSuspectId)
          }
        >
          {INVESTIGATION_SUSPECT_IDS.map((id) => (
            <option key={id} value={id}>
              {getInvestigationSuspectCharacter(id).displayName}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        className="dev-reset"
        onClick={() => {
          const evaluation = onEvaluate(suspectId);
          const summary = formatConfrontationEvaluationForDev(evaluation);
          setResult(summary);
          console.info('[D5.2 confrontation]', evaluation);
        }}
      >
        Aktuelle Theorie auswerten
      </button>
      {result ? (
        <pre className="dev-confrontation__result">{result}</pre>
      ) : null}
    </section>
  );
}
