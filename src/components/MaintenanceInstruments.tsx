import { useId } from 'react';

function BrassGear() {
  return (
    <g fill="url(#cabinet-brass)" stroke="#4a301b" strokeWidth=".8">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d="M-3 -18L-2 -23H2L3 -18Z" />
      ))}
      <circle r="19" />
      <circle r="14" fill="#16292a" stroke="#f1ca83" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 60})`} d="M-2 -14H2L3 -3H-3Z" />
      ))}
      <circle r="6" />
      <circle r="2.5" fill="#473225" />
    </g>
  );
}

export function ClosedCoverArt() {
  return (
    <svg className="maintenance-box-overlay__cover-art" viewBox="0 0 280 300" aria-hidden="true">
      <defs>
        <linearGradient id="cabinet-brass" x2=".28" y2="1">
          <stop stopColor="#75401b" /><stop offset=".18" stopColor="#e9b766" />
          <stop offset=".32" stopColor="#ffe4a0" /><stop offset=".55" stopColor="#bd813e" />
          <stop offset=".85" stopColor="#e1af65" /><stop offset="1" stopColor="#72421f" />
        </linearGradient>
        <linearGradient id="cabinet-steel" x2=".9" y2="1">
          <stop stopColor="#192627" /><stop offset=".3" stopColor="#47605b" />
          <stop offset=".65" stopColor="#263c3a" /><stop offset="1" stopColor="#101e21" />
        </linearGradient>
        <pattern id="cabinet-grain" width="9" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 1h9M3 3h4" stroke="#f5d69c" strokeOpacity=".09" strokeWidth=".55" />
        </pattern>
      </defs>
      <rect x="5" y="5" width="270" height="290" rx="13" fill="#101819" stroke="url(#cabinet-brass)" strokeWidth="5" />
      <rect x="14" y="14" width="252" height="272" rx="9" fill="url(#cabinet-steel)" stroke="#0a1413" strokeWidth="4" />
      <rect x="15" y="15" width="250" height="270" rx="8" fill="url(#cabinet-grain)" stroke="#bb965a" />
      <path d="M55 25H225Q225 55 255 55V245Q225 245 225 275H55Q55 245 25 245V55Q55 55 55 25Z"
        fill="none" stroke="#bc995d" strokeWidth="1.3" />
      {[35, 245, 140].map((x) => [35, 265].map((y) => (
        <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
          <circle cy="1" r="11" fill="#0f1717" />
          <circle r="9" fill="url(#cabinet-brass)" stroke="#e9ca8a" />
          <path d="M-6 0H6" stroke="#39281a" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )))}
      {[77, 188].map((y) => (
        <g key={y} transform={`translate(4 ${y})`}>
          <rect y="6" width="30" height="22" rx="3" fill="url(#cabinet-brass)" stroke="#563215" />
          <rect width="14" height="34" rx="3" fill="url(#cabinet-brass)" stroke="#523318" />
          <path d="M0 7h14M0 27h14" stroke="#68421d" />
          <circle cx="23" cy="17" r="3" fill="#493522" />
        </g>
      ))}
      <g transform="translate(140 82)">
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`} fill="none" stroke="#d2ac70">
            <path d="M30 6H84M38 11H71M30 0Q52 -2 73 -18M34 -1l9 -12M45 -4l10 -14M55 -8l12 -13M52 -6l20 -1M42 -3l18 2" />
            <path d="M89 -9v14M83 -6l12 8M95 -6L83 2" />
          </g>
        ))}
        <circle r="27" stroke="#c2a16b" fill="#182828" />
        <BrassGear />
      </g>
      <rect x="39" y="127" width="202" height="51" rx="6" fill="#101917" />
      <rect x="40" y="124" width="200" height="50" rx="6" fill="url(#cabinet-brass)" stroke="#ffe0a2" />
      <rect x="45" y="129" width="190" height="40" rx="3" fill="none" stroke="#744713" />
      <circle cx="54" cy="149" r="2.8" fill="#482e19" />
      <circle cx="226" cy="149" r="2.8" fill="#482e19" />
      <text x="141" y="156" textAnchor="middle" fill="#3c2718" fontFamily="Georgia, serif"
        fontWeight="bold" fontSize="19" letterSpacing="2.5">WARTUNG</text>
      {[196, 209, 222, 235].map((y) => (
        <g key={y} transform={`translate(65 ${y})`}>
          <rect width="150" height="7" rx="3.5" fill="#0d181b" stroke="#697970" />
          <path d="M3 0H147" stroke="#927851" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export function InstrumentDial({ state }: { state: string }) {
  const id = useId();
  const angle = state === 'Neutral' ? -40 : state === 'Ausgelöst' ? 55 : 18;
  return (
    <svg className="maintenance-box-overlay__dial" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".45" y2="1">
          <stop stopColor="#91592c" /><stop offset=".3" stopColor="#ffe7a7" />
          <stop offset=".6" stopColor="#9b602a" /><stop offset=".88" stopColor="#edc780" />
          <stop offset="1" stopColor="#784621" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="38" fill={`url(#${id})`} stroke="#120e0b" strokeWidth="2" />
      <circle cx="40" cy="40" r="32" fill="#f2e2bc" stroke="#56391d" strokeWidth="2" />
      <path d="M17 49A25 25 0 1 1 63 49" stroke="#967a4e" fill="none" />
      {Array.from({ length: 21 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 11 - 110} 40 40)`} d={i % 5 ? 'M40 12v4' : 'M40 12v9'}
          stroke="#45301c" strokeWidth={i % 5 ? 1 : 2.5} />
      ))}
      <path d="M29 56H51M33 59H47" stroke="#aa8a54" />
      <path d="M40 14L43 48H37Z" transform={`rotate(${angle} 40 40)`} fill="#952b1f" stroke="#542018" />
      <circle cx="40" cy="40" r="5" fill={`url(#${id})`} stroke="#4c3019" />
      <path d="M13 30Q25 4 54 14Q32 17 21 47Z" fill="#fff" opacity=".32" />
    </svg>
  );
}
