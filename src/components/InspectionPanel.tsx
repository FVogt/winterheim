import { useEffect, useRef } from 'react';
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
  const textRef = useRef<HTMLDivElement | null>(null);
  const actions = [action, secondaryAction].filter(
    (entry): entry is InspectionAction => entry !== null,
  );

  useEffect(() => {
    const node = textRef.current;
    if (node) {
      node.scrollTop = 0;
    }
  }, [text]);

  return (
    <section
      className={
        actions.length > 0
          ? 'inspection-panel inspection-panel--has-actions'
          : 'inspection-panel'
      }
      aria-live="polite"
      aria-label="Beschreibung"
    >
      <div ref={textRef} className="inspection-panel__text">
        <p className="inspection-panel__copy">{text}</p>
      </div>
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
