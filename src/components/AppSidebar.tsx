import {
  BarChart3,
  BookOpen,
  Clock,
  CreditCard,
  Home,
  PenTool,
  Trophy,
  User
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { usageService } from "@/services/usageService";
import { useEffect, useState } from "react";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home
  },
  {
    title: "Study Area",
    url: "/study",
    icon: BookOpen
  },
  {
    title: "Take Exam",
    url: "/exam",
    icon: PenTool
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3
  },
  {
    title: "Pricing",
    url: "/pricing",
    icon: CreditCard
  }
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const [tokenBalance, setTokenBalance] = useState(0);
  
  const collapsed = state === "collapsed";
  
  useEffect(() => {
    const stats = usageService.getUsageStats();
    setTokenBalance(stats.totalQueriesRemaining);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const getNavClassName = (path: string) => {
    return isActive(path) 
      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
      : "hover:bg-sidebar-accent/50 text-sidebar-foreground";
  };

  return (
    <Sidebar className={collapsed ? "w-16" : "w-64"}>
      <SidebarContent className="bg-sidebar border-sidebar-border">
        {/* Profile Section */}
        <SidebarGroup>
          <SidebarGroupContent>
            <div className={`p-4 ${collapsed ? 'px-2' : 'px-4'} border-b border-sidebar-border`}>
              <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/avatars/student.jpg" />
                  <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-sidebar-foreground truncate">
                      John Doe
                    </p>
                    <p className="text-xs text-sidebar-foreground/60 truncate">
                      Student ID: 2024001
                    </p>
                  </div>
                )}
              </div>
              
              {!collapsed && (
                <div className="mt-3 p-2 bg-sidebar-accent rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-sidebar-accent-foreground">Tokens</span>
                    <Badge variant="secondary" className="text-xs">
                      {tokenBalance.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60 font-medium">
            {!collapsed && "Navigation"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-10">
                    <NavLink 
                      to={item.url}
                      className={getNavClassName(item.url)}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Stats */}
        {!collapsed && (
          <SidebarGroup className="mt-auto">
            <SidebarGroupLabel className="text-sidebar-foreground/60 font-medium">
              Quick Stats
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="p-3 space-y-2">
                <div className="flex items-center gap-2 text-xs text-sidebar-foreground/60">
                  <Trophy className="h-3 w-3" />
                  <span>Rank: #142</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-sidebar-foreground/60">
                  <Clock className="h-3 w-3" />
                  <span>Study Streak: 7 days</span>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}