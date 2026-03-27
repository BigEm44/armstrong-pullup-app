"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, History, User, LogOut, Settings, Dumbbell } from "lucide-react";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConvexAuth } from "convex/react";
import { toast } from "sonner";

export function MobileNav() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully");
          router.push("/login");
        },
        onError: (error) => {
          toast.error(error.error.message);
        },
      },
    });
  };

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Panel" },
    { href: "/workout", icon: Dumbbell, label: "Workout" },
    { href: "/history", icon: History, label: "History" },
  ];

  return (
    <div className="flex h-16 w-full items-center justify-around px-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-primary/80",
            )}
          >
            <item.icon
              className={cn("h-6 w-6", isActive && "fill-primary/20")}
            />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}

      <DropdownMenu>
        <DropdownMenuTrigger className="flex flex-col items-center justify-center w-16 h-full gap-1 text-muted-foreground hover:text-primary transition-colors focus:outline-none">
          <User className="h-6 w-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 mb-2">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Your account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleSignOut}
              className="text-destructive focus:text-destructive focus:bg-destructive/10"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
