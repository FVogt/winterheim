import { useEffect, useRef, useState } from 'react';
import { CHARACTERS } from '../data/characters';
import type { CharacterDefinition } from '../data/characters';
import type { SceneCharacterPlacement } from '../data/characterPlacements';
import type { Scene } from '../data/types';
import { CharacterLayer } from './CharacterLayer';

type SceneViewProps = {
  scene: Scene;
  /** Large foreground speaker during an active conversation. */
  dialogueCharacter?: CharacterDefinition | null;
  /** Scene-placed NPC sprites for exploration (hidden during dialogue). */
  explorationPlacements?: SceneCharacterPlacement[];
  interactionDisabled?: boolean;
  onHotspotActivate: (hotspotId: string) => void;
};

type ContentBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const EMPTY_BOX: ContentBox = { left: 0, top: 0, width: 0, height: 0 };
const ACTIVE_FEEDBACK_MS = 450;

function measureContainedImageBox(img: HTMLImageElement): ContentBox {
  const { clientWidth, clientHeight, naturalWidth, naturalHeight } = img;

  if (!clientWidth || !clientHeight || !naturalWidth || !naturalHeight) {
    return EMPTY_BOX;
  }

  const scale = Math.min(clientWidth / naturalWidth, clientHeight / naturalHeight);
  const width = naturalWidth * scale;
  const height = naturalHeight * scale;

  return {
    left: (clientWidth - width) / 2,
    top: (clientHeight - height) / 2,
    width,
    height,
  };
}

/**
 * Renders the illustration with object-fit contain and overlays hotspots and
 * character placements on the actual painted image bounds (accounts for letterboxing).
 */
export function SceneView({
  scene,
  dialogueCharacter = null,
  explorationPlacements = [],
  interactionDisabled = false,
  onHotspotActivate,
}: SceneViewProps) {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const [contentBox, setContentBox] = useState<ContentBox>(EMPTY_BOX);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [debugHotspots, setDebugHotspots] = useState(false);

  useEffect(() => {
    const img = imageRef.current;
    if (!img) {
      return;
    }

    const updateBox = () => {
      setContentBox(measureContainedImageBox(img));
    };

    updateBox();
    img.addEventListener('load', updateBox);

    const observer = new ResizeObserver(updateBox);
    observer.observe(img);

    return () => {
      img.removeEventListener('load', updateBox);
      observer.disconnect();
    };
  }, [scene.illustrationSrc]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'h' && event.key !== 'H') {
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      setDebugHotspots((current) => !current);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleActivate = (hotspotId: string) => {
    if (interactionDisabled) {
      return;
    }

    setActiveHotspotId(hotspotId);
    onHotspotActivate(hotspotId);

    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }

    feedbackTimerRef.current = window.setTimeout(() => {
      setActiveHotspotId(null);
      feedbackTimerRef.current = null;
    }, ACTIVE_FEEDBACK_MS);
  };

  const showExplorationCharacters =
    !dialogueCharacter && explorationPlacements.length > 0;

  return (
    <section className="scene-view" aria-label={scene.name}>
      <img
        ref={imageRef}
        className="scene-view__illustration"
        src={scene.illustrationSrc}
        alt={`Szene: ${scene.name}`}
        draggable={false}
      />

      {contentBox.width > 0 ? (
        <div
          className="scene-view__content-layer"
          style={{
            left: contentBox.left,
            top: contentBox.top,
            width: contentBox.width,
            height: contentBox.height,
          }}
        >
          {showExplorationCharacters
            ? explorationPlacements.map((placement) => {
                const character = CHARACTERS[placement.characterId];
                if (!character) {
                  return null;
                }

                const isActive = activeHotspotId === placement.id;
                const className = [
                  'scene-character',
                  isActive ? 'scene-character--active' : '',
                  debugHotspots ? 'scene-character--debug' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    key={placement.id}
                    type="button"
                    className={className}
                    style={{
                      left: `${placement.x}%`,
                      top: `${placement.y}%`,
                      height: `${placement.heightPercent}%`,
                    }}
                    aria-label={placement.label}
                    disabled={interactionDisabled}
                    onClick={() => handleActivate(placement.id)}
                  >
                    <img
                      className="scene-character__image"
                      src={character.imageSrc}
                      alt=""
                      draggable={false}
                    />
                    {debugHotspots ? (
                      <span className="scene-character__debug-id" aria-hidden="true">
                        {placement.id}
                      </span>
                    ) : null}
                  </button>
                );
              })
            : null}

          <div
            className={
              debugHotspots
                ? 'scene-view__hotspot-layer scene-view__hotspot-layer--debug'
                : 'scene-view__hotspot-layer'
            }
          >
            {scene.hotspots.map((hotspot) => {
              const isActive = activeHotspotId === hotspot.id;
              const className = [
                'scene-hotspot',
                isActive ? 'scene-hotspot--active' : '',
                debugHotspots ? 'scene-hotspot--debug' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={hotspot.id}
                  type="button"
                  className={className}
                  style={{
                    left: `${hotspot.rect.x}%`,
                    top: `${hotspot.rect.y}%`,
                    width: `${hotspot.rect.width}%`,
                    height: `${hotspot.rect.height}%`,
                  }}
                  aria-label={hotspot.label}
                  disabled={interactionDisabled}
                  onClick={() => handleActivate(hotspot.id)}
                >
                  {debugHotspots ? (
                    <span className="scene-hotspot__debug-id" aria-hidden="true">
                      {hotspot.id}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {dialogueCharacter ? (
            <div className="scene-view__dialogue-character">
              <CharacterLayer character={dialogueCharacter} />
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
