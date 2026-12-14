/**
 * D7.1 — Mechanical emergency release (coupled Stellräder A–D).
 * Positions are 0–5 clockwise from the upper reference marker.
 */

export type EmergencyReleaseWheelId = 'A' | 'B' | 'C' | 'D';

export type EmergencyReleaseWheels = readonly [number, number, number, number];

export type EmergencyReleaseMove = {
  wheelIndex: 0 | 1 | 2 | 3;
  /** +1 = clockwise (rechts), −1 = counterclockwise (links). */
  direction: -1 | 1;
};

/** Clockwise coupling vectors in A/B/C/D order. */
export const EMERGENCY_RELEASE_CLOCKWISE_VECTORS: ReadonlyArray<
  readonly [number, number, number, number]
> = [
  [1, 0, 0, 2], // A
  [0, 1, -1, 0], // B
  [-1, 0, 1, 0], // C
  [0, 2, 1, 1], // D
] as const;

export const EMERGENCY_RELEASE_INITIAL: EmergencyReleaseWheels = [2, 5, 5, 1];
export const EMERGENCY_RELEASE_TARGET: EmergencyReleaseWheels = [0, 0, 0, 0];

export const EMERGENCY_RELEASE_WHEEL_LABELS: readonly EmergencyReleaseWheelId[] =
  ['A', 'B', 'C', 'D'] as const;

export const EMERGENCY_RELEASE_INCORRECT_FEEDBACK =
  'Die Verriegelung sitzt noch fest. Überprüfe die Stellung der Räder.';

export const EMERGENCY_RELEASE_CORRECT_FEEDBACK =
  'Ein leises Klicken ertönt. Die Verriegelung öffnet sich.';

export function createInitialEmergencyReleaseWheels(): EmergencyReleaseWheels {
  return [...EMERGENCY_RELEASE_INITIAL];
}

export function createInitialEmergencyReleaseHistory(): EmergencyReleaseWheels[] {
  return [];
}

/** Normalize to 0..5, including negative values. */
export function normalizeWheelPosition(value: number): number {
  return ((value % 6) + 6) % 6;
}

export function isValidEmergencyReleaseWheels(
  value: unknown,
): value is EmergencyReleaseWheels {
  if (!Array.isArray(value) || value.length !== 4) {
    return false;
  }
  return value.every(
    (entry) =>
      typeof entry === 'number' &&
      Number.isInteger(entry) &&
      entry >= 0 &&
      entry <= 5,
  );
}

/**
 * Hydrate wheel positions. Invalid values fall back to the initial state
 * unless a solved unlock must be preserved by the caller.
 */
export function normalizeEmergencyReleaseWheels(
  value: unknown,
): EmergencyReleaseWheels {
  if (!isValidEmergencyReleaseWheels(value)) {
    return createInitialEmergencyReleaseWheels();
  }
  return [
    normalizeWheelPosition(value[0]),
    normalizeWheelPosition(value[1]),
    normalizeWheelPosition(value[2]),
    normalizeWheelPosition(value[3]),
  ];
}

/**
 * Hydrate undo history. Drops malformed entries; keeps only valid snapshots.
 */
export function normalizeEmergencyReleaseHistory(
  value: unknown,
): EmergencyReleaseWheels[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const history: EmergencyReleaseWheels[] = [];
  for (const entry of value) {
    if (isValidEmergencyReleaseWheels(entry)) {
      history.push([
        normalizeWheelPosition(entry[0]),
        normalizeWheelPosition(entry[1]),
        normalizeWheelPosition(entry[2]),
        normalizeWheelPosition(entry[3]),
      ]);
    }
  }
  return history;
}

export function wheelsEqual(
  a: EmergencyReleaseWheels,
  b: EmergencyReleaseWheels,
): boolean {
  return (
    a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3]
  );
}

export function isEmergencyReleaseSolved(
  wheels: EmergencyReleaseWheels,
): boolean {
  return wheelsEqual(wheels, EMERGENCY_RELEASE_TARGET);
}

/**
 * Apply one atomic rotation. Secondary movements do not recurse.
 */
export function applyEmergencyReleaseMove(
  wheels: EmergencyReleaseWheels,
  wheelIndex: 0 | 1 | 2 | 3,
  direction: -1 | 1,
): EmergencyReleaseWheels {
  const vector = EMERGENCY_RELEASE_CLOCKWISE_VECTORS[wheelIndex];
  return [
    normalizeWheelPosition(wheels[0] + direction * vector[0]),
    normalizeWheelPosition(wheels[1] + direction * vector[1]),
    normalizeWheelPosition(wheels[2] + direction * vector[2]),
    normalizeWheelPosition(wheels[3] + direction * vector[3]),
  ];
}

export function pushEmergencyReleaseHistory(
  history: readonly EmergencyReleaseWheels[],
  previous: EmergencyReleaseWheels,
): EmergencyReleaseWheels[] {
  return [...history, previous];
}

export function undoEmergencyRelease(
  wheels: EmergencyReleaseWheels,
  history: readonly EmergencyReleaseWheels[],
): { wheels: EmergencyReleaseWheels; history: EmergencyReleaseWheels[] } {
  if (history.length === 0) {
    return { wheels, history: [...history] };
  }
  const previous = history[history.length - 1];
  return {
    wheels: previous,
    history: history.slice(0, -1),
  };
}

export function resetEmergencyRelease(): {
  wheels: EmergencyReleaseWheels;
  history: EmergencyReleaseWheels[];
} {
  return {
    wheels: createInitialEmergencyReleaseWheels(),
    history: [],
  };
}

/** Document body for Anleitung zur Notentriegelung — Nr. 007. */
export const EMERGENCY_RELEASE_INSTRUCTIONS_BODY = `Zur Freigabe des Glockenturms müssen alle vier Stellräder auf ihre obere Markierung ausgerichtet werden.

Kopplungen bei Drehung nach rechts (Uhrzeigersinn):
• A: bewegt D zwei Schritte mit
• B: bewegt C einen Schritt entgegen
• C: bewegt A einen Schritt entgegen
• D: bewegt B zwei Schritte und C einen Schritt mit

Die Mitbewegungen werden nicht weiter übertragen. Bei entgegengesetzter Drehrichtung kehren sich sämtliche Bewegungen um.`;
