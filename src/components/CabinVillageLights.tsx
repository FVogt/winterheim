import { useEffect, useRef, useState } from 'react';

type WindowLight = {
  id: string;
  /** Center X as % of the cabin illustration. */
  x: number;
  /** Center Y as % of the cabin illustration. */
  y: number;
  /** Ellipse radius X in illustration %. */
  rx: number;
  /** Ellipse radius Y in illustration %. */
  ry: number;
  /** Stagger for the one-shot ignite animation. */
  delay: string;
  /** Gentle steady brightness cycle duration (seconds). */
  pulseDuration: number;
};

/**
 * Tiny warm panes aligned to the miniature houses on start-cabin.png.
 * Coordinates are illustration % (same space as hotspots). Crank opening
 * on the wood rim (~y 51–54) is intentionally left clear.
 */
const WINDOW_LIGHTS: readonly WindowLight[] = [
  // Left house — attic + ground windows + side pane
  {
    id: 'left-attic',
    x: 73.5,
    y: 44.9,
    rx: 0.48,
    ry: 0.32,
    delay: '0s',
    pulseDuration: 4.2,
  },
  {
    id: 'left-ground-l',
    x: 72.4,
    y: 47.15,
    rx: 0.44,
    ry: 0.3,
    delay: '0.05s',
    pulseDuration: 5.1,
  },
  {
    id: 'left-ground-r',
    x: 74.7,
    y: 47.15,
    rx: 0.44,
    ry: 0.3,
    delay: '0.1s',
    pulseDuration: 4.6,
  },
  {
    id: 'left-side',
    x: 76.2,
    y: 46.6,
    rx: 0.36,
    ry: 0.26,
    delay: '0.12s',
    pulseDuration: 5.4,
  },
  // Narrow mid house
  {
    id: 'mid-upper',
    x: 81.4,
    y: 45.1,
    rx: 0.4,
    ry: 0.28,
    delay: '0.15s',
    pulseDuration: 4.8,
  },
  {
    id: 'mid-ground',
    x: 80.1,
    y: 46.75,
    rx: 0.42,
    ry: 0.28,
    delay: '0.18s',
    pulseDuration: 5.6,
  },
  // Church tower — high window only (not the arched door)
  {
    id: 'tower-high',
    x: 85.7,
    y: 43.7,
    rx: 0.38,
    ry: 0.32,
    delay: '0.22s',
    pulseDuration: 4.4,
  },
  // Right house — dormer + ground windows
  {
    id: 'right-dormer',
    x: 90.1,
    y: 45.4,
    rx: 0.42,
    ry: 0.28,
    delay: '0.26s',
    pulseDuration: 5.0,
  },
  {
    id: 'right-ground-l',
    x: 91.7,
    y: 47.4,
    rx: 0.44,
    ry: 0.3,
    delay: '0.3s',
    pulseDuration: 4.7,
  },
  {
    id: 'right-ground-r',
    x: 93.7,
    y: 47.4,
    rx: 0.44,
    ry: 0.3,
    delay: '0.34s',
    pulseDuration: 5.3,
  },
];

const IGNITE_MS = 1500;

type CabinVillageLightsProps = {
  /** True while the miniature village is activated (progress flag). */
  active: boolean;
};

/**
 * Presentation-only golden window lights for the Starthütte miniature village.
 * Pointer-events none; does not cover the crank opening on the wood rim.
 */
export function CabinVillageLights({ active }: CabinVillageLightsProps) {
  const wasActiveRef = useRef(active);
  const [ignite, setIgnite] = useState(false);

  useEffect(() => {
    if (active && !wasActiveRef.current) {
      setIgnite(true);
    }
    if (!active) {
      setIgnite(false);
    }
    wasActiveRef.current = active;
  }, [active]);

  useEffect(() => {
    if (!ignite) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setIgnite(false);
    }, IGNITE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [ignite]);

  if (!active) {
    return null;
  }

  const rootClass = [
    'cabin-village-lights',
    ignite ? 'cabin-village-lights--ignite' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      className={rootClass}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cabin-village-window-fill" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity="1" />
          <stop offset="40%" stopColor="#ffd078" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#e89a3a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#c47a28" stopOpacity="0" />
        </radialGradient>
        <filter
          id="cabin-village-window-blur"
          x="-60%"
          y="-60%"
          width="220%"
          height="220%"
        >
          <feGaussianBlur stdDeviation="0.28" />
        </filter>
      </defs>

      {WINDOW_LIGHTS.map((light) => (
        <g
          key={light.id}
          className="cabin-village-lights__window"
          style={{
            animationDelay: light.delay,
            ['--cv-pulse-duration' as string]: `${light.pulseDuration}s`,
          }}
        >
          <ellipse
            className="cabin-village-lights__glow"
            cx={light.x}
            cy={light.y}
            rx={light.rx * 2.1}
            ry={light.ry * 2.3}
            fill="url(#cabin-village-window-fill)"
            filter="url(#cabin-village-window-blur)"
            opacity={0.72}
          />
          <ellipse
            className="cabin-village-lights__pane"
            cx={light.x}
            cy={light.y}
            rx={light.rx}
            ry={light.ry}
            fill="#ffe08a"
            opacity={0.95}
          />
        </g>
      ))}
    </svg>
  );
}
