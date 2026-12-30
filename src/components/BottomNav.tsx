type NavItem = {
  id: string;
  label: string;
  enabled: boolean;
  icon?: 'lightbulb' | 'map' | 'notes' | 'inventory';
};

type BottomNavProps = {
  mapUnlocked?: boolean;
  journalUnlocked?: boolean;
  inventoryUnlocked?: boolean;
  showChestCode?: boolean;
  onOpenHelp?: () => void;
  onOpenMap?: () => void;
  onOpenJournal?: () => void;
  onOpenInventory?: () => void;
  helpActive?: boolean;
  mapActive?: boolean;
  journalActive?: boolean;
  inventoryActive?: boolean;
};

function LightbulbIcon() {
  return (
    <svg
      className="bottom-nav__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.8c.6.5 1 1.2 1.1 2V17h4.8v-1.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg
      className="bottom-nav__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 4 L3 6.5 V20 L9 17.5 L15 20 L21 17.5 V4 L15 6.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 4 V17.5 M15 6.5 V20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function NotesIcon() {
  return (
    <svg
      className="bottom-nav__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 3.5 H15 L18.5 7 V20.5 H6 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M15 3.5 V7 H18.5 M8.5 11 H15.5 M8.5 14.5 H15.5 M8.5 18 H13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InventoryIcon() {
  return (
    <svg
      className="bottom-nav__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 8.5 H19 L17.5 19.5 H6.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5 V6.5 A3 3 0 0 1 15 6.5 V8.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BottomNav({
  mapUnlocked = false,
  journalUnlocked = false,
  inventoryUnlocked = true,
  showChestCode = false,
  onOpenHelp,
  onOpenMap,
  onOpenJournal,
  onOpenInventory,
  helpActive = false,
  mapActive = false,
  journalActive = false,
  inventoryActive = false,
}: BottomNavProps) {
  const items: NavItem[] = [
    { id: 'scene', label: 'Szene', enabled: true },
    { id: 'map', label: 'Karte', enabled: mapUnlocked, icon: 'map' },
    {
      id: 'inventory',
      label: 'Inventar',
      enabled: inventoryUnlocked,
      icon: 'inventory',
    },
    { id: 'notes', label: 'Notizen', enabled: journalUnlocked, icon: 'notes' },
    { id: 'help', label: showChestCode ? 'Truhencode' : 'Hilfe', enabled: true, icon: showChestCode ? undefined : 'lightbulb' },
  ];

  return (
    <nav className="bottom-nav" aria-label="Spielnavigation">
      {items.map((item) => {
        const isHelp = item.id === 'help';
        const isMap = item.id === 'map';
        const isNotes = item.id === 'notes';
        const isInventory = item.id === 'inventory';
        const isScene = item.id === 'scene';
        const isActive = isHelp
          ? helpActive
          : isMap
            ? mapActive
            : isNotes
              ? journalActive
              : isInventory
                ? inventoryActive
                : isScene &&
                  !helpActive &&
                  !mapActive &&
                  !journalActive &&
                  !inventoryActive;

        const className = [
          'bottom-nav__item',
          item.enabled && isActive ? 'bottom-nav__item--active' : '',
          !item.enabled ? 'bottom-nav__item--locked' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <button
            key={item.id}
            type="button"
            className={className}
            disabled={!item.enabled}
            aria-current={item.enabled && isScene && isActive ? 'page' : undefined}
            aria-disabled={!item.enabled}
            onClick={
              isHelp
                ? onOpenHelp
                : isMap
                  ? onOpenMap
                  : isNotes
                    ? onOpenJournal
                    : isInventory
                      ? onOpenInventory
                      : undefined
            }
          >
            {item.icon === 'lightbulb' ? <LightbulbIcon /> : null}
            {item.icon === 'map' ? <MapIcon /> : null}
            {item.icon === 'notes' ? <NotesIcon /> : null}
            {item.icon === 'inventory' ? <InventoryIcon /> : null}
            <span className="bottom-nav__label">{item.label}</span>
            {!item.enabled ? (
              <span className="bottom-nav__lock" aria-hidden="true">
                gesperrt
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}
