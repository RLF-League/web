"use server"
import { query } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addUser(formData: FormData) {
  const discordId = formData.get("discordId");
  const name = formData.get("name");
  const role = formData.get("role");

  await query(
    'INSERT INTO users (discord_id, name, role) VALUES ($1, $2, $3) ON CONFLICT (discord_id) DO UPDATE SET role = $3, name = COALESCE(users.name, $2)',
    [discordId, name, role]
  );

  revalidatePath("/admin/users");
}

export async function updateUser(formData: FormData) {
  const id = formData.get("id");
  const name = formData.get("name");
  const role = formData.get("role");

  await query(
    'UPDATE users SET name = $1, role = $2 WHERE id = $3',
    [name, role, id]
  );

  revalidatePath("/admin/users");
}

export async function deleteUser(id: string) {
  await query('DELETE FROM users WHERE id = $1', [id]);
  revalidatePath("/admin/users");
}