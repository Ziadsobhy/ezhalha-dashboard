import { motion } from "framer-motion";
import { FileText, ShieldAlert, Truck, RefreshCcw, Eye, Pencil, RotateCcw } from "lucide-react";

export default function PoliciesPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col group hover:border-primary/30 transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <FileText size={24} />
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Updated Oct 12, 2024</span>
          </div>
          <h3 className="text-lg font-medium mb-2">Terms of Service</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">Governs the relationship between Ezhalha and its users, outlining rules, responsibilities, and dispute resolution.</p>
          <div className="flex items-center gap-3 pt-4 border-t border-border/50 mt-auto">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"><Eye size={16}/> View</button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"><Pencil size={16}/> Edit</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col group hover:border-primary/30 transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <ShieldAlert size={24} />
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Updated Sep 01, 2024</span>
          </div>
          <h3 className="text-lg font-medium mb-2">Privacy Policy</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">Details how user data is collected, processed, and protected in compliance with local regulations.</p>
          <div className="flex items-center gap-3 pt-4 border-t border-border/50 mt-auto">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"><Eye size={16}/> View</button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"><Pencil size={16}/> Edit</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col group hover:border-primary/30 transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <Truck size={24} />
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Updated Oct 20, 2024</span>
          </div>
          <h3 className="text-lg font-medium mb-2">Shipping Policy</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">Defines delivery timelines, allowed items, dimension limits, and insurance terms for shipments.</p>
          <div className="flex items-center gap-3 pt-4 border-t border-border/50 mt-auto">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"><Eye size={16}/> View</button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"><Pencil size={16}/> Edit</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col group hover:border-primary/30 transition-colors">
          <div className="flex items-start justify-between mb-4">
            <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <RotateCcw size={24} />
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Updated Aug 15, 2024</span>
          </div>
          <h3 className="text-lg font-medium mb-2">Refund Policy</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">Conditions and processes for handling payment disputes, lost shipments, and financial compensation.</p>
          <div className="flex items-center gap-3 pt-4 border-t border-border/50 mt-auto">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors"><Eye size={16}/> View</button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"><Pencil size={16}/> Edit</button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
