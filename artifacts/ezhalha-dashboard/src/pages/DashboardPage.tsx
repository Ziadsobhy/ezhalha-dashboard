import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, RotateCcw, Package, FileText, CreditCard, BarChart2, UserPlus, Copy } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";

const shipmentDataSets: Record<string, { name: string; shipments: number }[]> = {
  "3M": [
    { name: "Apr", shipments: 0 },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0 },
  ],
  "6M": [
    { name: "Jan", shipments: 0 },
    { name: "Feb", shipments: 10 },
    { name: "Mar", shipments: 2 },
    { name: "Apr", shipments: 0 },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0 },
  ],
  "1Y": [
    { name: "Jul", shipments: 3 },
    { name: "Aug", shipments: 7 },
    { name: "Sep", shipments: 5 },
    { name: "Oct", shipments: 12 },
    { name: "Nov", shipments: 4 },
    { name: "Dec", shipments: 8 },
    { name: "Jan", shipments: 0 },
    { name: "Feb", shipments: 10 },
    { name: "Mar", shipments: 2 },
    { name: "Apr", shipments: 0 },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0 },
  ],
};

const revenueDataSets: Record<string, { name: string; revenue: number }[]> = {
  "3M": [
    { name: "Apr", revenue: 0 },
    { name: "May", revenue: 120000 },
    { name: "Jun", revenue: 0 },
  ],
  "6M": [
    { name: "Jan", revenue: 0 },
    { name: "Feb", revenue: 35000 },
    { name: "Mar", revenue: 15000 },
    { name: "Apr", revenue: 0 },
    { name: "May", revenue: 120000 },
    { name: "Jun", revenue: 0 },
  ],
  "1Y": [
    { name: "Jul", revenue: 18000 },
    { name: "Aug", revenue: 42000 },
    { name: "Sep", revenue: 29000 },
    { name: "Oct", revenue: 65000 },
    { name: "Nov", revenue: 31000 },
    { name: "Dec", revenue: 55000 },
    { name: "Jan", revenue: 0 },
    { name: "Feb", revenue: 35000 },
    { name: "Mar", revenue: 15000 },
    { name: "Apr", revenue: 0 },
    { name: "May", revenue: 120000 },
    { name: "Jun", revenue: 0 },
  ],
};

const recentShipments = [
  { id: "EZH690769229", destination: "Jeddah, SA", status: "Created", amount: "﷼838.41", color: "blue" },
  { id: "EZH851982424", destination: "Riyadh, SA", status: "In Transit", amount: "﷼1,200.00", color: "cyan" },
  { id: "EZH820607679", destination: "Dammam, SA", status: "Delivered", amount: "﷼278.19", color: "green" },
  { id: "EZH762084725", destination: "Jeddah, SA", status: "Processing", amount: "﷼450.00", color: "yellow" },
  { id: "EZH138277184", destination: "Mecca, SA", status: "Cancelled", amount: "﷼278.19", color: "red" },
  { id: "EZH992837412", destination: "Jeddah, SA", status: "Awaiting Payment", amount: "﷼838.41", color: "purple" },
];

const statusData = [
  { name: "Payment Pending", value: 16, color: "hsl(var(--chart-1))" },
  { name: "Created", value: 11, color: "hsl(var(--chart-2))" },
  { name: "Cancelled", value: 2, color: "hsl(var(--chart-3))" },
  { name: "Processing", value: 1, color: "hsl(var(--chart-4))" },
  { name: "In Transit", value: 1, color: "hsl(var(--chart-5))" },
  { name: "Delivered", value: 1, color: "hsl(var(--chart-6))" },
];

// Colors that match the donut chart segments exactly
const performanceMetrics = [
  { label: "Total Shipments", value: 32,   color: "hsl(var(--chart-1))", bg: "hsl(var(--chart-1) / 0.1)", pct: "↑ 12%", up: true },
  { label: "Delivered",       value: 1,    color: "hsl(var(--chart-6))", bg: "hsl(var(--chart-6) / 0.1)", pct: "↑ 5%",  up: true },
  { label: "In Transit",      value: 1,    color: "hsl(var(--chart-5))", bg: "hsl(var(--chart-5) / 0.1)", pct: "↓ 2%",  up: false },
  { label: "Total Revenue",   value: null, display: "124,433", color: "hsl(var(--chart-4))", bg: "hsl(var(--chart-4) / 0.1)", pct: "↑ 24%", up: true, isCurrency: true },
];

const getStatusColor = (color: string) => {
  switch(color) {
    case 'green':  return { bg: '#16a34a', text: '#dcfce7' };
    case 'purple': return { bg: '#7c3aed', text: '#f3e8ff' };
    case 'cyan':   return { bg: '#0891b2', text: '#cffafe' };
    case 'yellow': return { bg: '#ca8a04', text: '#fef08a' };
    case 'red':    return { bg: '#dc2626', text: '#fee2e2' };
    case 'blue':   return { bg: '#2563eb', text: '#dbeafe' };
    default:       return { bg: '#64748b', text: '#f8fafc' };
  }
};

