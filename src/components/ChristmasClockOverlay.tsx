import { getItemDefinition, type ItemId } from '../data/items';
import {
  getChristmasClockProgressLabel,
  MEMORY_ENGRAVINGS,
  MEMORY_SOCKET_LABELS,
  MEMORY_SOCKET_LAYOUT,
  MEMORY_SOCKET_ORDER,
  MEMORY_SOCKET_SHORT_LABELS,
  type InstalledMemories,
  type MemorySocketId,
} from '../data/christmasClock';
import { InventoryBar } from './InventoryBar';
import { ItemIcon } from './ItemIcon';

type ChristmasClockOverlayProps = {
  installedMemories: InstalledMemories;
  inventory: ItemId[];
  selectedItemId: ItemId | null;
  feedback: string | null;
  /** Rhythm action available after memory-socket completion dialogue (E2.2). */
  rhythmMechanismAvailable: boolean;
  /** Start-time action after fifth-socket revelation, before midnight (E5). */
  startTimeAvailable: boolean;
  /** Live central clock display for the mechanism face. */
  clockTime: string;
  /** Socket V caption after revelation: Zukunft. */
  socketVCaption: string;
  socketVLabel: string;
  onClose: () => void;
  onToggleInventoryItem: (itemId: ItemId) => void;
  onSocketActivate: (socketId: MemorySocketId) => void;
  onInspectRhythmMechanism: () => void;
  onStartTime: () => void;
};

function SocketButton({
  socketId,
  installedMemories,
  socketVLabel,
  socketVCaption,
  onActivate,
}: {
  socketId: MemorySocketId;
  installedMemories: InstalledMemories;
  socketVLabel: string;
  socketVCaption: string;
  onActivate: () => void;
}) {
  const layout = MEMORY_SOCKET_LAYOUT[socketId];
  const itemId =
    socketId === 'V' ? undefined : installedMemories[socketId];
  const occupied = Boolean(itemId);
  const item = itemId ? getItemDefinition(itemId) : undefined;
  const shortLabel = MEMORY_SOCKET_SHORT_LABELS[socketId];
  const fullLabel = socketId === 'V' ? socketVLabel : MEMORY_SOCKET_LABELS[socketId];
  const isFutureLabel = socketId === 'V' && socketVCaption === 'Zukunft';

  return (
    <button
      type="button"
      className={[
        'christmas-clock-overlay__socket',
        occupied ? 'christmas-clock-overlay__socket--occupied' : '',
        socketId === 'V' && !isFutureLabel
          ? 'christmas-clock-overlay__socket--unknown'
          : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ left: `${layout.x}%`, top: `${layout.y}%` }}
      aria-label={fullLabel}
      onClick={onActivate}
    >
      <span className="christmas-clock-overlay__socket-ring" aria-hidden="true" />
      {occupied && item ? (
        <ItemIcon
          itemId={item.id}
          iconSrc={item.iconSrc}
          className="christmas-clock-overlay__socket-icon"
        />
      ) : (
        <span className="christmas-clock-overlay__socket-empty" aria-hidden="true" />
      )}
      <span className="christmas-clock-overlay__socket-num">{shortLabel}</span>
      <span className="christmas-clock-overlay__socket-caption">
        {socketId === 'V'
          ? socketVCaption
          : MEMORY_SOCKET_LABELS[socketId].replace(/^[IVX]+\s·\s/, '')}
      </span>
    </button>
  );
}

