"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Mic, 
  Headphones, 
  Edit3, 
  FileText, 
  Award,
  Settings,
  LogOut
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Courses", href: "/dashboard/courses", icon: BookOpen },
  { name: "Speaking Tests", href: "/dashboard/speaking", icon: Mic },
  { name: "Listening Tests", href: "/dashboard/listening", icon: Headphones },
  { name: "Writing Tasks", href: "/dashboard/writing", icon: Edit3 },
  { name: "Reading Practice", href: "/dashboard/reading", icon: FileText },
  { name: "Mock Exams", href: "/mock-test", icon: Award },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="h-full w-64 bg-card border-r border-zinc-800 flex flex-col fixed left-0 top-0 bottom-0 z-40 pt-16 lg:pt-0">
      <div className="p-6 hidden lg:block">
        <Link href="/dashboard" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight text-white">Gieconnect</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-zinc-400"}`} />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-zinc-800 space-y-1">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
