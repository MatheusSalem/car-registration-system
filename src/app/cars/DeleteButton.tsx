"use client";

export default function DeleteButton({
  carLabel,
  action,
}: {
  carLabel: string;
  action: () => Promise<void>;
}) {
  return (
    <form
      action={async () => {
        if (confirm(`Excluir o carro "${carLabel}"?`)) {
          await action();
        }
      }}
    >
      <button type="submit" className="text-sm font-medium text-red-600 hover:underline">
        Excluir
      </button>
    </form>
  );
}
