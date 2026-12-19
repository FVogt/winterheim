import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MutableRefObject,
} from 'react';
import {
  CONTACT_PLATE_CLUE_TEXT,
  CONTACT_PLATE_INSTRUCTIONS,
  CONTACT_PLATE_TILES,
  getRotatedEdges,
  type ContactPlateBoard,
  type ContactPlateCell,
  type ContactPlateEdges,
} from '../data/contactPlatePuzzle';
import {
  CONTACT_PLATE_ILLUSTRATION_SRC,
  CONTACT_PLATE_VIEWER_SRC,
  ContactPlateEdgeGlyph,
  ContactPlateIllustration,
} from './ContactPlateArt';

type ContactPlatePuzzleOverlayProps = {
  board: ContactPlateBoard;
  solved: boolean;
  feedback: string | null;
  onClose: () => void;
  onSwap: (indexA: number, indexB: number) => void;
  onRotate: (index: number, direction: -1 | 1) => void;
  onSubmit: () => void;
  onReadMessage?: (() => void) | null;
  /**
   * DEV presentation replay: increment to restart the same celebration used on
   * a real first solve. Ignored when 0 / unset. Does not touch progression.
   */
  celebrationReplayKey?: number;
};

/** Exact geometry from supplied viewer.webp (1254×1254). */
const VIEWER_SIZE = 1254;
const CELL_BOUNDS = [69, 441, 813, 1185] as const;
const CELL_SIZE = 372;
const CELL_CENTERS = [255, 627, 999] as const;
const ILLUSTRATION_SIZE = 220;
const CONTACT_OFFSET = 146;
const CONTACT_SYMBOL_SIZE = 50;
const SELECTION_INSET = 10;
const PLATE_GLOW_INSET = 22;

const ROTATE_MS = 250;
const SWAP_MS = 320;
/** End of particle phase — settle into permanent solved look. */
export const CONTACT_PLATE_SUCCESS_ANIM_MS = 3000;

type SwapFlight = {
  indexA: number;
  indexB: number;
  contentA: ContactPlateCell;
  contentB: ContactPlateCell;
  angleA: number;
  angleB: number;
  active: boolean;
};

type Point = { x: number; y: number };

type SuccessContact = {
  key: string;
  x: number;
  y: number;
  delayMs: number;
};

type SuccessLink = {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delayMs: number;
  length: number;
};

type SuccessParticle = {
  id: string;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  /** Upward travel in CSS pixels at the reference mobile viewport. */
  risePx: number;
  opacity: number;
  sparkle?: boolean;
};

const CONTACT_DELTAS: ReadonlyArray<{
  dx: number;
  dy: number;
  edgeIndex: 0 | 1 | 2 | 3;
}> = [
  { dx: 0, dy: -CONTACT_OFFSET, edgeIndex: 0 },
  { dx: CONTACT_OFFSET, dy: 0, edgeIndex: 1 },
  { dx: 0, dy: CONTACT_OFFSET, edgeIndex: 2 },
  { dx: -CONTACT_OFFSET, dy: 0, edgeIndex: 3 },
];

/** Twelve internal matching edges on a 3×3 grid (row-major). */
const INTERNAL_EDGE_PAIRS: ReadonlyArray<{
  a: number;
  aEdge: 0 | 1 | 2 | 3;
  b: number;
  bEdge: 0 | 1 | 2 | 3;
}> = [
  { a: 0, aEdge: 1, b: 1, bEdge: 3 },
  { a: 1, aEdge: 1, b: 2, bEdge: 3 },
  { a: 3, aEdge: 1, b: 4, bEdge: 3 },
  { a: 4, aEdge: 1, b: 5, bEdge: 3 },
  { a: 6, aEdge: 1, b: 7, bEdge: 3 },
  { a: 7, aEdge: 1, b: 8, bEdge: 3 },
  { a: 0, aEdge: 2, b: 3, bEdge: 0 },
  { a: 3, aEdge: 2, b: 6, bEdge: 0 },
  { a: 1, aEdge: 2, b: 4, bEdge: 0 },
  { a: 4, aEdge: 2, b: 7, bEdge: 0 },
  { a: 2, aEdge: 2, b: 5, bEdge: 0 },
  { a: 5, aEdge: 2, b: 8, bEdge: 0 },
];

