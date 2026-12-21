import {
  getAvailableDialogueTopics,
  getDialogueGreeting,
  type DialogueDefinition,
  type DialogueTopicId,
} from '../data/dialogues';
import type { StoryLine } from '../data/storySequences';
import type { ProgressFlags } from '../game/types';
import './confrontation.css';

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
  confrontation?: { confession: boolean; position: number; total: number };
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
  confrontation,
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
      className={confrontation ? 'dialogue-panel testimony' : 'dialogue-panel'}
      data-tone={confrontation ? (confrontation.confession ? 'warm' : 'cool') : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={`Gespräch mit ${dialogue.displayName}`}
    >
      <div className="dialogue-panel__header">
        {confrontation && (
          <svg className="testimony__seal" viewBox="0 0 48 48" aria-hidden="true"
            fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="24" cy="24" r="21" />
            <circle cx="24" cy="24" r="17" strokeDasharray="1 3.45" strokeWidth="3" />
            <path d="M24 10v4m0 20v4M10 24h4m20 0h4" />
            <path d="M24 24l-7-5m7 5 5-10" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="24" cy="24" r="2" fill="currentColor" />
          </svg>
        )}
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
        {confrontation && <span className="testimony__rule" aria-hidden="true" />}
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
              key={confrontation?.position}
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
              {confrontation && (
                <progress className="testimony__progress" aria-label="Gesprächsfortschritt"
                  value={confrontation.position} max={confrontation.total} />
              )}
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
