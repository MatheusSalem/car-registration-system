import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createCar, deleteCar, signOut } from "./actions";
import CarForm from "./CarForm";
import DeleteButton from "./DeleteButton";

export default async function CarsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const supabase = await createClient();

  let query = supabase.from("cars").select("*").order("created_at", { ascending: false });
  if (q) {
    query = query.or(`modelo.ilike.%${q}%,fabricante.ilike.%${q}%`);
  }
  const { data: cars, error } = await query;

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 py-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">🚗 Cadastro de Carros</h1>
          <p className="text-sm text-gray-500">Registre e gerencie os veículos cadastrados</p>
        </div>
        <form action={signOut}>
          <button type="submit" className="text-sm font-medium text-gray-500 underline">
            Sair
          </button>
        </form>
      </header>

      <section className="rounded-lg border p-6">
        <h2 className="mb-4 text-lg font-medium">Novo cadastro</h2>
        <CarForm action={createCar} />
      </section>

      <section className="rounded-lg border p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Carros cadastrados ({cars?.length ?? 0})</h2>
          <form className="flex-1 max-w-xs">
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Buscar por modelo ou fabricante..."
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </form>
        </div>

        {error && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error.message}</p>
        )}

        {!error && (!cars || cars.length === 0) && (
          <p className="text-sm text-gray-500">
            {q ? "Nenhum resultado para a busca." : "Nenhum carro cadastrado ainda."}
          </p>
        )}

        {!error && cars && cars.length > 0 && (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2">Modelo</th>
                <th className="py-2">Fabricante</th>
                <th className="py-2">Ano</th>
                <th className="py-2">Ações</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id} className="border-b last:border-0">
                  <td className="py-2">{car.modelo}</td>
                  <td className="py-2">{car.fabricante}</td>
                  <td className="py-2">{car.ano}</td>
                  <td className="py-2">
                    <div className="flex gap-3">
                      <Link href={`/cars/${car.id}/edit`} className="text-sm font-medium underline">
                        Editar
                      </Link>
                      <DeleteButton
                        carLabel={car.modelo}
                        action={deleteCar.bind(null, car.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
