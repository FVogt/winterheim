import { DOCUMENTS } from '../data/documents';
import { INVESTIGATION_DOCUMENTS } from '../data/investigationDocuments';
import '../styles/maintenance-log.css';

function WorkshopSeal() {
  return (
    <svg className="log-seal" viewBox="-110 -24 220 48" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M25 0H98 M29 4H68 M36 -4H68 M75 0l6 -3 6 3 -6 3Z" />
            <path d="M29 0Q41 -3 45 -14Q34 -14 29 0 M39 -5Q49 -14 58 -10Q54 -5 39 -5 M33 4Q43 15 53 11Q46 4 33 4" />
            <circle cx="102" r="1.5" />
          </g>
        ))}
        <circle r="20" strokeWidth=".6" />
        <circle r="14" strokeWidth="3" />
        <circle r="10" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0 -14V-18" strokeWidth="4" transform={`rotate(${i * 30})`} />
        ))}
        <path d="M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z" fill="currentColor" />
      </g>
    </svg>
  );
}

export function MaintenanceLog() {
  const log = DOCUMENTS['maintenance-log'];
  const { source } = INVESTIGATION_DOCUMENTS['maintenance-log'];
  return (
    <article className="maintenance-log">
      <div className="log-page">
        <WorkshopSeal />
        <h3>{log.title}</h3>
        <div className="log-imprint">
          <div>Quelle: {source}</div>
          <div>{log.clockBasis}</div>
        </div>
        <div className="log-entries">
          {log.body.split('\n\n').map((entry) => {
            const time = entry.match(/^\d{2}:\d{2}/)?.[0];
            return (
              <p key={entry}>
                {time && <span className="log-time">{time}</span>}
                {entry.slice(time?.length ?? 0)}
              </p>
            );
          })}
        </div>
        <div className="log-end" aria-hidden="true">◆</div>
      </div>
    </article>
  );
}
