import './technical-reconstruction-cutscene.css';

export function TechnicalReconstructionCutscene({ onContinue }: { onContinue: () => void }) {
  return (
    <section className="workshop-cutscene" aria-labelledby="workshop-cutscene-title">
      <h3 id="workshop-cutscene-title">Der letzte Steuerimpuls</h3>
      <ol className="workshop-cutscene__parts">
        <li className="workshop-cutscene__part">
          <div className="workshop-cutscene__instrument workshop-cutscene__instrument--signal" aria-hidden="true">
            <span />
          </div>
          <strong>Startimpuls</strong>
        </li>
        <li className="workshop-cutscene__part">
          <div className="workshop-cutscene__instrument workshop-cutscene__instrument--gear" aria-hidden="true">
            <span />
          </div>
          <strong>Getriebe läuft frei</strong>
        </li>
        <li className="workshop-cutscene__part">
          <div className="workshop-cutscene__instrument workshop-cutscene__instrument--latch" aria-hidden="true">
            <span />
          </div>
          <strong>Sperrklinke löst aus</strong>
        </li>
      </ol>
      <button type="button" className="overlay__primary" onClick={onContinue}>
        Weiter zur Rekonstruktion
      </button>
    </section>
  );
}
