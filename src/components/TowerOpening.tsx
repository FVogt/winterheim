import { useEffect, useState } from 'react';
import { publicUrl } from '../assets/publicUrl';
import { ChapterTransitionOverlay, CHAPTER_4_TO_5_CONTENT } from './ChapterTransitionOverlay';
import './tower-opening.css';

function Portal() {
  return (
    <svg viewBox="0 0 400 800" className="tower-stone">
      <defs>
        <linearGradient id="stone" x2=".2" y2="1">
          <stop stopColor="#8291af" />
          <stop offset=".14" stopColor="#505e7b" />
          <stop offset="1" stopColor="#27344b" />
        </linearGradient>
        <linearGradient id="snow" x2="0" y2="1">
          <stop stopColor="#e9ecff" />
          <stop offset="1" stopColor="#5c7098" />
        </linearGradient>
        <radialGradient id="lamp">
          <stop stopColor="#ffedac" />
          <stop offset=".24" stopColor="#ff9e38" stopOpacity=".68" />
          <stop offset="1" stopColor="#ff8933" stopOpacity="0" />
        </radialGradient>
        <filter id="granite">
          <feTurbulence type="fractalNoise" baseFrequency=".44" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id="wall" width="160" height="84" patternUnits="userSpaceOnUse">
          <path fill="url(#stone)" d="M1 1h82v40H1zM85 1h74v40H85z" />
          <path fill="url(#stone)" d="M0 43h38v40H0zM40 43h86v40H40zM128 43h32v40h-32z" />
          <rect width="160" height="84" filter="url(#granite)" opacity=".32" />
        </pattern>
        <g id="lantern">
          <circle r="102" fill="url(#lamp)" />
          <path d="M0-51v19m-20 8h40l-5 50h-30z" fill="#ffcf66" stroke="#291b20" strokeWidth="5" />
          <path d="M-26-23 0-48 26-23ZM-18 25h36L0 40Z" fill="#302436" />
          <path d="M-7-21v44M7-21v44" stroke="#8f4e20" strokeWidth="2" />
          <path d="M-25-24Q0-60 25-24Q0-36-25-24" fill="url(#snow)" />
          <circle r="35" fill="url(#lamp)" />
        </g>
      </defs>
      <path fill="#182339" d="M0 0h400v800H0z" />
      <path fill="url(#wall)" d="M0 0h400v660H0z" />
      <path fill="#131e31" stroke="#8895ad" strokeWidth="6" d="M70 655V400a130 130 0 0 1 260 0v255Z" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} transform={`rotate(${(i - 6) * 180 / 13} 200 400)`}
          fill="url(#stone)" stroke="#1b2537" strokeWidth="2" d="M184 268h32l-4 30h-24Z" />
      ))}
      <path d="M69 400Q65 276 200 255Q333 272 331 400Q312 282 200 275Q88 284 69 400" fill="url(#snow)" />
      {[70, 300].map(x => (
        <g key={x}>
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={x} y={400+i*41} width="30" height="39" rx="3" fill="url(#stone)" />
          ))}
          <use href="#lantern" x={x === 70 ? 42 : 358} y="436" />
        </g>
      ))}
      <circle cx="200" cy="163" r="141" fill="url(#lamp)" />
      <path d="M141 220V130Q141 87 200 44Q259 87 259 130V220Z" fill="#ffca72" stroke="#252437" strokeWidth="12" />
      <path d="M200 48V220M143 132H257M143 184H257M141 177L238 80M259 177L162 80" stroke="#673819" strokeWidth="6" />
      <circle cx="200" cy="172" r="73" fill="url(#lamp)" />
      <path d="M123 220H277L266 237H134Z" fill="url(#stone)" />
      <path d="M122 222Q134 201 185 214Q256 197 278 222Z" fill="url(#snow)" />
      <path d="M0 647Q50 618 107 642H293Q334 620 400 640V800H0Z" fill="url(#snow)" />
      {[0,1,2].map(i => (
        <rect key={i} x={85-i*27} y={640+i*15} width={230+i*54} height="16" rx="4" fill="url(#stone)" />
      ))}
      <path d="M0 654Q125 661 169 698Q64 679 0 705M400 645Q350 654 281 698Q365 676 400 690" fill="url(#snow)" />
    </svg>
  );
}

function DoorLeaf({ right = false }: { right?: boolean }) {
  return (
    <div className={right ? 'tower-leaf tower-leaf--right' : 'tower-leaf'}>
      <svg viewBox="0 0 100 340">
        {[96, 263].map(y => (
          <g key={y} transform={`translate(0 ${y})`} stroke="#b37c41" fill="#271c20">
            <path d="M-1-11H26L76 0 26 11H-1Z" />
            <path d="M10 0Q41-40 48-18T31-19M10 0Q41 40 48 18T31 19" fill="none" strokeWidth="4" />
            {[10,26,54].map(x => <circle key={x} cx={x} r="3" fill="#e1ae62" />)}
          </g>
        ))}
        <path d="M74 148 90 170 74 192 58 170Z" stroke="#e0aa55" fill="#3c2220" />
        <circle cx="74" cy="184" r="12" stroke="#d19a4d" strokeWidth="5" fill="none" />
        <circle cx="74" cy="170" r="6" fill="#ffd78d" />
      </svg>
    </div>
  );
}

export function TowerOpening({ onContinue }: { onContinue: () => void }) {
  const [finished, setFinished] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (finished) return;
    const timer = window.setTimeout(() => setFinished(true), 7000);
    return () => window.clearTimeout(timer);
  }, [finished]);

  if (finished) {
    return (
      <div className="tower-ending">
        <ChapterTransitionOverlay content={CHAPTER_4_TO_5_CONTENT} onContinue={onContinue} />
      </div>
    );
  }
  return (
    <div className="tower-opening" role="dialog" aria-modal="true" aria-label="Die Turmtür öffnet sich">
      <img className="tower-village" src={publicUrl('scenes/village-square.png')} alt=""
        onError={() => setFinished(true)} />
      <div className="tower-portal" aria-hidden="true">
        <Portal />
        <div className="tower-door">
          <DoorLeaf />
          <DoorLeaf right />
        </div>
        <div className="tower-light" />
      </div>
      <div className="tower-flakes" aria-hidden="true">
        {Array.from({ length: 68 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 101}%`, top: `${(i * i * 7) % 103}%` }} />
        ))}
      </div>
      <button className="tower-skip" type="button" onClick={() => setFinished(true)}>Überspringen</button>
    </div>
  );
}
