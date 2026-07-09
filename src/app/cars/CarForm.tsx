"use client";

import { useRef } from "react";

type Car = {
  id: string;
  modelo: string;
  fabricante: string;
  ano: number;
};

export default function CarForm({
  action,
  car,
  onDone,
}: {
  action: (formData: FormData) => Promise<void>;
  car?: Car;
  onDone?: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await action(formData);
        formRef.current?.reset();
        onDone?.();
      }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
    >
      <div className="flex flex-1 flex-col gap-1">
        <label htmlFor="modelo" className="text-sm font-medium">
          Modelo
        </label>
        <input
          id="modelo"
          name="modelo"
          placeholder="Ex.: Civic"
          defaultValue={car?.modelo}
          required
          className="rounded-md border px-3 py-2 text-sm"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <label htmlFor="fabricante" className="text-sm font-medium">
          Fabricante
        </label>
        <input
          id="fabricante"
          name="fabricante"
          placeholder="Ex.: Honda"
          defaultValue={car?.fabricante}
          required
          className="rounded-md border px-3 py-2 text-sm"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="ano" className="text-sm font-medium">
          Ano
        </label>
        <input
          id="ano"
          name="ano"
          type="number"
          placeholder="Ex.: 2022"
          defaultValue={car?.ano}
          required
          min={1886}
          max={new Date().getFullYear() + 1}
          className="w-28 rounded-md border px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
      >
        {car ? "Salvar alterações" : "Cadastrar"}
      </button>
    </form>
  );
}
