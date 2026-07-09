"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ANO_MIN = 1886;

function anoMax() {
  return new Date().getFullYear() + 1;
}

function parseCarForm(formData: FormData) {
  const modelo = String(formData.get("modelo") ?? "").trim();
  const fabricante = String(formData.get("fabricante") ?? "").trim();
  const ano = Number(formData.get("ano"));

  if (!modelo) throw new Error("Informe o modelo.");
  if (!fabricante) throw new Error("Informe o fabricante.");
  if (!Number.isInteger(ano) || ano < ANO_MIN || ano > anoMax()) {
    throw new Error(`Ano deve estar entre ${ANO_MIN} e ${anoMax()}.`);
  }

  return { modelo, fabricante, ano };
}

export async function createCar(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado.");

  const car = parseCarForm(formData);
  const { error } = await supabase.from("cars").insert({ ...car, user_id: user.id });
  if (error) throw new Error(error.message);

  revalidatePath("/cars");
}

export async function updateCar(id: string, formData: FormData) {
  const supabase = await createClient();
  const car = parseCarForm(formData);
  const { error } = await supabase.from("cars").update(car).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/cars");
}

export async function deleteCar(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("cars").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/cars");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
