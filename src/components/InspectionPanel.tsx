import type { InspectionAction } from '../game/interactions';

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
    <section className="inspection-panel" aria-live="polite" aria-label="Beschreibung">
      <p className="inspection-panel__text">{text}</p>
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
