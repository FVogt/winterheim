export function ClockControlSchematic() {
  return (
    <svg
      className="document-overlay__schematic"
      viewBox="0 0 320 360"
      role="img"
      aria-label="Steuerwege der Weihnachtsuhr"
    >
      <rect
        x="8"
        y="8"
        width="304"
        height="344"
        rx="12"
        fill="#f4e6c8"
        stroke="#a88440"
      />

      <text
        x="160"
        y="32"
        textAnchor="middle"
        fill="#5a3a1e"
        fontSize="13"
        fontFamily="Palatino Linotype, Book Antiqua, Georgia, serif"
        fontWeight="700"
      >
        Steuerwege der Weihnachtsuhr
      </text>

      <rect x="18" y="48" width="84" height="36" rx="8" fill="#efe0bc" stroke="#8b6914" />
      <text x="60" y="63" textAnchor="middle" fill="#3b2a1a" fontSize="11">
        Innen
      </text>
      <text x="60" y="77" textAnchor="middle" fill="#7a5a34" fontSize="10">
        manuell
      </text>

      <rect x="118" y="48" width="84" height="36" rx="8" fill="#efe0bc" stroke="#8b6914" />
      <text x="160" y="63" textAnchor="middle" fill="#3b2a1a" fontSize="11">
        Außen
      </text>
      <text x="160" y="77" textAnchor="middle" fill="#7a5a34" fontSize="10">
        manuell
      </text>

      <rect x="218" y="48" width="84" height="36" rx="8" fill="#efe0bc" stroke="#8b6914" />
      <text x="260" y="63" textAnchor="middle" fill="#3b2a1a" fontSize="11">
        Automatik
      </text>
      <text x="260" y="77" textAnchor="middle" fill="#7a5a34" fontSize="10">
        Zeitsteuerung
      </text>

      {/* Inner + Outer → H */}
      <line x1="60" y1="84" x2="60" y2="118" stroke="#8b6914" strokeWidth="2" />
      <line x1="160" y1="84" x2="160" y2="118" stroke="#8b6914" strokeWidth="2" />
      <line x1="60" y1="118" x2="160" y2="118" stroke="#8b6914" strokeWidth="2" />
      <line x1="110" y1="118" x2="110" y2="138" stroke="#8b6914" strokeWidth="2" />

      <rect x="56" y="138" width="108" height="28" rx="8" fill="#e8d4a0" stroke="#8b6914" />
      <text x="110" y="156" textAnchor="middle" fill="#3b2a1a" fontSize="12" fontWeight="700">
        H · Handimpuls
      </text>

      {/* Outer + Automatic → K */}
      <line x1="160" y1="84" x2="160" y2="108" stroke="#8b6914" strokeWidth="2" />
      <line x1="260" y1="84" x2="260" y2="168" stroke="#8b6914" strokeWidth="2" />
      <line x1="160" y1="168" x2="260" y2="168" stroke="#8b6914" strokeWidth="2" />
      <line x1="210" y1="168" x2="210" y2="188" stroke="#8b6914" strokeWidth="2" />

      <rect x="156" y="188" width="108" height="28" rx="8" fill="#e8d4a0" stroke="#8b6914" />
      <text x="210" y="206" textAnchor="middle" fill="#3b2a1a" fontSize="12" fontWeight="700">
        K · Hauptkanal
      </text>

      {/* All impulses → common safety check */}
      <line x1="110" y1="166" x2="110" y2="236" stroke="#8b6914" strokeWidth="2" />
      <line x1="210" y1="216" x2="210" y2="236" stroke="#8b6914" strokeWidth="2" />
      <line x1="110" y1="236" x2="210" y2="236" stroke="#8b6914" strokeWidth="2" />
      <line x1="160" y1="236" x2="160" y2="250" stroke="#8b6914" strokeWidth="2" />

      <rect x="64" y="250" width="192" height="36" rx="8" fill="#efe0bc" stroke="#8b6914" />
      <text x="160" y="265" textAnchor="middle" fill="#3b2a1a" fontSize="11" fontWeight="700">
        Prüffeder / Sicherheitsprüfung
      </text>
      <text x="160" y="279" textAnchor="middle" fill="#7a5a34" fontSize="10">
        gemeinsam für alle Impulse
      </text>

      <line x1="160" y1="286" x2="160" y2="300" stroke="#8b6914" strokeWidth="2" />

      <rect x="96" y="300" width="128" height="28" rx="8" fill="#e8d4a0" stroke="#8b6914" />
      <text x="160" y="318" textAnchor="middle" fill="#3b2a1a" fontSize="12" fontWeight="700">
        Hauptuhrwerk
      </text>

      <text x="24" y="344" fill="#7a5a34" fontSize="10">
        Legende maßgeblich · L und S siehe Text
      </text>
    </svg>
  );
}
