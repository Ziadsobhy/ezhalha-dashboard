import { motion } from "framer-motion";
import { CreditCard, ArrowUpRight, ArrowDownRight, RotateCcw } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const revenueData = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 35000 },
  { name: "Mar", revenue: 15000 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 120000 },
  { name: "Jun", revenue: 0 },
];

const statusData = [
  { name: "Paid", value: 45, color: "#16a34a" },
  { name: "Pending", value: 16, color: "#7c3aed" },
  { name: "Refunded", value: 2, color: "#dc2626" },
];

const transactions = [
  { id: "INV-2024-001", client: "Al-Riyadh Logistics", type: "Shipment Payment", amount: "﷼838.41", status: "Paid", date: "Oct 24, 2024" },
  { id: "INV-2024-002", client: "Saudi Fresh Co.", type: "Bulk Shipping", amount: "﷼1,200.00", status: "Pending", date: "Oct 23, 2024" },
  { id: "REF-2024-001", client: "Jeddah Traders", type: "Refund", amount: "﷼-278.19", status: "Refunded", date: "Oct 20, 2024" },
  { id: "INV-2024-003", client: "Dammam Exports", type: "Shipment Payment", amount: "﷼450.00", status: "Paid", date: "Oct 19, 2024" },
  { id: "INV-2024-004", client: "Red Sea Importers", type: "Shipment Payment", amount: "﷼120.00", status: "Pending", date: "Oct 18, 2024" },
  { id: "INV-2024-005", client: "Global Imports", type: "Shipment Payment", amount: "﷼838.41", status: "Paid", date: "Oct 15, 2024" },
];

export default function FinancePage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><CreditCard size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Total Revenue</p>
            <p className="text-xl font-bold">﷼124,433</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><ArrowUpRight size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Monthly Revenue</p>
            <p className="text-xl font-bold">﷼0</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg"><CreditCard size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Pending Payments</p>
            <p className="text-xl font-bold">16</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-lg"><RotateCcw size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Refunds</p>
            <p className="text-xl font-bold">0</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm relative overflow-hidden">
          <h3 className="text-sm font-medium text-muted-foreground mb-6">Monthly Revenue</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(val) => `﷼${val/1000}k`} />
                <RechartsTooltip cursor={{ fill: 'hsl(var(--accent))', opacity: 0.4 }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Payment Status</h3>
          <div className="h-[250px] w-full flex items-center justify-center">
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
                <RechartsTooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm flex flex-col">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-medium">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-muted-foreground text-left">
                <th className="py-3 px-4 font-medium">Transaction ID</th>
                <th className="py-3 px-4 font-medium">Client</th>
                <th className="py-3 px-4 font-medium">Type</th>
                <th className="py-3 px-4 font-medium">Amount</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-muted-foreground">{tx.id}</td>
                  <td className="py-3 px-4 font-medium">{tx.client}</td>
                  <td className="py-3 px-4 text-muted-foreground">{tx.type}</td>
                  <td className={`py-3 px-4 font-medium ${tx.amount.startsWith('-') ? 'text-rose-500' : 'text-foreground'}`}>{tx.amount}</td>
                  <td className="py-3 px-4">
                    {tx.status === 'Paid' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#16a34a]/20 text-[#16a34a] border border-[#16a34a]/30">Paid</span>}
                    {tx.status === 'Pending' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#7c3aed]/20 text-[#7c3aed] border border-[#7c3aed]/30">Pending</span>}
                    {tx.status === 'Refunded' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#dc2626]/20 text-[#dc2626] border border-[#dc2626]/30">Refunded</span>}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
