/**
 * E7 — Physical gift chest code for the completion screen.
 *
 * Configure the real code here before release as a string (leading zeros preserved).
 * Leave null while unset — never invent or reuse an in-game puzzle code.
 *
 * This is a static client build; the value is visible in source after configuration.
 */
export const CHEST_CODE: string | null = '259';

export const CHEST_CODE_UNSET_LABEL = 'Truhencode noch nicht festgelegt';

/** Display text for the completion screen code section. */
export function getChestCodeDisplay(): string {
  if (CHEST_CODE == null || CHEST_CODE === '') {
    return CHEST_CODE_UNSET_LABEL;
  }

  return CHEST_CODE;
}