export function ChristmasClockOverlay({
  installedMemories,
  inventory,
  selectedItemId,
  feedback,
  rhythmMechanismAvailable,
  startTimeAvailable,
  clockTime,
  socketVCaption,
  socketVLabel,
  onClose,
  onToggleInventoryItem,
  onSocketActivate,
  onInspectRhythmMechanism,
  onStartTime,
}: ChristmasClockOverlayProps) {
  const progressLabel = getChristmasClockProgressLabel(installedMemories);
  const selectedItem = selectedItemId
    ? getItemDefinition(selectedItemId)
    : undefined;

  return (
    <div
      className="overlay christmas-clock-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Die Weihnachtsuhr"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel christmas-clock-overlay__panel">
        <div className="overlay__header">
          <h2 className="overlay__title">Die Weihnachtsuhr</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="christmas-clock-overlay__scroll">
          <p className="christmas-clock-overlay__progress" aria-live="polite">
            {progressLabel}
          </p>

          <div
            className="christmas-clock-overlay__mechanism"
            aria-label="Messingmechanismus mit fünf Fassungen"
          >
            <svg
              className="christmas-clock-overlay__art"
              viewBox="0 0 320 320"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="christmas-clock-brass" x2="70%" y2="100%">
                  <stop offset="0%" stopColor="#795028" />
                  <stop offset="25%" stopColor="#eed19a" />
                  <stop offset="52%" stopColor="#956638" />
                  <stop offset="76%" stopColor="#bf965f" />
                  <stop offset="100%" stopColor="#593b26" />
                </linearGradient>
                <radialGradient id="christmas-clock-enamel" cx="40%" cy="30%" r="76%">
                  <stop offset="0%" stopColor="#253d47" />
                  <stop offset="100%" stopColor="#0d181e" />
                </radialGradient>
              </defs>
              <circle cx="160" cy="160" r="151" fill="#36261c" stroke="#58402d" strokeWidth="2" />
              <circle cx="160" cy="160" r="145" fill="url(#christmas-clock-brass)" />
              <circle cx="160" cy="160" r="138" fill="#433024" stroke="#f6dda6" strokeOpacity=".65" />
              <circle cx="160" cy="160" r="134" fill="url(#christmas-clock-enamel)" stroke="#130f0c" strokeWidth="3" />
              <circle cx="160" cy="160" r="123" fill="none" stroke="#be955f" strokeOpacity=".28" />
              <circle cx="160" cy="160" r="114" fill="none" stroke="#be955f" strokeOpacity=".42" />
              {Array.from({ length: 60 }, (_, minute) => (
                <path
                  key={minute}
                  d={minute % 5 === 0 ? 'M160 28v8' : 'M160 29v4'}
                  transform={`rotate(${minute * 6} 160 160)`}
                  stroke={minute % 5 === 0 ? '#e7c68e' : '#9a7952'}
                  strokeWidth={minute % 5 === 0 ? 1.6 : 1}
                />
              ))}
              <circle cx="160" cy="160" r="80" fill="none" stroke="#be955f" strokeOpacity=".24" strokeDasharray="2 6" />
              <circle cx="160" cy="160" r="56" fill="url(#christmas-clock-brass)" stroke="#0a131a" strokeWidth="3" />
              <circle cx="160" cy="160" r="49" fill="#101c24" stroke="#efcc91" strokeOpacity=".65" />
              <text
                x="160"
                y="154"
                textAnchor="middle"
                className="christmas-clock-overlay__clock-time"
              >
                {clockTime}
              </text>
              <text
                x="160"
                y="176"
                textAnchor="middle"
                className="christmas-clock-overlay__clock-sub"
              >
                Weihnachtsuhr
              </text>
            </svg>

            {MEMORY_SOCKET_ORDER.map((socketId) => (
              <SocketButton
                key={socketId}
                socketId={socketId}
                installedMemories={installedMemories}
                socketVLabel={socketVLabel}
                socketVCaption={socketVCaption}
                onActivate={() => onSocketActivate(socketId)}
              />
            ))}
          </div>

          {rhythmMechanismAvailable ? (
            <button
              type="button"
              className="overlay__primary christmas-clock-overlay__rhythm"
              onClick={onInspectRhythmMechanism}
            >
              Taktwerk untersuchen
            </button>
          ) : null}

          {startTimeAvailable ? (
            <button
              type="button"
              className="overlay__primary christmas-clock-overlay__rhythm"
              onClick={onStartTime}
            >
              Die Zeit weiterlaufen lassen
            </button>
          ) : null}

          <p className="christmas-clock-overlay__hint">
            {selectedItem
              ? `${selectedItem.name} ausgewählt — tippe auf die passende Fassung.`
              : 'Wähle ein Erinnerungsstück im Inventar und tippe auf eine Fassung.'}
          </p>

          {feedback ? (
            <p
              className="christmas-clock-overlay__feedback"
              aria-live="polite"
            >
              {feedback}
            </p>
          ) : null}

          <div className="christmas-clock-overlay__inventory">
            <InventoryBar
              itemIds={inventory}
              selectedItemId={selectedItemId}
              onToggleItem={onToggleInventoryItem}
            />
          </div>

          <ul className="christmas-clock-overlay__legend">
            {(['I', 'II', 'III', 'IV'] as const).map((socketId) => {
              const occupied = Boolean(installedMemories[socketId]);
              if (!occupied) {
                return null;
              }
              const engraving = MEMORY_ENGRAVINGS[socketId];
              return (
                <li key={socketId}>
                  <strong>{engraving.caption}</strong>
                  <span>„{engraving.line}“</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
