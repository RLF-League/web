"use client"
import { updateUser, deleteUser } from "./actions";
import { Save, Trash2, Copy } from "lucide-react";

export default function UserTable({ users }: { users: any[] }) {
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("ID скопирован в буфер обмена");
  };

  return (
    <div className="overflow-hidden rounded-md border border-gray-800 bg-[#1f1f27]">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#15151e] text-gray-500 uppercase text-[10px] tracking-widest">
          <tr>
            <th className="p-4 w-16 text-center">Фото</th>
            <th className="p-4 w-32">ID Системы</th>
            <th className="p-4">Имя / Никнейм</th>
            <th className="p-4">Роль</th>
            <th className="p-4">Discord ID</th>
            <th className="p-4 text-right">Действие</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-[#25252e] transition-colors group">
              {/* Аватарка */}
              <td className="p-4">
                <div className="flex justify-center">
                  {user.image ? (
                    <img 
                      src={user.image} 
                      alt="" 
                      className="w-10 h-10 rounded-full border-2 border-gray-700 group-hover:border-[#e10600] transition-colors shadow-lg" 
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-[10px] text-gray-500 border border-gray-700">
                      ?
                    </div>
                  )}
                </div>
              </td>

              {/* ID Системы (UUID или Serial) */}
              <td className="p-4">
                <div 
                  className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors"
                  onClick={() => copyToClipboard(user.id.toString())}
                  title="Нажмите, чтобы скопировать полный ID"
                >
                  <code className="text-[10px] bg-black/40 px-2 py-1 rounded text-gray-400 font-mono">
                    {user.id.toString().slice(0, 8)}...
                  </code>
                  <Copy size={10} className="text-gray-600 group-hover:text-gray-400" />
                </div>
              </td>

              {/* Имя / Никнейм */}
              <td className="p-4">
                <form action={updateUser} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={user.id} />
                  {/* Защита от null: value={user.name || ""} */}
                  <input 
                    name="name"
                    defaultValue={user.name || ""} 
                    className="bg-transparent border-b border-transparent hover:border-gray-600 focus:border-[#e10600] focus:bg-[#15151e] px-2 py-1 rounded outline-none transition-all uppercase italic font-bold text-white w-full max-w-[200px]"
                    placeholder="БЕЗ ИМЕНИ"
                  />
                  <button 
                    type="submit" 
                    className="text-gray-600 hover:text-green-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                    title="Сохранить изменения"
                  >
                    <Save size={16} />
                  </button>
                </form>
              </td>

              {/* Роль */}
              <td className="p-4">
                <form action={updateUser}>
                  <input type="hidden" name="id" value={user.id} />
                  <input type="hidden" name="name" value={user.name || ""} />
                  <select 
                    name="role" 
                    defaultValue={user.role}
                    onChange={(e) => e.target.form?.requestSubmit()}
                    className={`bg-[#15151e] text-[10px] font-bold uppercase p-2 rounded border border-gray-700 outline-none cursor-pointer focus:border-[#e10600] transition-colors ${
                      user.role === 'Head Admin' ? 'text-red-500' : 
                      user.role === 'admin' ? 'text-blue-400' : 'text-gray-400'
                    }`}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="Head Admin">Head Admin</option>
                  </select>
                </form>
              </td>

              {/* Discord ID */}
              <td className="p-4 font-mono text-[10px] text-gray-500 italic">
                {user.discord_id}
              </td>

              {/* Удаление */}
              <td className="p-4 text-right">
                <button 
                  onClick={async () => {
                    if(confirm(`Удалить пользователя ${user.name || user.discord_id}?`)) {
                      await deleteUser(user.id);
                    }
                  }}
                  className="text-gray-600 hover:text-red-500 transition-colors p-2"
                  title="Удалить пользователя"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}