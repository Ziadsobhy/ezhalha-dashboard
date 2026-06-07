import React from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Package,
  CreditCard,
  Settings,
  ChevronDown,
  RotateCcw,
  BadgeAlert,
  Sun,
  Moon,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import logoPath from "@assets/WhatsApp_Image_2026-06-06_at_10.42.01_PM_1780817884189.jpeg";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const shipmentData = [
  { name: "Jan", shipments: 0 },
  { name: "Feb", shipments: 10 },
  { name: "Mar", shipments: 2 },
  { name: "Apr", shipments: 0 },
  { name: "May", shipments: 18 },
  { name: "Jun", shipments: 0 },
];

const revenueData = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 35000 },
  { name: "Mar", revenue: 15000 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 120000 },
  { name: "Jun", revenue: 0 },
];

const recentShipments = [
  { id: "EZH690769229", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼838.41" },
  { id: "EZH851982424", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼838.41" },
  { id: "EZH820607679", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼278.19" },
  { id: "EZH762084725", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼278.19" },
  { id: "EZH138277184", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼278.19" },
];

const statusData = [
  { name: "Payment Pending", value: 16, color: "hsl(var(--chart-1))" },
  { name: "Created", value: 11, color: "hsl(var(--chart-2))" },
  { name: "Cancelled", value: 2, color: "hsl(var(--chart-3))" },
  { name: "Processing", value: 1, color: "hsl(var(--chart-4))" },
  { name: "In Transit", value: 1, color: "hsl(var(--chart-5))" },
  { name: "Delivered", value: 1, color: "hsl(var(--chart-6))" },
];

export default function Dashboard({ isDark, onToggleTheme }: { isDark: boolean; onToggleTheme: () => void }) {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-[220px] shrink-0 border-r border-border bg-sidebar flex flex-col justify-between hidden md:flex">
        <div>
          <div className="p-4 h-16 flex items-center mb-4">
            <img src={logoPath} alt="Ezhalha" className="h-8 object-contain rounded-sm" />
          </div>
          <nav className="space-y-1 px-3">
            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
            <NavItem icon={<Users size={18} />} label="Users" />
            <NavItem icon={<Briefcase size={18} />} label="Clients" />
            <NavItem icon={<FileText size={18} />} label="Applications" />
            <NavItem icon={<Package size={18} />} label="Shipments" hasSub />
            <NavItem icon={<CreditCard size={18} />} label="Financial Management" hasSub />
            <NavItem icon={<Settings size={18} />} label="System" hasSub />
            <NavItem icon={<BadgeAlert size={18} />} label="Policies" />
          </nav>
        </div>
        <div className="p-4 border-t border-border flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarFallback className="bg-primary/20 text-primary">A</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">admin</span>
            <span className="text-xs text-muted-foreground mt-1">Administrator</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 px-8 flex items-center justify-between border-b border-border bg-background/95 backdrop-blur sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-semibold">Dashboard</h1>
            <p className="text-xs text-muted-foreground">Welcome back! Here's what's happening with ezhalha.</p>
          </div>
          <button
            data-testid="button-theme-toggle"
            onClick={onToggleTheme}
            className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-accent text-muted-foreground hover:text-foreground transition-colors border border-border"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <StatCard title="Total Clients" value="3" icon={<Users size={20} />} change="+0% vs last month" />
            <StatCard title="Active Shipments" value="1" icon={<Package size={20} />} change="-100% vs last month" trend="down" />
            <StatCard title="Pending Applications" value="0" icon={<FileText size={20} />} />
            <StatCard title="Monthly Revenue" value="﷼0" icon={<CreditCard size={20} />} change="-100% vs last month" trend="down" />
            <StatCard title="Pending Refunds" value="0" icon={<RotateCcw size={20} />} />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-medium text-muted-foreground mb-6">Shipments (Last 6 Months)</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={shipmentData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <RechartsTooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.4 }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                    <Bar dataKey="shipments" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-medium text-muted-foreground mb-6">Revenue (Last 6 Months)</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(value) => `﷼${value.toLocaleString()}`} />
                    <RechartsTooltip cursor={{ stroke: 'hsl(var(--border))' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} formatter={(value: number) => [`﷼${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Table and Donut */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium">Recent Shipments</h3>
                <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">View All &rarr;</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50 text-muted-foreground text-left">
                      <th className="pb-3 font-medium px-2">Shipment ID</th>
                      <th className="pb-3 font-medium px-2">Destination</th>
                      <th className="pb-3 font-medium px-2">Status</th>
                      <th className="pb-3 font-medium px-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentShipments.map((shipment, i) => (
                      <tr key={i} className="border-b border-border/30 hover:bg-accent/30 transition-colors group">
                        <td className="py-3 px-2 font-medium">{shipment.id}</td>
                        <td className="py-3 px-2 text-muted-foreground">{shipment.destination}</td>
                        <td className="py-3 px-2">
                          <Badge variant="outline" className="bg-[#581c87]/20 text-[#d8b4fe] border-[#581c87]/50 font-normal py-0.5">
                            {shipment.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-right font-medium">{shipment.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-medium mb-2">Shipment Status</h3>
              <div className="h-[280px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {statusData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} itemStyle={{ color: 'hsl(var(--foreground))' }} />
                    <Legend 
                      verticalAlign="bottom" 
                      height={70}
                      content={(props) => {
                        const { payload } = props;
                        return (
                          <ul className="grid grid-cols-2 gap-x-2 gap-y-2 mt-4">
                            {payload?.map((entry, index) => (
                              <li key={`item-${index}`} className="flex items-center text-xs">
                                <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
                                <span className="text-muted-foreground mr-1">{entry.value}</span>
                                <span>{entry.payload?.value}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Sections */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-medium mb-8">Refund Requests Awaiting Approval</h3>
            <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
              <RotateCcw size={32} className="mb-3 opacity-20" />
              <p className="text-sm">No refund requests are waiting right now.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-medium mb-6">Performance Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1 border-r border-border/50">
                  <div className="text-2xl font-bold">32</div>
                  <div className="text-xs text-muted-foreground">Total Shipments</div>
                </div>
                <div className="space-y-1 border-r border-border/50 pl-2">
                  <div className="text-2xl font-bold">1</div>
                  <div className="text-xs text-muted-foreground">Delivered</div>
                </div>
                <div className="space-y-1 border-r border-border/50 pl-2">
                  <div className="text-2xl font-bold">1</div>
                  <div className="text-xs text-muted-foreground">In Transit</div>
                </div>
                <div className="space-y-1 pl-2">
                  <div className="text-2xl font-bold text-primary">﷼124,433.69</div>
                  <div className="text-xs text-muted-foreground">Total Revenue</div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-medium">Pending Applications</h3>
                <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">View All &rarr;</button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-6 text-muted-foreground">
                <FileText size={32} className="mb-3 opacity-20" />
                <p className="text-sm">No pending applications</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, change, trend }: { title: string; value: string; icon: React.ReactNode; change?: string; trend?: "up" | "down" }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:border-primary/30 transition-all hover:bg-card/80 group">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      {change && (
        <p className={`text-xs mt-auto ${trend === 'down' ? 'text-destructive' : 'text-muted-foreground'}`}>
          {change}
        </p>
      )}
      {!change && (
        <div className="h-4"></div>
      )}
    </div>
  );
}

function NavItem({ icon, label, active, hasSub }: { icon: React.ReactNode; label: string; active?: boolean; hasSub?: boolean }) {
  return (
    <button 
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
        ${active 
          ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20' 
          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
        }`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? 'text-primary-foreground' : 'text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground'}>
          {icon}
        </span>
        {label}
      </div>
      {hasSub && (
        <ChevronDown size={14} className="opacity-50" />
      )}
    </button>
  );
}
