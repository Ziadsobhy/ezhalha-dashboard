import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Search, Plus, Filter, MoreHorizontal } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, Legend,
} from "recharts";

const shipments = [
  { id: "EZH690769229", origin: "Riyadh",  dest: "Jeddah",  status: "Created",          weight: "2.5 kg",  amount: "﷼838.41",   date: "Oct 24, 2024", color: "blue"   },
  { id: "EZH851982424", origin: "Dammam",  dest: "Riyadh",  status: "In Transit",       weight: "12.0 kg", amount: "﷼1,200.00", date: "Oct 23, 2024", color: "cyan"   },
  { id: "EZH820607679", origin: "Jeddah",  dest: "Mecca",   status: "Delivered",        weight: "0.5 kg",  amount: "﷼278.19",   date: "Oct 20, 2024", color: "green"  },
  { id: "EZH762084725", origin: "Riyadh",  dest: "Dammam",  status: "Processing",       weight: "5.0 kg",  amount: "﷼450.00",   date: "Oct 19, 2024", color: "yellow" },
  { id: "EZH138277184", origin: "Jubail",  dest: "Riyadh",  status: "Cancelled",        weight: "1.2 kg",  amount: "﷼278.19",   date: "Oct 18, 2024", color: "red"    },
  { id: "EZH992837412", origin: "Jeddah",  dest: "Tabuk",   status: "Awaiting Payment", weight: "8.5 kg",  amount: "﷼838.41",   date: "Oct 15, 2024", color: "purple" },
  { id: "EZH445582310", origin: "Riyadh",  dest: "Jeddah",  status: "Awaiting Payment", weight: "3.2 kg",  amount: "﷼340.50",   date: "Oct 14, 2024", color: "purple" },
  { id: "EZH112233445", origin: "Medina",  dest: "Jeddah",  status: "Awaiting Payment", weight: "1.0 kg",  amount: "﷼120.00",   date: "Oct 12, 2024", color: "purple" },
];

const getStatusColor = (color: string) => {
  switch (color) {
    case "green":  return { bg: "#16a34a" };
    case "purple": return { bg: "#7c3aed" };
    case "cyan":   return { bg: "#0891b2" };
    case "yellow": return { bg: "#ca8a04" };
    case "red":    return { bg: "#dc2626" };
    case "blue":   return { bg: "#2563eb" };
    default:       return { bg: "#64748b" };
  }
};

const volumeData: Record<string, { name: string; shipments: number }[]> = {
  "3M": [
    { name: "Apr", shipments: 0  },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0  },
  ],
  "6M": [
    { name: "Jan", shipments: 0  },
    { name: "Feb", shipments: 10 },
    { name: "Mar", shipments: 2  },
    { name: "Apr", shipments: 0  },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0  },
  ],
  "1Y": [
    { name: "Jul", shipments: 3  },
    { name: "Aug", shipments: 7  },
    { name: "Sep", shipments: 5  },
    { name: "Oct", shipments: 12 },
    { name: "Nov", shipments: 4  },
    { name: "Dec", shipments: 8  },
    { name: "Jan", shipments: 0  },
    { name: "Feb", shipments: 10 },
    { name: "Mar", shipments: 2  },
    { name: "Apr", shipments: 0  },
    { name: "May", shipments: 18 },
    { name: "Jun", shipments: 0  },
  ],
};

const deliveryTrendData: Record<string, { name: string; delivered: number; cancelled: number }[]> = {
  "3M": [
    { name: "Apr", delivered: 0, cancelled: 0 },
    { name: "May", delivered: 1, cancelled: 1 },
    { name: "Jun", delivered: 0, cancelled: 0 },
  ],
  "6M": [
    { name: "Jan", delivered: 0, cancelled: 0 },
    { name: "Feb", delivered: 3, cancelled: 1 },
    { name: "Mar", delivered: 1, cancelled: 0 },
    { name: "Apr", delivered: 0, cancelled: 0 },
    { name: "May", delivered: 1, cancelled: 1 },
    { name: "Jun", delivered: 0, cancelled: 0 },
  ],
  "1Y": [
    { name: "Jul", delivered: 2, cancelled: 1 },
    { name: "Aug", delivered: 5, cancelled: 2 },
    { name: "Sep", delivered: 4, cancelled: 1 },
    { name: "Oct", delivered: 8, cancelled: 3 },
    { name: "Nov", delivered: 3, cancelled: 1 },
    { name: "Dec", delivered: 6, cancelled: 2 },
    { name: "Jan", delivered: 0, cancelled: 0 },
    { name: "Feb", delivered: 3, cancelled: 1 },
    { name: "Mar", delivered: 1, cancelled: 0 },
    { name: "Apr", delivered: 0, cancelled: 0 },
    { name: "May", delivered: 1, cancelled: 1 },
    { name: "Jun", delivered: 0, cancelled: 0 },
  ],
};

