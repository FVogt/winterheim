type DevResetControlProps = {
  onReset: () => void;
};

export function DevResetControl({ onReset }: DevResetControlProps) {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <button
      type="button"
      className="dev-reset"
      onClick={() => {
        const confirmed = window.confirm(
          'Gespeicherten Spielstand wirklich löschen und von vorne beginnen?',
        );

        if (confirmed) {
          onReset();
        }
      }}
    >
      Spielstand zurücksetzen
    </button>
  );
}
