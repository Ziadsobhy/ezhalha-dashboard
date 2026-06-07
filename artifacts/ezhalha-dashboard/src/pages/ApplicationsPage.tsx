import { motion } from "framer-motion";
import { FileText, CheckCircle2, XCircle, Search } from "lucide-react";

const applications = [
  { id: "APP-9821", applicant: "Khalid Nasser", company: "Saudi Fresh Co.", applied: "Oct 12, 2024", decision: "Approved", reviewer: "Ali Al-Saud" },
  { id: "APP-9810", applicant: "Hassan Bakhsh", company: "Jeddah Traders", applied: "Oct 10, 2024", decision: "Approved", reviewer: "Ali Al-Saud" },
  { id: "APP-9799", applicant: "Majed Al-Fassi", company: "Global Imports", applied: "Oct 05, 2024", decision: "Rejected", reviewer: "Fatima Hassan" },
  { id: "APP-9750", applicant: "Fahad Al-Otaibi", company: "Al-Riyadh Logistics", applied: "Sep 28, 2024", decision: "Approved", reviewer: "Fatima Hassan" }
];

export default function ApplicationsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg"><FileText size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Pending</p>
            <p className="text-xl font-bold">0</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg"><CheckCircle2 size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Approved</p>
            <p className="text-xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-lg"><XCircle size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Rejected</p>
            <p className="text-xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg"><FileText size={20} /></div>
          <div>
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-xl font-bold">7</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <FileText size={32} className="text-muted-foreground opacity-50" />
        </div>
        <h3 className="text-lg font-medium mb-1">No pending applications</h3>
        <p className="text-sm text-muted-foreground max-w-md">All client applications have been reviewed. New applications will appear here when submitted.</p>
      </div>

      <h3 className="text-lg font-medium mt-8 mb-4">Recent Decisions</h3>
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-muted-foreground text-left">
                <th className="py-3 px-4 font-medium">ID</th>
                <th className="py-3 px-4 font-medium">Applicant</th>
                <th className="py-3 px-4 font-medium">Company</th>
                <th className="py-3 px-4 font-medium">Applied Date</th>
                <th className="py-3 px-4 font-medium">Decision</th>
                <th className="py-3 px-4 font-medium text-right">Reviewed By</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-muted-foreground">{app.id}</td>
                  <td className="py-3 px-4 font-medium">{app.applicant}</td>
                  <td className="py-3 px-4 text-muted-foreground">{app.company}</td>
                  <td className="py-3 px-4 text-muted-foreground">{app.applied}</td>
                  <td className="py-3 px-4">
                    {app.decision === 'Approved' ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#16a34a]/20 text-[#16a34a] border border-[#16a34a]/30 flex items-center w-fit gap-1"><CheckCircle2 size={12}/> Approved</span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#dc2626]/20 text-[#dc2626] border border-[#dc2626]/30 flex items-center w-fit gap-1"><XCircle size={12}/> Rejected</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right text-muted-foreground">{app.reviewer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
