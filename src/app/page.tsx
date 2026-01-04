import NewsCard from "@/components/NewsCard";
import { ChevronRight, Trophy, Timer, Users, Flag } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#15151e] pb-10">
      <div className="max-w-[1920px] mx-auto px-6 pt-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2">
            <NewsCard 
              isMain 
              tag="LIVE: РЕГИСТРАЦИЯ" 
              title="Старт нового сезона RLF League: выбери свою команду и начни путь к титулу"
              image="https://images.unsplash.com/photo-1533130061792-64b345e4a833?q=80&w=2070" 
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-white font-black italic uppercase tracking-tighter text-xl flex items-center gap-2">
              <span className="w-1 h-6 bg-[#e10600]"></span> Состояние Лиги
            </h2>

            <StatWidget 
              icon={<Trophy className="text-[#e10600]" size={20} />}
              label="Лидер чемпионата"
              value="Pavel Punkovich"
              subValue="10000000 PTS"
              color="border-l-[#e10600]"
            />

            <StatWidget 
              icon={<Flag className="text-white" size={20} />}
              label="Последняя гонка - Япония"
              value="P1: Pavel Punkovich"
              subValue="Fastest Lap: 1:12.432"
            />

            <StatWidget 
              icon={<Timer className="text-blue-400" size={20} />}
              label="Следующий этап: США"
              value="Через 2 дня 14:05"
              subValue="Регистрация закрыта"
            />

            <StatWidget 
              icon={<Users className="text-green-400" size={20} />}
              label="Участников в сезоне"
              value="42 Пилота"
              subValue="10 Команд"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <QuickLink title="Полный календарь" />
          <QuickLink title="Таблица личного зачета" />
          <QuickLink title="Кубок конструкторов" />
          <QuickLink title="Регламент RLF" />
        </div>
      </div>
    </main>
  );
}

function StatWidget({ icon, label, value, subValue, color = "border-l-gray-700" }: any) {
  return (
    <div className={`bg-[#1f1f27] p-4 rounded-r-lg border-l-4 ${color} hover:bg-[#2b2b35] transition-all cursor-default`}>
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex justify-between items-end">
        <h3 className="text-white font-black uppercase italic text-lg tracking-tighter leading-none">
          {value}
        </h3>
        <span className="text-[#e10600] font-bold text-xs italic">{subValue}</span>
      </div>
    </div>
  );
}

function QuickLink({ title }: { title: string }) {
  return (
    <div className="bg-[#f3f3f3] hover:bg-white text-black p-5 flex justify-between items-center rounded-bl-xl rounded-tr-xl border-b-4 border-transparent hover:border-[#e10600] transition-all cursor-pointer group shadow-lg">
      <span className="font-black uppercase italic text-sm tracking-tighter">{title}</span>
      <ChevronRight className="text-[#e10600] group-hover:translate-x-1 transition-transform" size={20} />
    </div>
  );
}