/** Deterministic particles — 24, px rise 50–110, size 6–12. */
const SUCCESS_PARTICLES: readonly SuccessParticle[] = [
  { id: 'p0', x: 16, y: 74, size: 7, delay: 1.52, duration: 1.35, driftX: 14, risePx: 72, opacity: 0.95 },
  { id: 'p1', x: 26, y: 80, size: 9, delay: 1.6, duration: 1.28, driftX: -12, risePx: 88, opacity: 0.88 },
  { id: 'p2', x: 36, y: 70, size: 6, delay: 1.68, duration: 1.4, driftX: 10, risePx: 64, opacity: 0.92, sparkle: true },
  { id: 'p3', x: 46, y: 82, size: 8, delay: 1.55, duration: 1.32, driftX: -6, risePx: 96, opacity: 0.9 },
  { id: 'p4', x: 54, y: 76, size: 11, delay: 1.72, duration: 1.38, driftX: 16, risePx: 78, opacity: 0.85 },
  { id: 'p5', x: 62, y: 84, size: 7, delay: 1.58, duration: 1.25, driftX: -14, risePx: 70, opacity: 0.93 },
  { id: 'p6', x: 72, y: 78, size: 10, delay: 1.78, duration: 1.35, driftX: 8, risePx: 102, opacity: 0.87 },
  { id: 'p7', x: 82, y: 72, size: 6, delay: 1.64, duration: 1.2, driftX: -10, risePx: 58, opacity: 0.95, sparkle: true },
  { id: 'p8', x: 20, y: 60, size: 8, delay: 1.85, duration: 1.3, driftX: 12, risePx: 66, opacity: 0.86 },
  { id: 'p9', x: 40, y: 64, size: 12, delay: 1.92, duration: 1.42, driftX: -9, risePx: 92, opacity: 0.8 },
  { id: 'p10', x: 58, y: 58, size: 6, delay: 1.88, duration: 1.18, driftX: 11, risePx: 54, opacity: 0.94, sparkle: true },
  { id: 'p11', x: 76, y: 66, size: 9, delay: 1.96, duration: 1.34, driftX: -8, risePx: 84, opacity: 0.86 },
  { id: 'p12', x: 32, y: 88, size: 7, delay: 1.5, duration: 1.45, driftX: 5, risePx: 108, opacity: 0.9 },
  { id: 'p13', x: 68, y: 90, size: 10, delay: 1.66, duration: 1.4, driftX: -12, risePx: 100, opacity: 0.82 },
  { id: 'p14', x: 50, y: 54, size: 6, delay: 2.05, duration: 1.15, driftX: 7, risePx: 50, opacity: 0.95, sparkle: true },
  { id: 'p15', x: 12, y: 68, size: 8, delay: 1.74, duration: 1.3, driftX: 15, risePx: 76, opacity: 0.88 },
  { id: 'p16', x: 88, y: 70, size: 7, delay: 1.9, duration: 1.28, driftX: -15, risePx: 80, opacity: 0.9 },
  { id: 'p17', x: 44, y: 92, size: 11, delay: 1.62, duration: 1.48, driftX: -3, risePx: 110, opacity: 0.78 },
  { id: 'p18', x: 70, y: 50, size: 6, delay: 2.1, duration: 1.12, driftX: 9, risePx: 52, opacity: 0.93, sparkle: true },
  { id: 'p19', x: 28, y: 52, size: 8, delay: 2.0, duration: 1.22, driftX: -7, risePx: 60, opacity: 0.87 },
  { id: 'p20', x: 48, y: 68, size: 9, delay: 1.7, duration: 1.36, driftX: 4, risePx: 86, opacity: 0.9 },
  { id: 'p21', x: 64, y: 72, size: 7, delay: 1.82, duration: 1.26, driftX: -11, risePx: 74, opacity: 0.91 },
  { id: 'p22', x: 34, y: 76, size: 10, delay: 1.94, duration: 1.33, driftX: 13, risePx: 90, opacity: 0.84 },
  { id: 'p23', x: 78, y: 86, size: 8, delay: 1.76, duration: 1.37, driftX: -5, risePx: 98, opacity: 0.86, sparkle: true },
];

/**
 * Shared presentation entry for a real first solve and DEV replay.
 * Clears prior timers, remounts FX via generation bump, then runs celebration.
 */
