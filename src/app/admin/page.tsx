import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, Calendar, ShieldCheck, Database } from "lucide-react";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== 'Head Admin' && session?.user.role !== 'admin') {
    redirect("/");
  }

  const modules = [
    {
      title: "Пользователи",
      desc: "Добавление пилотов и назначение ролей",
      icon: <Users size={40} />,
      href: "/admin/users",
      color: "hover:border-[#e10600]"
    },
    {
      title: "Календарь",
      desc: "Расписание этапов и результаты гонок",
      icon: <Calendar size={40} />,
      href: "/admin/calendar",
      color: "hover:border-blue-500"
    },
    {
      title: "Сессии",
      desc: "Управление активными заездами",
      icon: <Database size={40} />,
      href: "/admin/sessions",
      color: "hover:border-green-500"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-black uppercase italic mb-8 border-l-4 border-[#e10600] pl-4">
        Admin Dashboard <span className="text-gray-500 text-sm not-italic font-normal ml-2">v1.0</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modules.map((m) => (
          <Link key={m.href} href={m.href}>
            <div className={`bg-[#1f1f27] p-8 rounded-tr-3xl rounded-bl-3xl border-b-4 border-transparent ${m.color} transition-all cursor-pointer group h-full shadow-lg`}>
              <div className="text-[#e10600] mb-4 group-hover:scale-110 transition-transform">
                {m.icon}
              </div>
              <h2 className="text-xl font-bold uppercase italic mb-2 text-white">{m.title}</h2>
              <p className="text-gray-400 text-sm">{m.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}