import { DesktopSidebar } from "@/components/web/DesktopSidebar";
import { MobileNav } from "@/components/web/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      <DesktopSidebar />

      <div className="flex flex-1 flex-col relative">
        <main className="flex-1 p-4 md:p-8 lg:p-12 pb-24 md:pb-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto w-full animate-in fade-in duration-500">
            {children}
          </div>
        </main>

        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 backdrop-blur-xl pb-safe">
          <MobileNav />
        </nav>
      </div>
    </div>
  );
}
