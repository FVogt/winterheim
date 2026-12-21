import { Fragment } from 'react';
import { countFilledTheorySlots, type SuspectTheories } from '../data/suspectTheories';
import './case-overview.css';

type Section = 'evidence' | 'temporal' | 'technical' | 'suspects';

type CaseOverviewProps = {
  title: string;
  documents: number;
  theories: SuspectTheories;
  temporalDone: boolean;
  technicalDone: boolean;
  onOpen: (section: Section) => void;
};

function Gear({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#5b301c" fill="url(#case-copper)">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M-4 -21L-3 -28H3L4 -21Z" />
      ))}
      <circle r="22" />
      <circle r="17" fill="#74442c" stroke="#ffe2a0" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 60})`} d="M-3 -4L-2 -17H2L3 -4Z" />
      ))}
      <circle r="8" />
      <circle r="4" fill="#472e22" />
    </g>
  );
}

export function CaseIllustration({ section }: { section: Section }) {
  return (
    <svg className="case-art" viewBox="0 0 92 90" aria-hidden="true" stroke="#583d24" strokeLinejoin="round">
      {section === 'temporal' && (
        <defs>
          <linearGradient id="watch-brass" x2=".35" y2="1">
            <stop stopColor="#ffedac" /><stop offset=".4" stopColor="#be8639" />
            <stop offset=".7" stopColor="#f9d988" /><stop offset="1" stopColor="#895323" />
          </linearGradient>
        </defs>
      )}
      {section === 'evidence' && (
        <>
          <path d="M7 22L52 9 70 68 25 81Z" fill="#c69e61" />
          <g transform="rotate(-6 40 44)">
            <path d="M17 11H57L68 22V72H17Z" fill="#fdf1cf" />
            <path d="M57 11V22H68Z" fill="#d2af77" />
            <path d="M24 24H46M24 31H57M24 37H56M24 43H41M24 49H55M24 55H51" stroke="#947348" />
            <circle cx="31" cy="61" r="6" fill="#993f2e" />
          </g>
          <path d="M64 54L83 78" strokeWidth="10" strokeLinecap="round" />
          <path d="M64 54L83 78" stroke="#ac6b30" strokeWidth="5" strokeLinecap="round" />
          <circle cx="51" cy="41" r="21" fill="url(#case-brass)" strokeWidth="2" />
          <circle cx="51" cy="41" r="16.5" fill="#98c4bd" fillOpacity=".72" />
          <path d="M39 41Q40 31 51 29" stroke="#fff9df" fill="none" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {section === 'temporal' && (
        <g transform="rotate(12 46 48)">
          <circle cx="46" cy="10" r="8" fill="none" strokeWidth="3" />
          <rect x="39" y="12" width="14" height="9" rx="2" fill="url(#watch-brass)" />
          <circle cx="46" cy="50" r="32" fill="url(#watch-brass)" strokeWidth="2" />
          <circle cx="46" cy="50" r="26" fill="#fff1cd" strokeWidth="2" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 30} 46 50)`} d="M46 26V31" strokeWidth="2" />
          ))}
          <path d="M34 42L46 50 60 36" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="46" cy="50" r="3" fill="#b28b40" />
          <path d="M27 70Q47 87 66 69" stroke="#fff3c2" fill="none" />
        </g>
      )}
      {section === 'technical' && (
        <>
          <defs>
            <linearGradient id="case-copper" x2=".6" y2="1">
              <stop stopColor="#ffde9a" /><stop offset=".45" stopColor="#bf6634" />
              <stop offset=".75" stopColor="#efb275" /><stop offset="1" stopColor="#784225" />
            </linearGradient>
          </defs>
          <Gear x={32} y={53} scale={1.04} />
          <Gear x={67} y={27} scale={.72} />
          <Gear x={71} y={65} scale={.53} />
        </>
      )}
      {section === 'suspects' && [-1, 1].map((side) => (
        <g key={side} transform={`translate(${46 + side * 13} ${43 + side * 6}) rotate(${side * 13})`}>
          <rect x="-23" y="-30" width="46" height="60" rx="1" fill="#fff1d2" />
          <rect x="-19" y="-26" width="38" height="44" fill={side < 0 ? '#aaa794' : '#cda988'} />
          <path d="M-17 17Q-16 7 -6 5L-5 1Q-11 -3 -9 -13C-6 -23 10 -21 9 -10Q10 -3 5 1L6 5Q17 8 17 17Z" fill="#4a3932" />
          <path d="M-13 24H12" stroke="#b09b72" />
        </g>
      ))}
    </svg>
  );
}