function AnimatedCounter({ end, duration = 1, prefix = "", suffix = "" }: { end: number, duration?: number, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (end === 0) { setCount(0); return; }
    let startTimestamp: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

function PeriodSelector({ periods, active, onChange }: { periods: string[]; active: string; onChange: (p: string) => void }) {
  return (
    <div className="flex bg-secondary rounded-md p-1 gap-0.5">
      {periods.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-2.5 py-1 text-[10px] font-medium rounded transition-all ${active === p ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const [shipmentPeriod, setShipmentPeriod] = useState("6M");
  const [revenuePeriod, setRevenuePeriod] = useState("6M");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-primary/20 bg-primary/5 rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
          <div className="h-10 w-10 rounded-full bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Package size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-sm">New Shipment</h4>
            <p className="text-xs text-muted-foreground">Create a new order</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
          <div className="h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
            <UserPlus size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-sm">Add Client</h4>
            <p className="text-xs text-muted-foreground">Register new account</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
          <div className="h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
            <BarChart2 size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-sm">Generate Report</h4>
            <p className="text-xs text-muted-foreground">Export data insights</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard title="Total Clients"        value={<AnimatedCounter end={3} />}           icon={<Users size={20} />}     change="+0% vs last month" />
        <StatCard title="Active Shipments"     value={<AnimatedCounter end={1} />}           icon={<Package size={20} />}   change="-100% vs last month" trend="down" />
        <StatCard title="Pending Applications" value={<AnimatedCounter end={0} />}           icon={<FileText size={20} />} />
        <StatCard title="Monthly Revenue"      value={<AnimatedCounter end={0} prefix="﷼" />} icon={<CreditCard size={20} />} change="-100% vs last month" trend="down" />
        <StatCard title="Pending Refunds"      value={<AnimatedCounter end={0} />}           icon={<RotateCcw size={20} />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="flex items-center justify-between mb-6 relative z-10">
            <h3 className="text-sm font-medium text-muted-foreground">Shipments</h3>
            <PeriodSelector periods={["3M", "6M", "1Y"]} active={shipmentPeriod} onChange={setShipmentPeriod} />
          </div>
          <div className="h-[250px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shipmentDataSets[shipmentPeriod]} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <RechartsTooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.4 }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="shipments" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="flex items-center justify-between mb-6 relative z-10">
            <h3 className="text-sm font-medium text-muted-foreground">Revenue</h3>
            <PeriodSelector periods={["3M", "6M", "1Y"]} active={revenuePeriod} onChange={setRevenuePeriod} />
          </div>
          <div className="h-[250px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueDataSets[revenuePeriod]} margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 14, fontWeight: 600, fill: 'hsl(var(--foreground))' }} tickFormatter={(v) => v === 0 ? "0" : `${(v/1000).toFixed(0)}k`} label={{ value: "SAR", position: "insideTopLeft", offset: 8, fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                <RechartsTooltip cursor={{ stroke: 'hsl(var(--border))' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} formatter={(value: number) => [`﷼${value.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Table + Donut */}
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
                {recentShipments.map((shipment, i) => {
                  const colors = getStatusColor(shipment.color);
                  return (
                    <tr key={i} className="border-b border-border/30 hover:bg-accent/50 transition-colors group cursor-pointer">
                      <td className="py-3 px-2 font-medium">
                        <div className="flex items-center gap-2">
                          {shipment.id}
                          <Copy size={12} className="opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity" />
                        </div>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">{shipment.destination}</td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium inline-block"
                          style={{ backgroundColor: colors.bg + '20', color: colors.bg, border: `1px solid ${colors.bg}40` }}>
                          {shipment.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right font-medium">
                        <span className="text-[10px] text-muted-foreground align-top leading-none mr-0.5">SAR</span>
                        <span>{shipment.amount.replace("﷼", "")}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-medium mb-2">Shipment Status</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} cx="50%" cy="45%" innerRadius={60} outerRadius={85} paddingAngle={2} dataKey="value" stroke="none">
                  {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} itemStyle={{ color: 'hsl(var(--foreground))' }} />
                <Legend verticalAlign="bottom" height={70} content={(props) => {
                  const { payload } = props;
                  return (
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-2 mt-4">
                      {payload?.map((entry, index) => (
                        <li key={`item-${index}`} className="flex items-center text-xs">
                          <span className="w-2.5 h-2.5 rounded-full mr-2 shrink-0" style={{ backgroundColor: entry.color }} />
                          <span className="text-muted-foreground mr-1 truncate">{entry.value}</span>
                          <span className="font-medium">{entry.payload?.value}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance Overview + Pending Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
          <h3 className="text-sm font-medium mb-5">Performance Overview</h3>
          <div className="grid grid-cols-2 gap-3 flex-1">
            {performanceMetrics.map((m, i) => (
              <div key={i} className="rounded-xl p-4 flex flex-col gap-2" style={{ backgroundColor: m.bg, border: `1px solid ${m.color}30` }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">{m.label}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${m.up ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}>
                    {m.pct}
                  </span>
                </div>
                <div className="font-bold leading-none" style={{ color: m.color }}>
                  {m.isCurrency ? (
                    <>
                      <span className="text-2xl">{m.display}</span>
                      <span className="text-[11px] font-semibold text-muted-foreground ml-1 block mt-1">SAR</span>
                    </>
                  ) : (
                    <span className="text-3xl">{m.display ?? m.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-medium">Pending Applications</h3>
            <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">View All &rarr;</button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center py-6 text-muted-foreground bg-muted/20 rounded-lg border border-dashed border-border">
            <FileText size={32} className="mb-3 opacity-20" />
            <p className="text-sm">No pending applications</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ title, value, icon, change, trend }: { title: string; value: React.ReactNode; icon: React.ReactNode; change?: string; trend?: "up" | "down" }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:border-primary/30 transition-all hover:bg-card/80 group">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">{title}</p>
          <div className="text-2xl font-bold tracking-tight">{value}</div>
        </div>
        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      {change ? (
        <p className={`text-xs mt-auto ${trend === 'down' ? 'text-destructive' : 'text-emerald-500'}`}>{change}</p>
      ) : (
        <div className="h-4" />
      )}
    </div>
  );
}