export function scheduleContactPlateCelebration(options: {
  reducedMotion: boolean;
  successTimerRef: MutableRefObject<number | null>;
  setCelebrating: (value: boolean) => void;
  bumpFxGeneration: () => void;
  durationMs?: number;
}): void {
  const {
    reducedMotion,
    successTimerRef,
    setCelebrating,
    bumpFxGeneration,
    durationMs = CONTACT_PLATE_SUCCESS_ANIM_MS,
  } = options;

  if (successTimerRef.current !== null) {
    window.clearTimeout(successTimerRef.current);
    successTimerRef.current = null;
  }

  if (reducedMotion) {
    setCelebrating(false);
    return;
  }

  // Drop celebrating so CSS animations can restart on the next mount.
  setCelebrating(false);
  bumpFxGeneration();

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      setCelebrating(true);
      successTimerRef.current = window.setTimeout(() => {
        successTimerRef.current = null;
        setCelebrating(false);
      }, durationMs);
    });
  });
}

function cellLabel(cell: ContactPlateCell): string {
  return CONTACT_PLATE_TILES[cell.tileId].illustration;
}

function cellOrigin(index: number): { x: number; y: number } {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: CELL_BOUNDS[col]!,
    y: CELL_BOUNDS[row]!,
  };
}

function cellCenter(index: number): Point {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: CELL_CENTERS[col]!,
    y: CELL_CENTERS[row]!,
  };
}

/** CSS % of SVG viewBox so flight paths stay aligned when the board scales. */
function flightStyle(fromIndex: number, toIndex: number): CSSProperties {
  const from = cellCenter(fromIndex);
  const to = cellCenter(toIndex);
  return {
    ['--flight-x0']: `${(from.x / VIEWER_SIZE) * 100}%`,
    ['--flight-y0']: `${(from.y / VIEWER_SIZE) * 100}%`,
    ['--flight-x1']: `${(to.x / VIEWER_SIZE) * 100}%`,
    ['--flight-y1']: `${(to.y / VIEWER_SIZE) * 100}%`,
  } as CSSProperties;
}

/** Clockwise rotation matching CSS `rotate()` / plate visual angles. */
function rotateClockwise(x: number, y: number, deg: number): Point {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return { x: x * c + y * s, y: -x * s + y * c };
}

function contactWorldPos(
  cellIndex: number,
  edgeIndex: 0 | 1 | 2 | 3,
  rotation: number,
): Point {
  const center = cellCenter(cellIndex);
  const delta = CONTACT_DELTAS[edgeIndex]!;
  const local = rotateClockwise(delta.dx, delta.dy, rotation);
  return { x: center.x + local.x, y: center.y + local.y };
}

function buildSuccessContacts(board: ContactPlateBoard): SuccessContact[] {
  const contacts: SuccessContact[] = [];
  let stagger = 0;
  board.forEach((cell, index) => {
    const edges = getRotatedEdges(cell.tileId, cell.rotation);
    CONTACT_DELTAS.forEach(({ edgeIndex }) => {
      if (edges[edgeIndex] === 0) {
        return;
      }
      const pos = contactWorldPos(index, edgeIndex, cell.rotation);
      contacts.push({
        key: `${index}-${edgeIndex}`,
        x: pos.x,
        y: pos.y,
        // Phase 1: 0–600 ms, no initial invisible gap.
        delayMs: Math.min(stagger * 32, 520),
      });
      stagger += 1;
    });
  });
  return contacts;
}

