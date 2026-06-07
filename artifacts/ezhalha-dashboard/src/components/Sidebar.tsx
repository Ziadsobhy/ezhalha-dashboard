import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Package,
  CreditCard,
  Settings,
  BadgeAlert,
  ChevronDown,
  ChevronRight,
  Circle
} from "lucide-react";
import logoPath from "@assets/WhatsApp_Image_2026-06-06_at_10.42.01_PM_1780817884189.jpeg";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion, AnimatePresence } from "framer-motion";

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-[260px] shrink-0 border-r border-border bg-sidebar flex flex-col justify-between hidden md:flex h-full">
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="p-4 h-16 flex items-center mb-2 shrink-0">
          <img src={logoPath} alt="Ezhalha" className="h-8 object-contain rounded-sm" />
        </div>
        <nav className="space-y-1.5 px-3 overflow-y-auto flex-1 pb-4">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" href="/" active={location === "/"} />
          <NavItem icon={<Users size={18} />} label="Users" href="/users" active={location.startsWith("/users")} />
          <NavItem icon={<Briefcase size={18} />} label="Clients" href="/clients" active={location.startsWith("/clients")} />
          <NavItem icon={<FileText size={18} />} label="Applications" href="/applications" active={location.startsWith("/applications")} />
          
          <NavGroup 
            icon={<Package size={18} />} 
            label="Shipments" 
            active={location.startsWith("/shipments")}
            items={[
              { label: "Overview", href: "/shipments" },
              { label: "Tracking", href: "/shipments/tracking" }
            ]}
          />
          
          <NavGroup 
            icon={<CreditCard size={18} />} 
            label="Financial Management" 
            active={location.startsWith("/finance")}
            items={[
              { label: "Overview", href: "/finance" },
              { label: "Invoices", href: "/finance/invoices" }
            ]}
          />
          
          <NavGroup 
            icon={<Settings size={18} />} 
            label="System" 
            active={location.startsWith("/system")}
            items={[
              { label: "Settings", href: "/system" },
              { label: "Logs", href: "/system/logs" }
            ]}
          />
          
          <NavItem icon={<BadgeAlert size={18} />} label="Policies" href="/policies" active={location.startsWith("/policies")} />
        </nav>
      </div>
      <div className="p-4 border-t border-border flex items-center gap-3 shrink-0 bg-sidebar/50">
        <Avatar className="h-9 w-9 border border-border">
          <AvatarFallback className="bg-primary/20 text-primary">A</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-sm font-medium leading-none">admin</span>
          <span className="text-xs text-muted-foreground mt-1">Administrator</span>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, href, active }: { icon: React.ReactNode; label: string; href: string; active?: boolean }) {
  return (
    <Link href={href} className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${active ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}>
      <div className="flex items-center gap-3">
        <span className={active ? 'text-primary-foreground' : 'text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground'}>
          {icon}
        </span>
        {label}
      </div>
    </Link>
  );
}

function NavGroup({ icon, label, items, active }: { icon: React.ReactNode; label: string; items: {label: string, href: string}[]; active?: boolean }) {
  const [isOpen, setIsOpen] = useState(active);
  const [location] = useLocation();

  return (
    <div className="space-y-1">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${active && !isOpen ? 'text-primary bg-primary/5' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}
      >
        <div className="flex items-center gap-3">
          <span className={active && !isOpen ? 'text-primary' : 'text-sidebar-foreground/70'}>
            {icon}
          </span>
          {label}
        </div>
        <ChevronDown size={14} className={`opacity-50 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-9 pr-3 py-1 space-y-1">
              {items.map((item, i) => {
                const isSubActive = location === item.href;
                return (
                  <Link 
                    key={i} 
                    href={item.href}
                    className={`block w-full text-sm py-2 px-3 rounded-md transition-colors ${isSubActive ? 'text-primary font-medium bg-primary/10 border-l-2 border-primary' : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