const statusPieData = [
  { name: "Awaiting Payment", value: 16, color: "hsl(var(--chart-1))" },
  { name: "Created",          value: 11, color: "hsl(var(--chart-2))" },
  { name: "Cancelled",        value: 2,  color: "hsl(var(--chart-3))" },
  { name: "Processing",       value: 1,  color: "hsl(var(--chart-4))" },
  { name: "In Transit",       value: 1,  color: "hsl(var(--chart-5))" },
  { name: "Delivered",        value: 1,  color: "hsl(var(--chart-6))" },
];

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

export default function ShipmentsPage() {
  const [volumePeriod, setVolumePeriod] = useState("6M");
  const [trendPeriod, setTrendPeriod] = useState("6M");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><Package size={20} /></div>
          <div><p className="text-xs text-muted-foreground">Total Shipments</p><p className="text-xl font-bold">32</p></div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 text-cyan-500 rounded-lg"><Package size={20} /></div>
          <div><p className="text-xs text-muted-foreground">In Transit</p><p className="text-xl font-bold">1</p></div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><Package size={20} /></div>
          <div><p className="text-xs text-muted-foreground">Delivered</p><p className="text-xl font-bold">1</p></div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg"><Package size={20} /></div>
          <div><p className="text-xs text-muted-foreground">Awaiting Payment</p><p className="text-xl font-bold">16</p></div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Volume Bar Chart */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-medium text-muted-foreground">Shipment Volume</h3>
            <PeriodSelector periods={["3M", "6M", "1Y"]} active={volumePeriod} onChange={setVolumePeriod} />
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData[volumePeriod]} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                <Bar dataKey="shipments" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delivery vs Cancelled Line Chart */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-medium text-muted-foreground">Delivered vs Cancelled</h3>
            <PeriodSelector periods={["3M", "6M", "1Y"]} active={trendPeriod} onChange={setTrendPeriod} />
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={deliveryTrendData[trendPeriod]} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} allowDecimals={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="delivered" stroke="#16a34a" strokeWidth={2} dot={{ r: 3, fill: '#16a34a' }} name="Delivered" />
                <Line type="monotone" dataKey="cancelled"  stroke="#dc2626" strokeWidth={2} dot={{ r: 3, fill: '#dc2626'  }} name="Cancelled"  strokeDasharray="4 2" />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Donut */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Status Breakdown</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusPieData} cx="50%" cy="45%" innerRadius={50} outerRadius={72} paddingAngle={2} dataKey="value" stroke="none">
                  {statusPieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                <Legend verticalAlign="bottom" height={50} content={(props) => (
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2">
                    {props.payload?.map((e, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[10px]">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: e.color }} />
                        <span className="text-muted-foreground truncate">{e.value}</span>
                        <span className="font-medium">{e.payload?.value}</span>
                      </li>
                    ))}
                  </ul>
                )} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search ID, city..."
                className="w-full h-9 rounded-md border border-border bg-background pl-9 pr-4 text-sm outline-none focus:border-primary transition-all"
              />
            </div>
            <button className="flex items-center gap-2 px-3 h-9 border border-border bg-background text-foreground rounded-md text-sm hover:bg-muted transition-colors">
              <Filter size={14} /> Status
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center shadow-sm">
            <Plus size={16} /> New Shipment
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-muted-foreground text-left">
                <th className="py-3 px-4 font-medium">Tracking ID</th>
                <th className="py-3 px-4 font-medium">Origin → Dest</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Weight</th>
                <th className="py-3 px-4 font-medium">Amount</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map((s, i) => {
                const c = getStatusColor(s.color);
                return (
                  <tr key={i} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-primary cursor-pointer hover:underline">{s.id}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <span>{s.origin}</span>
                        <span className="text-border">→</span>
                        <span>{s.dest}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium inline-block"
                        style={{ backgroundColor: c.bg + '20', color: c.bg, border: `1px solid ${c.bg}40` }}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{s.weight}</td>
                    <td className="py-3 px-4 font-medium">{s.amount}</td>
                    <td className="py-3 px-4 text-muted-foreground">{s.date}</td>
                    <td className="py-3 px-4 text-right">
                      <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
