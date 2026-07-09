import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateCar } from "../../actions";
import CarForm from "../../CarForm";

export default async function EditCarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: car } = await supabase.from("cars").select("*").eq("id", id).single();

  if (!car) notFound();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-10">
      <div>
        <h1 className="text-2xl font-semibold">Editar cadastro</h1>
        <Link href="/cars" className="text-sm text-gray-500 underline">
          Voltar
        </Link>
      </div>

      <section className="rounded-lg border p-6">
        <CarForm action={updateCar.bind(null, car.id)} car={car} />
      </section>
    </main>
  );
}
