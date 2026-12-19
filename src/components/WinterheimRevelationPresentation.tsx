import { useEffect, useRef, useState, type RefObject } from 'react';
import type { StoryLine } from '../data/storySequences';
import {
  getWinterheimRevelationPhase,
  WINTERHEIM_REVELATION_ART,
  WINTERHEIM_REVELATION_CLOCK,
  WINTERHEIM_REVELATION_GLOWS,
  WINTERHEIM_REVELATION_IMAGE_SRC,
} from '../data/winterheimRevelationPresentation';
import { SceneSnowfall } from './SceneSnowfall';

type WinterheimRevelationPresentationProps = {
  line: StoryLine;
  lineIndex: number;
  onAdvance: () => void;
  onImageError: () => void;
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

function useCoverPlaneSize(containerRef: RefObject<HTMLElement | null>) {
  const [plane, setPlane] = useState<{ width: number; height: number }>({
    width: WINTERHEIM_REVELATION_ART.width,
    height: WINTERHEIM_REVELATION_ART.height,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) {
      return;
    }

    const update = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      if (vw <= 0 || vh <= 0) {
        return;
      }
      const s = Math.max(
        vw / WINTERHEIM_REVELATION_ART.width,
        vh / WINTERHEIM_REVELATION_ART.height,
      );
      setPlane({
        width: WINTERHEIM_REVELATION_ART.width * s,
        height: WINTERHEIM_REVELATION_ART.height * s,
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return plane;
}

function getSpeakerLabel(line: StoryLine): string | null {
  if (line.speaker === 'narrator') {
    return null;
  }
  if (line.speaker === 'player') {
    return 'Du';
  }
  return line.speakerName ?? null;
}

/**
 * Full-viewport presentation for winterheim-revelation only.
 * Step/completion remain owned by advanceStorySequence via onAdvance.
 */
export function WinterheimRevelationPresentation({
  line,
  lineIndex,
  onAdvance,
  onImageError,
}: WinterheimRevelationPresentationProps) {
  const reducedMotion = usePrefersReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const plane = useCoverPlaneSize(viewportRef);
  const phase = getWinterheimRevelationPhase(lineIndex);
  const speakerLabel = getSpeakerLabel(line);

  useEffect(() => {
    continueRef.current?.focus();
  }, [lineIndex]);

  return (
    <div
      className={[
        'winterheim-revelation',
        `winterheim-revelation--phase-${phase}`,
        reducedMotion ? 'winterheim-revelation--reduced-motion' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      role="dialog"
      aria-modal="true"
      aria-label="Gedanken"
    >
      <div ref={viewportRef} className="winterheim-revelation__viewport">
        <div className="winterheim-revelation__center">
          <div
            className="winterheim-revelation__camera"
            style={{
              width: `${plane.width}px`,
              height: `${plane.height}px`,
            }}
          >
            <img
              className="winterheim-revelation__art"
              src={WINTERHEIM_REVELATION_IMAGE_SRC}
              alt=""
              draggable={false}
              onError={onImageError}
            />

            <div className="winterheim-revelation__glows" aria-hidden="true">
              {WINTERHEIM_REVELATION_GLOWS.map((glow) => (
                <span
                  key={glow.id}
                  className={`winterheim-revelation__glow winterheim-revelation__glow--${glow.kind}`}
                  style={{
                    left: `${glow.x}%`,
                    top: `${glow.y}%`,
                    width: `${glow.size}%`,
                    opacity: glow.opacity,
                    animationDuration: `${glow.duration}s`,
                    animationDelay: `${glow.delay}s`,
                  }}
                />
              ))}
            </div>

            <div
              className="winterheim-revelation__clock-halo"
              aria-hidden="true"
              style={{
                left: `${WINTERHEIM_REVELATION_CLOCK.x}%`,
                top: `${WINTERHEIM_REVELATION_CLOCK.y}%`,
                width: `${WINTERHEIM_REVELATION_CLOCK.size}%`,
              }}
            />

            <div
              className="winterheim-revelation__navy-wash"
              aria-hidden="true"
            />
          </div>
        </div>

        {!reducedMotion ? (
          <div className="winterheim-revelation__snow" aria-hidden="true">
            <SceneSnowfall intensity="scene" />
          </div>
        ) : null}
      </div>

      <div className="winterheim-revelation__ui">
        <div className="winterheim-revelation__gradient" aria-hidden="true" />
        <div className="winterheim-revelation__copy">
          {speakerLabel ? (
            <p className="winterheim-revelation__speaker">{speakerLabel}</p>
          ) : null}
          <p
            className={[
              'winterheim-revelation__text',
              line.speaker === 'narrator'
                ? 'winterheim-revelation__text--narrator'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-live="polite"
          >
            {line.text}
          </p>
          <button
            ref={continueRef}
            type="button"
            className="winterheim-revelation__continue"
            onClick={onAdvance}
          >
            Weiter
          </button>
        </div>
      </div>
    </div>
  );
}
