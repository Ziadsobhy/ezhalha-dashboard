import { motion } from "framer-motion";
import { Search, Plus, MapPin, Phone, Building2, Pencil, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const clients = [
  { id: 1, company: "Al-Riyadh Logistics", contact: "Fahad Al-Otaibi", phone: "+966 50 123 4567", city: "Riyadh", shipments: 124, status: "Active", initials: "RL" },
  { id: 2, company: "Jeddah Traders", contact: "Hassan Bakhsh", phone: "+966 55 987 6543", city: "Jeddah", shipments: 86, status: "Active", initials: "JT" },
  { id: 3, company: "Dammam Exports", contact: "Saleh Al-Ghamdi", phone: "+966 53 456 7890", city: "Dammam", shipments: 12, status: "Pending", initials: "DE" },
  { id: 4, company: "Saudi Fresh Co.", contact: "Khalid Nasser", phone: "+966 54 321 0987", city: "Riyadh", shipments: 340, status: "VIP", initials: "SF" },
  { id: 5, company: "Red Sea Importers", contact: "Youssef Ali", phone: "+966 56 111 2222", city: "Jeddah", shipments: 0, status: "Pending", initials: "RS" }
];

export default function ClientsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><Building2 size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Total Clients</p>
            <p className="text-xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><Building2 size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Active</p>
            <p className="text-xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg"><Building2 size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Pending</p>
            <p className="text-xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg"><Building2 size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">VIP</p>
            <p className="text-xl font-bold">1</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search clients..." 
              className="w-full h-9 rounded-md border border-border bg-background pl-9 pr-4 text-sm outline-none focus:border-primary transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center">
            <Plus size={16} />
            Add Client
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-muted-foreground text-left">
                <th className="py-3 px-4 font-medium w-[60px]"></th>
                <th className="py-3 px-4 font-medium">Company</th>
                <th className="py-3 px-4 font-medium">Contact</th>
                <th className="py-3 px-4 font-medium">Phone</th>
                <th className="py-3 px-4 font-medium">City</th>
                <th className="py-3 px-4 font-medium">Shipments</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-3 px-4">
                    <Avatar className="h-8 w-8 rounded-md border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium rounded-md">{client.initials}</AvatarFallback>
                    </Avatar>
                  </td>
                  <td className="py-3 px-4 font-medium">{client.company}</td>
                  <td className="py-3 px-4 text-muted-foreground">{client.contact}</td>
                  <td className="py-3 px-4 text-muted-foreground flex items-center gap-1"><Phone size={12}/>{client.phone}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin size={12}/>{client.city}</div>
                  </td>
                  <td className="py-3 px-4 font-medium">{client.shipments}</td>
                  <td className="py-3 px-4">
                    {client.status === 'Active' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#16a34a]/20 text-[#16a34a] border border-[#16a34a]/30">Active</span>}
                    {client.status === 'Pending' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ca8a04]/20 text-[#ca8a04] border border-[#ca8a04]/30">Pending</span>}
                    {client.status === 'VIP' && <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#9333ea]/20 text-[#9333ea] border border-[#9333ea]/30">VIP</span>}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded transition-colors"><Pencil size={14} /></button>
                      <button className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
