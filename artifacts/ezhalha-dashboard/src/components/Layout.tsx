import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Sun, Moon, Bell, Search } from "lucide-react";
import { useLocation } from "wouter";

export function Layout({ children, isDark, onToggleTheme }: { children: ReactNode; isDark: boolean; onToggleTheme: () => void }) {
  const [location] = useLocation();

  const getPageTitle = () => {
    if (location === "/") return { title: "Dashboard", sub: "Welcome back! Here's what's happening." };
    if (location.startsWith("/users")) return { title: "Users", sub: "Manage platform users and their roles" };
    if (location.startsWith("/clients")) return { title: "Clients", sub: "View and manage logistics clients" };
    if (location.startsWith("/applications")) return { title: "Applications", sub: "Pending client applications awaiting review" };
    if (location.startsWith("/shipments")) return { title: "Shipments", sub: "Track and manage all shipments" };
    if (location.startsWith("/finance")) return { title: "Financial Management", sub: "Revenue, invoices, and payment tracking" };
    if (location.startsWith("/system")) return { title: "System", sub: "System settings and configuration" };
    if (location.startsWith("/policies")) return { title: "Policies", sub: "Platform policies and legal documents" };
    return { title: "Overview", sub: "System overview" };
  };

  const headerInfo = getPageTitle();

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-8 flex items-center justify-between border-b border-border bg-background/95 backdrop-blur shrink-0 z-10">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{headerInfo.title}</h1>
            <p className="text-xs text-muted-foreground">{headerInfo.sub}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="h-9 w-64 rounded-md border border-border bg-muted/50 pl-9 pr-4 text-sm outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
            </div>
            
            <button className="relative h-9 w-9 rounded-full flex items-center justify-center hover:bg-accent text-muted-foreground hover:text-foreground transition-colors border border-border">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
                3
              </span>
            </button>

            <div className="w-px h-6 bg-border mx-1"></div>

            <button
              data-testid="button-theme-toggle"
              onClick={onToggleTheme}
              className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-accent text-muted-foreground hover:text-foreground transition-colors border border-border"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
}