function buildSuccessLinks(board: ContactPlateBoard): SuccessLink[] {
  return INTERNAL_EDGE_PAIRS.map((pair, i) => {
    const cellA = board[pair.a]!;
    const cellB = board[pair.b]!;
    const a = contactWorldPos(pair.a, pair.aEdge, cellA.rotation);
    const b = contactWorldPos(pair.b, pair.bEdge, cellB.rotation);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return {
      key: `link-${pair.a}-${pair.b}`,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      delayMs: 300 + i * 55,
      length: Math.max(24, Math.hypot(dx, dy)),
    };
  });
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

function PlateContacts({
  edges,
  rotation,
}: {
  edges: ContactPlateEdges;
  rotation: number;
}) {
  const half = CONTACT_SYMBOL_SIZE / 2;
  return (
    <>
      {CONTACT_DELTAS.map(({ dx, dy, edgeIndex }) => {
        const edge = edges[edgeIndex]!;
        if (edge === 0) {
          return null;
        }

        return (
          <g
            key={edgeIndex}
            transform={`translate(${dx} ${dy}) rotate(${-rotation})`}
          >
            <g
              transform={`translate(${-half} ${-half}) scale(${CONTACT_SYMBOL_SIZE / 24})`}
            >
              <ContactPlateEdgeGlyph edge={edge} />
            </g>
          </g>
        );
      })}
    </>
  );
}

function PlateContent({
  cell,
  rotation,
  animateRotate = false,
}: {
  cell: ContactPlateCell;
  rotation: number;
  animateRotate?: boolean;
}) {
  const baseEdges = CONTACT_PLATE_TILES[cell.tileId].edges;
  const halfArt = ILLUSTRATION_SIZE / 2;

  return (
    <g
      className={
        animateRotate ? 'contact-plate-overlay__plate-spin--live' : undefined
      }
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: '0px 0px',
      }}
    >
      <image
        href={CONTACT_PLATE_ILLUSTRATION_SRC[cell.tileId]}
        x={-halfArt}
        y={-halfArt}
        width={ILLUSTRATION_SIZE}
        height={ILLUSTRATION_SIZE}
        preserveAspectRatio="xMidYMid meet"
      />
      <PlateContacts edges={baseEdges} rotation={rotation} />
    </g>
  );
}

function FourPointSparkle() {
  return (
    <svg
      className="contact-plate-overlay__sparkle-icon"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path
        d="M8 0.6 9.4 6.6 15.4 8 9.4 9.4 8 15.4 6.6 9.4 0.6 8 6.6 6.6z"
        fill="rgba(255, 236, 170, 0.95)"
      />
    </svg>
  );
}