function CaseEmblem() {
  return (
    <svg className="case-emblem" viewBox="0 0 240 60" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="case-brass" x2=".35" y2="1">
          <stop stopColor="#ffedac" /><stop offset=".4" stopColor="#be8639" />
          <stop offset=".7" stopColor="#f9d988" /><stop offset="1" stopColor="#895323" />
        </linearGradient>
      </defs>
      {[1, -1].map((side) => (
        <g key={side} transform={`translate(120 32) scale(${side} 1)`} stroke="#80632e">
          <path d="M30 7Q56 8 90 -11M36 13H98M46 17H85" />
          <path d="M40 6q4 -12 12 -15Q51 0 40 6M53 3q4 -13 14 -16Q64 -3 53 3M65 -2q7 -12 16 -14Q77 -8 65 -2M55 3q11 6 22 1Q68 -1 55 3M72 -4q12 4 22 -2Q83 -9 72 -4" fill="#526745" />
          <path d="M104 -10V6M97 -6l14 8M97 2l14 -8M101 -8l3 3 3 -3M101 4l3 -3 3 3" />
        </g>
      ))}
      <path d="M125 36L141 52" stroke="#674522" strokeWidth="8" strokeLinecap="round" />
      <circle cx="115" cy="24" r="19" stroke="#745326" fill="url(#case-brass)" />
      <circle cx="115" cy="24" r="15" stroke="#62421d" fill="#26483e" />
      <path d="M115 11L117 21 126 24 117 26 115 37 113 26 104 24 113 21Z" fill="#f8df98" />
    </svg>
  );
}

export function CaseOverview({ title, documents, theories, temporalDone, technicalDone, onOpen }: CaseOverviewProps) {
  const started = Object.values(theories).filter((theory) => countFilledTheorySlots(theory) > 0).length;
  const sections = [
    { id: 'evidence', label: 'Beweismaterial', text: 'Spuren und Beobachtungen',
      note: documents === 0 ? 'Noch keine Unterlagen' : documents === 1 ? '1 Unterlage' : `${documents} Unterlagen` },
    { id: 'temporal', label: 'Zeitliche Rekonstruktion', text: 'Uhren und Zeitleiste', done: temporalDone },
    { id: 'technical', label: 'Technische Rekonstruktion', text: 'Steuerimpuls und Anzeigen', done: technicalDone },
    { id: 'suspects', label: 'Verdächtige', text: 'Meine Theorien',
      note: started === 0 ? 'Noch keine Theorie' : started === 1 ? '1 Theorie begonnen' : `${started} Theorien begonnen` },
  ] as const;

  return (
    <div className="case-folder">
      <div className="case-sheet">
        <CaseEmblem />
        <h2>Fallakte</h2>
        <p className="case-title">{title}</p>
        <ul className="case-index">
          {sections.map((entry) => (
            <Fragment key={entry.id}>
              {entry.id === 'temporal' ? (
                <li className="case-reconstruction-hint">
                  <p>
                    <strong>Wer konnte zur richtigen Zeit am Turm sein – und was hat dort den Lichtblitz ausgelöst?</strong>
                  </p>
                  <p>
                    Bringe zuerst die Uhrzeiten auf eine gemeinsame Grundlage.
                    Untersuche dann die Anzeigen am Wartungskasten, um die Unfallursache zu belegen.
                  </p>
                </li>
              ) : null}
              <li>
                <button type="button" className={`case-card case-card--${entry.id}`} onClick={() => onOpen(entry.id)}>
                  <CaseIllustration section={entry.id} />
                  <span className="case-copy">
                    <strong>{entry.label}</strong>
                    <span>{entry.text}</span>
                    {'note' in entry && <span className="case-note">{entry.note}</span>}
                    {'done' in entry && entry.done && <span className="case-stamp">Rekonstruiert</span>}
                  </span>
                  <span className="case-tab" aria-hidden="true">›</span>
                </button>
              </li>
            </Fragment>
          ))}
        </ul>
        <div className="case-rule" aria-hidden="true">❄</div>
      </div>
    </div>
  );
}
