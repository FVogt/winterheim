import {
  getAvailableDialogueTopics,
  getDialogueGreeting,
  type DialogueDefinition,
  type DialogueTopicId,
} from '../data/dialogues';
import type { StoryLine } from '../data/storySequences';
import type { ProgressFlags } from '../game/types';

type DialoguePanelProps = {
  dialogue: DialogueDefinition;
  progressFlags: ProgressFlags;
  showFirstExchange: boolean;
  discussedTopicIds: DialogueTopicId[];
  activeTopicId: DialogueTopicId | null;
  onContinuePastIntro: () => void;
  onSelectTopic: (topicId: DialogueTopicId) => void;
  onClose: () => void;
  /** Scripted multi-line conversation (e.g. inventory item handover). */
  scriptedLine?: StoryLine | null;
  onAdvanceScripted?: () => void;
};

function getScriptedSpeakerLabel(
  line: StoryLine,
  npcDisplayName: string,
): string | null {
  if (line.speaker === 'narrator') {
    return null;
  }

  if (line.speaker === 'player') {
    return 'Du';
  }

  return line.speakerName ?? npcDisplayName;
}

function getScriptedSpeakerClassName(line: StoryLine): string {
  if (line.speaker === 'player') {
    return 'dialogue-panel__speaker dialogue-panel__speaker--player';
  }

  return 'dialogue-panel__speaker';
}

function getScriptedTextClassName(line: StoryLine): string {
  if (line.speaker === 'narrator') {
    return 'dialogue-panel__text dialogue-panel__text--narrator';
  }

  return 'dialogue-panel__text';
}

export function DialoguePanel({
  dialogue,
  progressFlags,
  showFirstExchange,
  discussedTopicIds,
  activeTopicId,
  onContinuePastIntro,
  onSelectTopic,
  onClose,
  scriptedLine = null,
  onAdvanceScripted,
}: DialoguePanelProps) {
  const topics = getAvailableDialogueTopics(dialogue, progressFlags);
  const activeTopic =
    topics.find((topic) => topic.id === activeTopicId) ?? null;

  const spokenText = activeTopic
    ? activeTopic.response
    : getDialogueGreeting(dialogue, progressFlags);

  const scriptedMode = scriptedLine != null;
  const scriptedSpeakerLabel =
    scriptedMode && scriptedLine
      ? getScriptedSpeakerLabel(scriptedLine, dialogue.displayName)
      : null;

  return (
    <section
      className="dialogue-panel"
      role="dialog"
      aria-modal="true"
      aria-label={`Gespräch mit ${dialogue.displayName}`}
    >
      <div className="dialogue-panel__header">
        {scriptedMode && scriptedLine ? (
          scriptedSpeakerLabel ? (
            <h2 className={getScriptedSpeakerClassName(scriptedLine)}>
              {scriptedSpeakerLabel}
            </h2>
          ) : (
            <h2
              className="dialogue-panel__speaker dialogue-panel__speaker--empty"
              aria-hidden="true"
            >
              {'\u00A0'}
            </h2>
          )
        ) : (
          <h2 className="dialogue-panel__speaker">{dialogue.displayName}</h2>
        )}
        {scriptedMode ? null : (
          <button
            type="button"
            className="dialogue-panel__end"
            onClick={onClose}
          >
            Gespräch beenden
          </button>
        )}
      </div>

      <div className="dialogue-panel__body">
        {scriptedMode && scriptedLine ? (
          <>
            <p
              className={getScriptedTextClassName(scriptedLine)}
              aria-live="polite"
            >
              {scriptedLine.text}
            </p>

            <div
              className="dialogue-panel__topics"
              role="group"
              aria-label="Gespräch fortsetzen"
            >
              <button
                type="button"
                className="dialogue-panel__topic"
                onClick={onAdvanceScripted}
              >
                <span className="dialogue-panel__topic-label">Weiter</span>
              </button>
            </div>
          </>
        ) : showFirstExchange ? (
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
              {topics.map((topic) => {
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
                    onClick={() => {
                      if (topic.closesDialogue) {
                        onClose();
                        return;
                      }

                      onSelectTopic(topic.id);
                    }}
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