export function ContactPlatePuzzleOverlay({
  board,
  solved,
  feedback,
  onClose,
  onSwap,
  onRotate,
  onSubmit,
  onReadMessage = null,
  celebrationReplayKey = 0,
}: ContactPlatePuzzleOverlayProps) {
  const reducedMotion = usePrefersReducedMotion();
  const solvedOnMountRef = useRef(solved);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visualAngles, setVisualAngles] = useState<number[]>(() =>
    board.map((cell) => cell.rotation),
  );
  const [swapFlight, setSwapFlight] = useState<SwapFlight | null>(null);
  const [rotateLiveIndex, setRotateLiveIndex] = useState<number | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [fxGeneration, setFxGeneration] = useState(0);

  const swapTimerRef = useRef<number | null>(null);
  const rotateTimerRef = useRef<number | null>(null);
  const successTimerRef = useRef<number | null>(null);
  const swapFlightRef = useRef<SwapFlight | null>(null);
  const lastReplayKeyRef = useRef(0);
  const visualAnglesRef = useRef(visualAngles);
  visualAnglesRef.current = visualAngles;
  swapFlightRef.current = swapFlight;

  const runCelebration = () => {
    scheduleContactPlateCelebration({
      reducedMotion,
      successTimerRef,
      setCelebrating,
      bumpFxGeneration: () => setFxGeneration((current) => current + 1),
    });
  };

  useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
      if (rotateTimerRef.current !== null) {
        window.clearTimeout(rotateTimerRef.current);
      }
      if (successTimerRef.current !== null) {
        window.clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  // Real first solve in this overlay session (not reopen / restore).
  useEffect(() => {
    if (!solved) {
      return;
    }

    setSelectedIndex(null);

    if (solvedOnMountRef.current) {
      return;
    }

    runCelebration();
    // Intentionally only on solved edge; replay uses celebrationReplayKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- shared scheduler
  }, [solved, reducedMotion]);

  // DEV / shared replay of the same presentation.
  useEffect(() => {
    if (!celebrationReplayKey || celebrationReplayKey === lastReplayKeyRef.current) {
      return;
    }
    lastReplayKeyRef.current = celebrationReplayKey;
    if (!solved) {
      return;
    }
    setSelectedIndex(null);
    runCelebration();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- shared scheduler
  }, [celebrationReplayKey, solved, reducedMotion]);

  // Keep display angles congruent with board when not mid-flight / mid-rotate.
  useEffect(() => {
    if (swapFlight || rotateLiveIndex !== null) {
      return;
    }
    setVisualAngles((current) =>
      board.map((cell, index) => {
        const previous = current[index] ?? cell.rotation;
        const delta = ((cell.rotation - previous) % 360 + 360) % 360;
        if (delta === 0) {
          return previous;
        }
        if (delta <= 180) {
          return previous + delta;
        }
        return previous - (360 - delta);
      }),
    );
  }, [board, swapFlight, rotateLiveIndex]);

  const clearSwapTimer = () => {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
  };

  const settleSwapFlight = (flight: SwapFlight) => {
    setVisualAngles((current) => {
      const next = [...current];
      next[flight.indexA] = flight.angleB;
      next[flight.indexB] = flight.angleA;
      return next;
    });
    setSwapFlight(null);
  };

  const handlePlateTap = (index: number) => {
    if (solved) {
      return;
    }

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    const indexA = selectedIndex;
    const indexB = index;
    const contentA = board[indexA]!;
    const contentB = board[indexB]!;

    const angles = [...visualAnglesRef.current];
    if (swapFlightRef.current) {
      const previous = swapFlightRef.current;
      clearSwapTimer();
      angles[previous.indexA] = previous.angleB;
      angles[previous.indexB] = previous.angleA;
      setVisualAngles(angles);
      setSwapFlight(null);
    }

    const angleA = angles[indexA] ?? contentA.rotation;
    const angleB = angles[indexB] ?? contentB.rotation;

    onSwap(indexA, indexB);
    setSelectedIndex(indexB);

    if (reducedMotion) {
      setVisualAngles((current) => {
        const next = [...current];
        next[indexA] = angleB;
        next[indexB] = angleA;
        return next;
      });
      return;
    }

    const flight: SwapFlight = {
      indexA,
      indexB,
      contentA,
      contentB,
      angleA,
      angleB,
      active: false,
    };
    setSwapFlight(flight);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setSwapFlight((current) =>
          current &&
          current.indexA === indexA &&
          current.indexB === indexB
            ? { ...current, active: true }
            : current,
        );
      });
    });

    clearSwapTimer();
    swapTimerRef.current = window.setTimeout(() => {
      swapTimerRef.current = null;
      const latest = swapFlightRef.current;
      if (
        latest &&
        latest.indexA === indexA &&
        latest.indexB === indexB
      ) {
        settleSwapFlight(latest);
      }
    }, SWAP_MS);
  };

  const handleRotate = (direction: -1 | 1) => {
    if (solved || selectedIndex === null) {
      return;
    }

    const index = selectedIndex;
    const fromAngle = visualAnglesRef.current[index] ?? board[index]!.rotation;

    onRotate(index, direction);

    const nextAngle = fromAngle + direction * 90;
    setVisualAngles((current) => {
      const next = [...current];
      next[index] = nextAngle;
      return next;
    });

    if (reducedMotion) {
      setRotateLiveIndex(null);
      return;
    }

    setRotateLiveIndex(index);
    if (rotateTimerRef.current !== null) {
      window.clearTimeout(rotateTimerRef.current);
    }
    rotateTimerRef.current = window.setTimeout(() => {
      rotateTimerRef.current = null;
      setRotateLiveIndex(null);
    }, ROTATE_MS);
  };

  const canRotate = !solved && selectedIndex !== null;
  const hiddenDuringSwap = new Set(
    swapFlight ? [swapFlight.indexA, swapFlight.indexB] : [],
  );
  const showSuccessGlow = solved;
  const successContacts = showSuccessGlow ? buildSuccessContacts(board) : [];
  const successLinks = celebrating ? buildSuccessLinks(board) : [];

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Magischer Bildbetrachter"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'contact-plate-overlay',
          solved ? 'contact-plate-overlay--solved' : '',
          celebrating ? 'contact-plate-overlay--celebrating' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Magischer Bildbetrachter</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="contact-plate-overlay__scroll">
          <p className="contact-plate-overlay__intro">
            {CONTACT_PLATE_INSTRUCTIONS}
          </p>

          <aside
            className="contact-plate-overlay__clues"
            aria-label="Bildreste"
          >
            <p className="contact-plate-overlay__clue-text">
              {CONTACT_PLATE_CLUE_TEXT}
            </p>
            <div
              className="contact-plate-overlay__clue-visual"
              aria-hidden="true"
            >
              <div className="contact-plate-overlay__clue-slot">
                <span className="contact-plate-overlay__clue-slot-label">
                  Oben links
                </span>
                <div className="contact-plate-overlay__clue-plate">
                  <ContactPlateIllustration
                    tileId="A"
                    className="contact-plate-overlay__clue-art"
                  />
                </div>
              </div>
              <div className="contact-plate-overlay__clue-slot">
                <span className="contact-plate-overlay__clue-slot-label">
                  Oben Mitte
                </span>
                <div className="contact-plate-overlay__clue-plate">
                  <ContactPlateIllustration
                    tileId="B"
                    className="contact-plate-overlay__clue-art"
                  />
                </div>
              </div>
              <div className="contact-plate-overlay__clue-slot contact-plate-overlay__clue-slot--unknown">
                <span className="contact-plate-overlay__clue-slot-label">?</span>
              </div>
            </div>
          </aside>

          <div
            className="contact-plate-overlay__viewer"
            aria-label="Bildplatten"
          >
            <div className="contact-plate-overlay__stage">
              <svg
                className="contact-plate-overlay__drawing"
                viewBox={`0 0 ${VIEWER_SIZE} ${VIEWER_SIZE}`}
                role="presentation"
                aria-hidden="true"
              >
                <image
                  href={CONTACT_PLATE_VIEWER_SRC}
                  x={0}
                  y={0}
                  width={VIEWER_SIZE}
                  height={VIEWER_SIZE}
                  preserveAspectRatio="none"
                />

                {board.map((cell, index) => {
                  const center = cellCenter(index);
                  const origin = cellOrigin(index);
                  const isSelected = !solved && selectedIndex === index;
                  const hideContent = hiddenDuringSwap.has(index);
                  const angle = visualAngles[index] ?? cell.rotation;

                  return (
                    <g key={`cell-${index}`}>
                      <rect
                        className={[
                          'contact-plate-overlay__selection',
                          isSelected
                            ? 'contact-plate-overlay__selection--active'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        x={origin.x + SELECTION_INSET}
                        y={origin.y + SELECTION_INSET}
                        width={CELL_SIZE - SELECTION_INSET * 2}
                        height={CELL_SIZE - SELECTION_INSET * 2}
                        rx={14}
                        ry={14}
                      />

                      {!hideContent ? (
                        <g transform={`translate(${center.x} ${center.y})`}>
                          <PlateContent
                            cell={cell}
                            rotation={angle}
                            animateRotate={rotateLiveIndex === index}
                          />
                        </g>
                      ) : null}
                    </g>
                  );
                })}

                {swapFlight ? (
                  <>
                    <g
                      className={[
                        'contact-plate-overlay__flight',
                        swapFlight.active
                          ? 'contact-plate-overlay__flight--active'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={flightStyle(
                        swapFlight.indexA,
                        swapFlight.indexB,
                      )}
                    >
                      <PlateContent
                        cell={swapFlight.contentA}
                        rotation={swapFlight.angleA}
                      />
                    </g>
                    <g
                      className={[
                        'contact-plate-overlay__flight',
                        swapFlight.active
                          ? 'contact-plate-overlay__flight--active'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={flightStyle(
                        swapFlight.indexB,
                        swapFlight.indexA,
                      )}
                    >
                      <PlateContent
                        cell={swapFlight.contentB}
                        rotation={swapFlight.angleB}
                      />
                    </g>
                  </>
                ) : null}

                {showSuccessGlow ? (
                  <g
                    key={`success-fx-${fxGeneration}`}
                    className="contact-plate-overlay__success"
                    pointerEvents="none"
                  >
                    {board.map((_, index) => {
                      const origin = cellOrigin(index);
                      return (
                        <rect
                          key={`plate-glow-${index}`}
                          className="contact-plate-overlay__success-plate"
                          x={origin.x + PLATE_GLOW_INSET}
                          y={origin.y + PLATE_GLOW_INSET}
                          width={CELL_SIZE - PLATE_GLOW_INSET * 2}
                          height={CELL_SIZE - PLATE_GLOW_INSET * 2}
                          rx={16}
                          ry={16}
                        />
                      );
                    })}

                    {successContacts.map((contact) => (
                      <g
                        key={contact.key}
                        transform={`translate(${contact.x} ${contact.y})`}
                      >
                        <g
                          className="contact-plate-overlay__success-contact"
                          style={
                            {
                              ['--success-delay']: `${contact.delayMs}ms`,
                            } as CSSProperties
                          }
                        >
                          <circle
                            className="contact-plate-overlay__success-contact-halo"
                            cx={0}
                            cy={0}
                            r={26}
                          />
                          <circle
                            className="contact-plate-overlay__success-contact-core"
                            cx={0}
                            cy={0}
                            r={14}
                          />
                        </g>
                      </g>
                    ))}

                    {celebrating ? (
                      <>
                        {successLinks.map((link) => (
                          <g
                            key={link.key}
                            className="contact-plate-overlay__success-link"
                            style={
                              {
                                ['--success-delay']: `${link.delayMs}ms`,
                                ['--link-length']: String(link.length),
                              } as CSSProperties
                            }
                          >
                            <line
                              className="contact-plate-overlay__success-link-glow"
                              x1={link.x1}
                              y1={link.y1}
                              x2={link.x2}
                              y2={link.y2}
                            />
                            <line
                              className="contact-plate-overlay__success-link-core"
                              x1={link.x1}
                              y1={link.y1}
                              x2={link.x2}
                              y2={link.y2}
                            />
                          </g>
                        ))}
                        <ellipse
                          className="contact-plate-overlay__success-pulse"
                          cx={CELL_CENTERS[1]}
                          cy={CELL_CENTERS[1]}
                          rx={400}
                          ry={400}
                        />
                      </>
                    ) : null}
                  </g>
                ) : null}
              </svg>

              {celebrating ? (
                <div
                  key={`particles-${fxGeneration}`}
                  className="contact-plate-overlay__particles"
                  aria-hidden="true"
                >
                  {SUCCESS_PARTICLES.map((particle) => (
                    <span
                      key={particle.id}
                      className={[
                        'contact-plate-overlay__particle',
                        particle.sparkle
                          ? 'contact-plate-overlay__particle--sparkle'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={
                        {
                          left: `${particle.x}%`,
                          top: `${particle.y}%`,
                          width: `${particle.size}px`,
                          height: `${particle.size}px`,
                          ['--particle-delay']: `${particle.delay}s`,
                          ['--particle-duration']: `${particle.duration}s`,
                          ['--particle-drift']: `${particle.driftX}px`,
                          ['--particle-rise']: `${particle.risePx}px`,
                          ['--particle-opacity']: String(particle.opacity),
                        } as CSSProperties
                      }
                    >
                      {particle.sparkle ? <FourPointSparkle /> : null}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="contact-plate-overlay__hits" role="grid">
                {board.map((cell, index) => {
                  const origin = cellOrigin(index);
                  const isSelected = !solved && selectedIndex === index;
                  return (
                    <button
                      key={`hit-${index}`}
                      type="button"
                      role="gridcell"
                      className={[
                        'contact-plate-overlay__hit',
                        isSelected
                          ? 'contact-plate-overlay__hit--selected'
                          : '',
                        solved ? 'contact-plate-overlay__hit--solved' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={{
                        left: `${(origin.x / VIEWER_SIZE) * 100}%`,
                        top: `${(origin.y / VIEWER_SIZE) * 100}%`,
                        width: `${(CELL_SIZE / VIEWER_SIZE) * 100}%`,
                        height: `${(CELL_SIZE / VIEWER_SIZE) * 100}%`,
                      }}
                      aria-label={cellLabel(cell)}
                      aria-pressed={isSelected}
                      disabled={solved}
                      onClick={() => handlePlateTap(index)}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {!solved ? (
            <div className="contact-plate-overlay__controls">
              <div className="contact-plate-overlay__rotate-row">
                <button
                  type="button"
                  className="contact-plate-overlay__rotate-btn"
                  disabled={!canRotate}
                  onClick={() => handleRotate(-1)}
                >
                  Nach links drehen
                </button>
                <button
                  type="button"
                  className="contact-plate-overlay__rotate-btn"
                  disabled={!canRotate}
                  onClick={() => handleRotate(1)}
                >
                  Nach rechts drehen
                </button>
              </div>
              <button
                type="button"
                className="overlay__primary"
                onClick={onSubmit}
              >
                Anordnung überprüfen
              </button>
            </div>
          ) : null}

          {feedback ? (
            <p
              className={[
                'contact-plate-overlay__feedback',
                solved ? 'contact-plate-overlay__feedback--success' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          {solved && onReadMessage ? (
            <button
              type="button"
              className="overlay__primary"
              onClick={onReadMessage}
            >
              Nachricht lesen
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
