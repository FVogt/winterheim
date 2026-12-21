import { publicUrl } from '../assets/publicUrl';
import { IntroReadingText } from './IntroReadingText';

const INTRO_TEXT = `Als du langsam die Augen öffnest, hörst du das leise Knistern eines Kamins.

Durch das Fenster siehst du, wie draußen der Schnee fällt. Du befindest dich in einer gemütlichen, weihnachtlich geschmückten Holzhütte.

Doch irgendetwas ist seltsam. Du hast keine Ahnung, wo du bist oder wie du hierhergekommen bist.

Auf dem Tisch neben dir entdeckst du einen Brief. Vielleicht findest du darin eine Erklärung.`;

type IntroScreenProps = {
  onLookAround: () => void;
};

export function IntroScreen({ onLookAround }: IntroScreenProps) {
  return (
    <div className="app-shell app-shell--cinematic">
      <div className="intro-screen" role="main" aria-label="Einführung">
        <div className="intro-screen__backdrop" aria-hidden="true">
          <img
            className="intro-screen__art"
            src={publicUrl('scenes/start-cabin.png')}
            alt=""
            draggable={false}
          />
          <div className="intro-screen__veil" />
        </div>

        <div className="intro-screen__content">
          <div className="intro-screen__panel">
            <h1 className="intro-screen__title">Ankunft</h1>
            <IntroReadingText className="intro-screen__text" text={INTRO_TEXT} />
            <button
              type="button"
              className="title-screen__button title-screen__button--primary"
              onClick={onLookAround}
            >
              Umsehen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
