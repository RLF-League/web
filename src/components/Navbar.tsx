"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from 'next/link';

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="bg-[#15151e] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-[1920px] mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-white font-black text-2xl italic tracking-tighter uppercase">
                RLF<span className="text-[#e10600]">LEAGUE</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 ml-10 flex-grow">
            <NavLink href="/calendar" label="Календарь" />
            <NavLink href="/results" label="Результаты" />
            <NavLink href="/drivers" label="Пилоты" />
            <NavLink href="/teams" label="Команды" />
          </div>

          <div>
            {session ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-f1-gray pr-4 pl-1 py-1 rounded-full border border-gray-700">
                  {session.user?.image ? (
                    <img 
                      src={session.user.image} 
                      alt="Avatar" 
                      className="w-8 h-8 rounded-full border border-f1-red"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-[10px]">
                      {session.user?.name?.charAt(0)}
                    </div>
                  )}
                  
                  <span className="text-sm font-bold uppercase italic tracking-tight">
                    {session.user?.name}
                  </span>
                </div>

                <button 
                  onClick={() => signOut()}
                  className="text-[10px] text-gray-500 hover:text-f1-red transition-colors uppercase font-black"
                >
                  Выйти
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn("discord")}
                className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-5 py-2 rounded-md text-sm font-bold transition-all"
              >
                Войти через Discord
              </button>
            )}
          </div>
          
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link 
      href={href} 
      className="text-gray-300 hover:text-white text-xs uppercase font-bold tracking-widest transition-colors border-b-2 border-transparent hover:border-[#e10600] py-1"
    >
      {label}
    </Link>
  );
}