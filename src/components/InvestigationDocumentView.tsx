import { useState } from 'react';
import { DOCUMENTS } from '../data/documents';
import { INVESTIGATION_DOCUMENTS, type InvestigationDocumentId } from '../data/investigationDocuments';
import { ClockControlSchematic } from './ClockControlSchematic';
import { MaintenanceLog } from './MaintenanceLog';
import '../styles/investigation-documents.css';

const designs = {
  'pickup-confirmation-018': 'receipt',
  'clock-operating-manual-005': 'manual',
  'clock-control-schematic-006': 'plan',
  'post-day-log': 'postal',
  'diploma-sign-order': 'order',
  'confidential-message-copy': 'letter',
  'cafe-evening-records': 'cafe',
  'gym-notes-loans': 'loans',
  'mechanical-event-strip': 'strip',
  'emergency-release-instructions-007': 'insert',
} as const;

const marks = {
  receipt: 'M6 14 24 6 42 14 24 23Z M6 14V34L24 43 42 34V14 M24 23V43 M15 10 33 18V26',
  manual: 'M24 7a17 17 0 1 0 .1 0 M24 11v3 M24 34v3 M11 24h3 M34 24h3 M17 18l7 6 9 -9 M19 4h10 M24 4v3',
  plan: 'M22 9 10 41 M26 9 38 41 M24 2v5 M21 9a3 3 0 1 0 6 0 3 3 0 1 0 -6 0 M6 29Q24 41 42 29 M24 29v9',
  postal: 'M5 11h38v26H5Z M5 11l19 15 19 -15 M5 37l14 -15 M43 37 29 22',
  order: 'M9 5h30v32H9Z M15 11h18 M15 16h18 M15 21h8 M24 30a6 6 0 1 0 12 0 6 6 0 1 0 -12 0 M27 36l-2 8 5 -3 5 3 -2 -8',
  letter: 'M7 43 34 13 M12 36Q10 10 42 4L38 19 29 23 35 23Q28 35 12 36Z M17 30l1 -9',
  cafe: 'M6 19H35Q35 36 24 37H17Q6 36 6 19Z M35 21Q47 19 42 27Q39 31 33 30 M4 40Q22 45 40 40 M15 15C21 10 10 9 16 4 M24 15C30 10 19 9 25 4',
  loans: 'M4 20v8 M8 14v20h5V14Z M35 14v20h5V14Z M13 22h22v4H13Z M44 20v8',
  strip: 'M4 24h8V11h6v26h6V18h6v12h6v-6h8',
  insert: 'M24 5 44 41H4Z M24 17v12 M23 34h2v1h-2Z',
};

type Design = keyof typeof marks;

function Letterhead({ design, seal = false }: { design: Design; seal?: boolean }) {
  return (
    <svg className="record-mark" viewBox={seal ? '0 0 48 48' : '-80 -4 208 56'} fill="none" stroke="currentColor" aria-hidden="true">
      {!seal && [1, -1].map((side) => (
        <g key={side} transform={`translate(24 24) scale(${side} 1)`}>
          <path d="M31 0H98 M38 -4H76 M38 4H76 M82 0l6 -4 6 4 -6 4Z" />
          <circle cx="102" r="1.5" />
        </g>
      ))}
      <path d={marks[design]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FoldoutPlan() {
  const [large, setLarge] = useState(false);
  return (
    <div className="record-plan">
      <button type="button" onClick={() => setLarge(!large)}>
        {large ? 'Gesamtansicht' : 'Plan vergrößern'}
      </button>
      <div className="record-plan__viewport" tabIndex={0} data-large={large}>
        <ClockControlSchematic />
      </div>
    </div>
  );
}

function Entry({ text, design }: { text: string; design: Design }) {
  const split = text.indexOf('\n');
  if (design === 'insert' && split > 0) {
    const [heading, ...lines] = text.split('\n');
    return (
      <div className="release-rules">
        <strong>{heading}</strong>
        {lines.map((line) => {
          const rule = /^• ([A-D]): (.+)$/.exec(line);
          return rule ? (
            <div className="release-rule" key={line}>
              <b>{rule[1]}</b><span>{rule[2]}</span>
            </div>
          ) : <div key={line}>{line}</div>;
        })}
      </div>
    );
  }
  if (design === 'receipt') {
    return text.split('\n').map((line, i) => <div key={i}>{line}</div>);
  }
  if (split > 0 && (design === 'manual' || design === 'plan' || (design !== 'strip' && /^\d\d:\d\d/.test(text)))) {
    return <><strong>{text.slice(0, split)}</strong>{text.slice(split)}</>;
  }
  return text;
}

export function InvestigationDocumentView({ documentId }: { documentId: InvestigationDocumentId }) {
  if (documentId === 'maintenance-log') return <MaintenanceLog />;

  const meta = INVESTIGATION_DOCUMENTS[documentId];
  const document = DOCUMENTS[meta.documentId];
  const design = designs[documentId];
  return (
    <article className={`record record--${design}`}>
      <header>
        <Letterhead design={design} />
        <h3>{document.title}</h3>
        <div className="record-source">Quelle: {meta.source}</div>
        {document.clockBasis && <div className="record-source">{document.clockBasis}</div>}
      </header>
      {meta.presentation === 'schematic' && <FoldoutPlan />}
      <div className="record-body">
        {document.body.split('\n\n').map((text, i) => (
          <div className="record-entry" key={i}>
            <Entry text={text} design={design} />
          </div>
        ))}
      </div>
      <footer aria-hidden="true">
        <Letterhead design={design} seal={design === 'letter'} />
      </footer>
    </article>
  );
}
