"use client";

import { useSession } from "next-auth/react";
import { Menu, Bell, User } from "lucide-react";

export function DashboardHeader({ toggleSidebar }: { toggleSidebar: () => void }) {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b border-zinc-800 bg-background/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 rounded-md text-zinc-400 hover:text-white lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-semibold hidden sm:block">Welcome back, {session?.user?.name || "Student"}</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary"></span>
        </button>
        
        <div className="flex items-center gap-2 pl-4 border-l border-zinc-800">
          <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
            <User className="h-4 w-4 text-zinc-400" />
          </div>
          <span className="text-sm font-medium hidden md:block">{session?.user?.name || "Profile"}</span>
        </div>
      </div>
    </header>
  );
}
