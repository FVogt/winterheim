type DevInventoryControlProps = {
  onGrantSampleItems: () => void;
};

export function DevInventoryControl({
  onGrantSampleItems,
}: DevInventoryControlProps) {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <button
      type="button"
      className="dev-reset"
      onClick={onGrantSampleItems}
      title="Entwicklung: Beispielgegenstände ins Inventar legen"
    >
      Test-Inventar
    </button>
  );
}
