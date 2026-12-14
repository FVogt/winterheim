import {
  STORY_SEQUENCE_REPLAY_OPTIONS,
  type StorySequenceId,
} from '../data/storySequences';

type DevStoryDialogueControlProps = {
  onReplayStorySequence: (sequenceId: StorySequenceId) => void;
};

export function DevStoryDialogueControl({
  onReplayStorySequence,
}: DevStoryDialogueControlProps) {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <section
      className="dev-story-dialogues"
      aria-label="Dialoge testen"
    >
      <p className="dev-story-dialogues__title">Dialoge testen</p>
      {STORY_SEQUENCE_REPLAY_OPTIONS.map((option) => (
        <button
          key={option.sequenceId}
          type="button"
          className="dev-reset dev-story-dialogues__button"
          title={`Entwicklung: ${option.label} erneut anzeigen (ohne Speichern)`}
          onClick={() => onReplayStorySequence(option.sequenceId)}
        >
          {option.label}
        </button>
      ))}
    </section>
  );
}
