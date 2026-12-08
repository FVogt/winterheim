import type { InspectionAction } from '../game/interactions';

type InspectionPanelProps = {
  text: string;
  action: InspectionAction | null;
  onAction: (actionId: InspectionAction['id']) => void;
};

export function InspectionPanel({ text, action, onAction }: InspectionPanelProps) {
  return (
    <section className="inspection-panel" aria-live="polite" aria-label="Beschreibung">
      <p className="inspection-panel__text">{text}</p>
      {action ? (
        <button
          type="button"
          className="inspection-panel__action"
          onClick={() => onAction(action.id)}
        >
          {action.label}
        </button>
      ) : null}
    </section>
  );
}
