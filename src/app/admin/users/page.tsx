import { query } from "@/lib/db";
import { addUser } from "./actions";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, UserCog } from "lucide-react";
import UserTable from "./UserTable";

export default async function UsersAdminPage() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== 'Head Admin' && session?.user.role !== 'Admin') {
    redirect("/");
  }

  const result = await query('SELECT * FROM users ORDER BY created_at DESC');
  const users = result.rows;

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4 pb-20">
      <Link href="/admin" className="flex items-center gap-2 text-gray-500 hover:text-white mb-6 uppercase text-[10px] font-bold tracking-widest">
        <ChevronLeft size={14} /> Назад
      </Link>

      <div className="bg-[#1f1f27] p-6 rounded-tr-3xl rounded-bl-3xl shadow-xl border-b-4 border-[#e10600]">
        <div className="flex items-center gap-3 mb-8">
          <UserCog className="text-[#e10600]" size={28} />
          <h1 className="text-2xl font-black uppercase italic text-white">Управление пользователями</h1>
        </div>
        
        <div className="mb-10 p-4 bg-[#15151e] rounded-lg border border-gray-800 text-white">
          <form action={addUser} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input 
              name="discordId" 
              placeholder="Discord ID" 
              className="bg-[#1f1f27] border border-gray-700 p-2 rounded outline-none" 
              required 
            />
            <input 
              name="name" 
              placeholder="Никнейм" 
              className="bg-[#1f1f27] border border-gray-700 p-2 rounded outline-none" 
              required 
            />
            <select name="role" className="bg-[#1f1f27] border border-gray-700 p-2 rounded outline-none cursor-pointer">
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              <option value="Head Admin">Head Admin</option>
            </select>
            <button type="submit" className="bg-[#e10600] text-white font-black py-2 rounded uppercase italic">Добавить</button>
          </form>
        </div>

        <UserTable users={users} />
      </div>
    </div>
  );
}