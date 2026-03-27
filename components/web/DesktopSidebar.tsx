"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Timer,
  History,
  Settings,
  LayoutDashboard,
  Dumbbell,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function DesktopSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Panel" },
    { href: "/workout", icon: Dumbbell, label: "Workout" },
    { href: "/history", icon: History, label: "History" },
  ];

  return (
    <aside className="hidden md:flex h-screen w-20 flex-col items-center border-r bg-card/40 backdrop-blur-xl py-8 sticky top-0 transition-all duration-300 ease-in-out hover:w-64 group/sidebar z-50">
      <div className="mb-10 flex items-center justify-center px-6 w-full">
        <div className="h-10 w-10 shrink-0 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30 ring-2 ring-primary/20">
          <span className="font-bold text-xl">A</span>
        </div>
        <span className="ml-4 font-bold text-xl hidden group-hover/sidebar:block whitespace-nowrap overflow-hidden animate-in fade-in slide-in-from-left-2 duration-300">
          Armstrong Pro
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-2 w-full px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className="group/item">
              <div
                className={cn(
                  "flex items-center h-12 rounded-xl transition-all duration-200 ease-out",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-primary",
                )}
              >
                <div className="w-14 flex items-center justify-center shrink-0">
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-transform duration-300 group-hover/item:scale-110", // Ikona rośnie przy najechaniu
                      isActive && "scale-110",
                    )}
                  />
                </div>
                <span className="font-medium hidden group-hover/sidebar:block whitespace-nowrap overflow-hidden animate-in fade-in slide-in-from-left-1">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto w-full px-3">
        <Link href="/settings" className="group/settings">
          <div className="flex items-center h-12 rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200 hover:text-primary">
            <div className="w-14 flex items-center justify-center shrink-0">
              <Settings className="h-5 w-5 group-hover/settings:rotate-45 transition-transform duration-500 " />
            </div>
            <span className="font-medium hidden group-hover/sidebar:block whitespace-nowrap ">
              Settings
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}
