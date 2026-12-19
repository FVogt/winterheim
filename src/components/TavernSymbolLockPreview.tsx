import { useState } from 'react';
import { publicUrl } from '../assets/publicUrl';
import {
  TAVERN_SYMBOL_LABELS,
  TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS,
  type TavernSymbolLockWheels,
} from '../data/tavernSymbolLock';
import type { TavernDeliverySymbolId } from '../data/tavernDeliverySymbols';
import { DeliverySymbolIcon } from './DeliverySymbolIcon';

type TavernSymbolLockPreviewProps = {
  symbols?: TavernSymbolLockWheels | readonly TavernDeliverySymbolId[];
  className?: string;
  interactive?: boolean;
  solved?: boolean;
  /** Brief golden flash on the actual unlock event only. */
  unlockFlash?: boolean;
  onStepWheel?: (index: number, direction: -1 | 1) => void;
  onConfirm?: () => void;
};

/** Source artwork space shared by tavern-lock.webp / status SVGs. */
const LOCK_SRC_W = 1536;
const LOCK_SRC_H = 1024;

const WHEEL_CENTERS_X = [243, 505, 768, 1030, 1292] as const;
const WHEEL_CENTER_Y = 485;

/** Column edges for the five wheel/arrow columns. */
const COL_BOUNDS = [112, 374, 637, 899, 1161, 1423] as const;
/** Row edges: top arrows | wheels | bottom arrows. */
const ROW_BOUNDS = [170, 380, 590, 800] as const;

/** Visible symbol diameter in source pixels (~140–155). */
const SYMBOL_SRC_SIZE = 148;

const LOCK_BASE_SRC = publicUrl('scenes/tavern-lock.webp');
const LOCK_CLOSED_SRC = publicUrl('scenes/tavern-lock-closed.svg');
const LOCK_OPEN_SRC = publicUrl('scenes/tavern-lock-open.svg');

function pctX(x: number): string {
  return `${(x / LOCK_SRC_W) * 100}%`;
}

function pctY(y: number): string {
  return `${(y / LOCK_SRC_H) * 100}%`;
}

function pctW(width: number): string {
  return `${(width / LOCK_SRC_W) * 100}%`;
}

function pctH(height: number): string {
  return `${(height / LOCK_SRC_H) * 100}%`;
}

type SpinState = {
  tick: number;
  direction: -1 | 1;
};

/**
 * Illustrated mechanical symbol lock (C5.2).
 * Artwork provides wheels/arrows; this overlays shared SVG symbols,
 * status SVGs, and transparent hit regions. Puzzle logic stays external.
 */
export function TavernSymbolLockPreview({
  symbols = TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS,
  className,
  interactive = false,
  solved = false,
  unlockFlash = false,
  onStepWheel,
  onConfirm,
}: TavernSymbolLockPreviewProps) {
  const canInteract = interactive && !solved;
  const [spins, setSpins] = useState<SpinState[]>(() =>
    WHEEL_CENTERS_X.map(() => ({ tick: 0, direction: 1 as const })),
  );

  const handleStep = (index: number, direction: -1 | 1) => {
    if (!canInteract) {
      return;
    }
    setSpins((current) => {
      const next = current.map((entry) => ({ ...entry }));
      const entry = next[index];
      if (entry) {
        next[index] = { tick: entry.tick + 1, direction };
      }
      return next;
    });
    onStepWheel?.(index, direction);
  };

  return (
    <div
      className={[
        'tavern-symbol-lock',
        solved ? 'tavern-symbol-lock--solved' : '',
        unlockFlash ? 'tavern-symbol-lock--unlock-flash' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={
        solved
          ? 'Entriegeltes Symbolschloss'
          : 'Symbolschloss mit fünf Rädern'
      }
    >
      <div className="tavern-symbol-lock__stage">
        <img
          className="tavern-symbol-lock__layer"
          src={LOCK_BASE_SRC}
          alt=""
          draggable={false}
        />
        <img
          className="tavern-symbol-lock__layer tavern-symbol-lock__status"
          src={solved ? LOCK_OPEN_SRC : LOCK_CLOSED_SRC}
          alt=""
          draggable={false}
        />

        {WHEEL_CENTERS_X.map((cx, index) => {
          const symbolId = symbols[index]!;
          const spin = spins[index] ?? { tick: 0, direction: 1 as const };
          const label = TAVERN_SYMBOL_LABELS[symbolId];

          return (
            <div
              key={`symbol-${index}`}
              className="tavern-symbol-lock__symbol-slot"
              style={{
                left: pctX(cx),
                top: pctY(WHEEL_CENTER_Y),
                width: pctW(SYMBOL_SRC_SIZE),
                height: pctH(SYMBOL_SRC_SIZE),
              }}
              aria-hidden="true"
            >
              <div
                key={`${spin.tick}-${symbolId}`}
                className={[
                  'tavern-symbol-lock__symbol-spin',
                  spin.tick > 0
                    ? spin.direction === 1
                      ? 'tavern-symbol-lock__symbol-spin--next'
                      : 'tavern-symbol-lock__symbol-spin--prev'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <DeliverySymbolIcon
                  symbolId={symbolId}
                  className="tavern-symbol-lock__symbol"
                  title={label}
                />
              </div>
            </div>
          );
        })}

        {canInteract
          ? WHEEL_CENTERS_X.map((_, index) => {
              const colLeft = COL_BOUNDS[index]!;
              const colRight = COL_BOUNDS[index + 1]!;
              const wheelNumber = index + 1;
              const label = TAVERN_SYMBOL_LABELS[symbols[index]!];
              const hitStyle = {
                left: pctX(colLeft),
                width: pctW(colRight - colLeft),
              };

              return (
                <div key={`hits-${index}`}>
                  <button
                    type="button"
                    className="tavern-symbol-lock__hit"
                    style={{
                      ...hitStyle,
                      top: pctY(ROW_BOUNDS[0]),
                      height: pctH(ROW_BOUNDS[1] - ROW_BOUNDS[0]),
                    }}
                    aria-label={`Rad ${wheelNumber}: nächstes Symbol`}
                    onClick={() => handleStep(index, 1)}
                  />
                  <button
                    type="button"
                    className="tavern-symbol-lock__hit"
                    style={{
                      ...hitStyle,
                      top: pctY(ROW_BOUNDS[1]),
                      height: pctH(ROW_BOUNDS[2] - ROW_BOUNDS[1]),
                    }}
                    aria-label={`Rad ${wheelNumber}: ${label}. Tippen für nächstes Symbol`}
                    onClick={() => handleStep(index, 1)}
                  />
                  <button
                    type="button"
                    className="tavern-symbol-lock__hit"
                    style={{
                      ...hitStyle,
                      top: pctY(ROW_BOUNDS[2]),
                      height: pctH(ROW_BOUNDS[3] - ROW_BOUNDS[2]),
                    }}
                    aria-label={`Rad ${wheelNumber}: vorheriges Symbol`}
                    onClick={() => handleStep(index, -1)}
                  />
                </div>
              );
            })
          : null}
      </div>

      {canInteract ? (
        <button
          type="button"
          className="dialogue-panel__topic tavern-symbol-lock__confirm"
          onClick={onConfirm}
          aria-label="Bestätigen"
        >
          <span className="dialogue-panel__topic-label">Bestätigen</span>
        </button>
      ) : null}
    </div>
  );
}
