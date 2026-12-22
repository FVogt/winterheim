import type { InspectionAction } from '../game/interactions';
import { IntroReadingText } from './IntroReadingText';

type InspectionPanelProps = {
  text: string;
  action: InspectionAction | null;
  secondaryAction?: InspectionAction | null;
  onAction: (actionId: InspectionAction['id']) => void;
};

export function InspectionPanel({
  text,
  action,
  secondaryAction = null,
  onAction,
}: InspectionPanelProps) {
  const actions = [action, secondaryAction].filter(
    (entry): entry is InspectionAction => entry !== null,
  );

  return (
    <section
      className={actions.length > 0 ? 'inspection-panel inspection-panel--has-actions' : 'inspection-panel'}
      aria-live="polite"
      aria-label="Beschreibung"
    >
      <IntroReadingText
        key={text}
        className="inspection-panel__text inspection-panel__copy"
        text={text}
        pageCue
        compactCue
      />
      {actions.length > 0 ? (
        <div className="inspection-panel__actions">
          {actions.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="inspection-panel__action"
              onClick={() => onAction(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
