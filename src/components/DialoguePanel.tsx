import type { DialogueDefinition, DialogueTopicId } from '../data/dialogues';

type DialoguePanelProps = {
  dialogue: DialogueDefinition;
  showFirstExchange: boolean;
  discussedTopicIds: DialogueTopicId[];
  activeTopicId: DialogueTopicId | null;
  onContinuePastIntro: () => void;
  onSelectTopic: (topicId: DialogueTopicId) => void;
  onClose: () => void;
};

export function DialoguePanel({
  dialogue,
  showFirstExchange,
  discussedTopicIds,
  activeTopicId,
  onContinuePastIntro,
  onSelectTopic,
  onClose,
}: DialoguePanelProps) {
  const activeTopic =
    dialogue.topics.find((topic) => topic.id === activeTopicId) ?? null;

  const spokenText = activeTopic ? activeTopic.response : dialogue.greeting;

  return (
    <section
      className="dialogue-panel"
      role="dialog"
      aria-modal="true"
      aria-label={`Gespräch mit ${dialogue.displayName}`}
    >
      <div className="dialogue-panel__header">
        <h2 className="dialogue-panel__speaker">{dialogue.displayName}</h2>
        <button
          type="button"
          className="dialogue-panel__end"
          onClick={onClose}
        >
          Gespräch beenden
        </button>
      </div>

      <div className="dialogue-panel__body">
        {showFirstExchange ? (
          <div className="dialogue-panel__exchange">
            <p className="dialogue-panel__line dialogue-panel__line--player">
              <span className="dialogue-panel__line-speaker">Du</span>
              {dialogue.firstExchange.player}
            </p>
            <p className="dialogue-panel__line">
              <span className="dialogue-panel__line-speaker">
                {dialogue.displayName}
              </span>
              {dialogue.firstExchange.npc}
            </p>
            <button
              type="button"
              className="dialogue-panel__continue"
              onClick={onContinuePastIntro}
            >
              Weiter
            </button>
          </div>
        ) : (
          <>
            <p className="dialogue-panel__text" aria-live="polite">
              {spokenText}
            </p>

            <div
              className="dialogue-panel__topics"
              role="group"
              aria-label="Gesprächsthemen"
            >
              {dialogue.topics.map((topic) => {
                const discussed = discussedTopicIds.includes(topic.id);
                const selected = activeTopicId === topic.id;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    className={[
                      'dialogue-panel__topic',
                      discussed ? 'dialogue-panel__topic--discussed' : '',
                      selected ? 'dialogue-panel__topic--selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => onSelectTopic(topic.id)}
                  >
                    <span className="dialogue-panel__topic-label">
                      {topic.label}
                    </span>
                    {discussed ? (
                      <span className="dialogue-panel__topic-mark">
                        Besprochen
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
