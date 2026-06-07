import { motion } from "framer-motion";
import { Search, Plus, Pencil, Trash2, Shield, User, Briefcase, Star, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const users = [
  { id: 1, name: "Ali Al-Saud", email: "ali@ezhalha.com", role: "Admin", status: "Active", joined: "Jan 12, 2024", initials: "AA" },
  { id: 2, name: "Fatima Hassan", email: "fatima@ezhalha.com", role: "Manager", status: "Active", joined: "Feb 05, 2024", initials: "FH" },
  { id: 3, name: "Omar Khalid", email: "omar@logistics.sa", role: "Client", status: "Active", joined: "Mar 18, 2024", initials: "OK" },
  { id: 4, name: "Sara Ahmed", email: "sara@ezhalha.com", role: "Agent", status: "Inactive", joined: "Apr 02, 2024", initials: "SA" },
  { id: 5, name: "Majed Al-Fassi", email: "majed@global.sa", role: "Client", status: "Active", joined: "May 20, 2024", initials: "MA" },
  { id: 6, name: "Noura Saeed", email: "noura@ezhalha.com", role: "Agent", status: "Active", joined: "Jun 11, 2024", initials: "NS" }
];

export default function UsersPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><Users size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Total Users</p>
            <p className="text-xl font-bold">6</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><User size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Active</p>
            <p className="text-xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg"><Shield size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Admins</p>
            <p className="text-xl font-bold">1</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-lg"><User size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Suspended</p>
            <p className="text-xl font-bold">0</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search users..." 
              className="w-full h-9 rounded-md border border-border bg-background pl-9 pr-4 text-sm outline-none focus:border-primary transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center">
            <Plus size={16} />
            Add User
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-muted-foreground text-left">
                <th className="py-3 px-4 font-medium w-[60px]"></th>
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Role</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Joined</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-3 px-4">
                    <Avatar className="h-8 w-8 rounded-full border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">{user.initials}</AvatarFallback>
                    </Avatar>
                  </td>
                  <td className="py-3 px-4 font-medium">{user.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      {user.role === 'Admin' && <Shield size={14} className="text-purple-500" />}
                      {user.role === 'Manager' && <Star size={14} className="text-blue-500" />}
                      {user.role === 'Client' && <Briefcase size={14} className="text-orange-500" />}
                      {user.role === 'Agent' && <User size={14} className="text-emerald-500" />}
                      <span>{user.role}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {user.status === 'Active' ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#16a34a]/20 text-[#16a34a] border border-[#16a34a]/30">Active</span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#dc2626]/20 text-[#dc2626] border border-[#dc2626]/30">Inactive</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{user.joined}</td>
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
