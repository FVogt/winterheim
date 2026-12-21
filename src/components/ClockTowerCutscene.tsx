import { SNOW_GLOBE_IMAGE_SRC } from '../data/items';
import { VillageCinematic } from './VillageCinematic';
import './clock-tower-cutscene.css';

export type ClockTowerCutsceneId =
  | 'clock-tower-reunion'
  | 'midnight-restoration'
  | 'clock-tower-farewell'
  | 'winterheim-departure';

export function ClockTowerCutscene({
  sequenceId,
  globeFocused,
  showVillage,
}: {
  sequenceId: ClockTowerCutsceneId;
  globeFocused: boolean;
  showVillage: boolean;
}) {
  return (
    <div
      className={`clock-tower-cutscene clock-tower-cutscene--${sequenceId}`}
      aria-hidden="true"
    >
      {sequenceId === 'midnight-restoration' ? (
        <div className="clock-tower-cutscene__mechanism">
          <div className="clock-tower-cutscene__pulse" />
          <span className="clock-tower-cutscene__midnight">00:00</span>
        </div>
      ) : null}
      {showVillage ? <VillageCinematic midnight /> : null}
      {globeFocused ? (
        <div className="clock-tower-cutscene__globe">
          <img src={SNOW_GLOBE_IMAGE_SRC} alt="" draggable={false} />
        </div>
      ) : null}
    </div>
  );
}
