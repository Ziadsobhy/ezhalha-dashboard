import { motion } from "framer-motion";
import { Package, Search, Plus, Filter, MoreHorizontal } from "lucide-react";

const shipments = [
  { id: "EZH690769229", origin: "Riyadh", dest: "Jeddah", status: "Created", weight: "2.5 kg", amount: "﷼838.41", date: "Oct 24, 2024", color: "blue" },
  { id: "EZH851982424", origin: "Dammam", dest: "Riyadh", status: "In Transit", weight: "12.0 kg", amount: "﷼1,200.00", date: "Oct 23, 2024", color: "cyan" },
  { id: "EZH820607679", origin: "Jeddah", dest: "Mecca", status: "Delivered", weight: "0.5 kg", amount: "﷼278.19", date: "Oct 20, 2024", color: "green" },
  { id: "EZH762084725", origin: "Riyadh", dest: "Dammam", status: "Processing", weight: "5.0 kg", amount: "﷼450.00", date: "Oct 19, 2024", color: "yellow" },
  { id: "EZH138277184", origin: "Jubail", dest: "Riyadh", status: "Cancelled", weight: "1.2 kg", amount: "﷼278.19", date: "Oct 18, 2024", color: "red" },
  { id: "EZH992837412", origin: "Jeddah", dest: "Tabuk", status: "Awaiting Payment", weight: "8.5 kg", amount: "﷼838.41", date: "Oct 15, 2024", color: "purple" },
  { id: "EZH445582310", origin: "Riyadh", dest: "Jeddah", status: "Awaiting Payment", weight: "3.2 kg", amount: "﷼340.50", date: "Oct 14, 2024", color: "purple" },
  { id: "EZH112233445", origin: "Medina", dest: "Jeddah", status: "Awaiting Payment", weight: "1.0 kg", amount: "﷼120.00", date: "Oct 12, 2024", color: "purple" },
];

const getStatusColor = (color: string) => {
  switch(color) {
    case 'green': return { bg: '#16a34a', text: '#dcfce7' };
    case 'purple': return { bg: '#7c3aed', text: '#f3e8ff' };
    case 'cyan': return { bg: '#0891b2', text: '#cffafe' };
    case 'yellow': return { bg: '#ca8a04', text: '#fef08a' };
    case 'red': return { bg: '#dc2626', text: '#fee2e2' };
    case 'blue': return { bg: '#2563eb', text: '#dbeafe' };
    default: return { bg: '#64748b', text: '#f8fafc' };
  }
};

export default function ShipmentsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><Package size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Total Shipments</p>
            <p className="text-xl font-bold">32</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 text-cyan-500 rounded-lg"><Package size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">In Transit</p>
            <p className="text-xl font-bold">1</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><Package size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Delivered</p>
            <p className="text-xl font-bold">1</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg"><Package size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Awaiting Payment</p>
            <p className="text-xl font-bold">16</p>
          </div>
        </div>
      </div>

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
              <Filter size={14} />
              Status
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center shadow-sm">
            <Plus size={16} />
            New Shipment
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
              {shipments.map((shipment, i) => {
                const colors = getStatusColor(shipment.color);
                return (
                  <tr key={i} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-primary cursor-pointer hover:underline">{shipment.id}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <span>{shipment.origin}</span>
                        <span className="text-border">→</span>
                        <span>{shipment.dest}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span 
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium inline-block"
                        style={{ backgroundColor: colors.bg + '20', color: colors.bg, border: `1px solid ${colors.bg}40` }}
                      >
                        {shipment.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{shipment.weight}</td>
                    <td className="py-3 px-4 font-medium">{shipment.amount}</td>
                    <td className="py-3 px-4 text-muted-foreground">{shipment.date}</td>
                    <td className="py-3 px-4 text-right">
                      <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"><MoreHorizontal size={16} /></button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
