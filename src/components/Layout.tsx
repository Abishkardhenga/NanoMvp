import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Search, Timer } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

const getPageTitle = (pathname: string): string => {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/study')) return 'Study Area';
  if (pathname.startsWith('/exam')) return 'Exam Center';
  if (pathname.startsWith('/analytics')) return 'Analytics';
  if (pathname.startsWith('/pricing')) return 'Pricing Plans';
  if (pathname.startsWith('/results')) return 'Exam Results';
  return 'ExamPrep Pro';
};

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  const showTimer = location.pathname.includes('/session/');

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <header className="h-16 border-b border-border bg-surface px-6 flex items-center justify-between shadow-soft">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold text-foreground">{pageTitle}</h1>
                {showTimer && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-warning/10 text-warning rounded-full">
                    <Timer className="h-4 w-4" />
                    <span className="text-sm font-medium">45:32</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search topics, questions..."
                  className="pl-10 bg-background"
                />
              </div>
              
              <Button variant="outline" size="sm">
                Help
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}