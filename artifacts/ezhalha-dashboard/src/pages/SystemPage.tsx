import { motion } from "framer-motion";
import { Settings, Bell, Shield, Key, Server, Database, Activity, Clock } from "lucide-react";

export default function SystemPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2 }}
      className="p-8 space-y-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Settings size={20} />
              </div>
              <div>
                <h4 className="font-medium">General Settings</h4>
                <p className="text-sm text-muted-foreground">Basic platform configuration and branding</p>
              </div>
            </div>
            <button className="px-4 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors">Configure</button>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Bell size={20} />
              </div>
              <div>
                <h4 className="font-medium">Notifications</h4>
                <p className="text-sm text-muted-foreground">Email, SMS and push notification templates</p>
              </div>
            </div>
            <button className="px-4 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors">Configure</button>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div>
                <h4 className="font-medium">Security</h4>
                <p className="text-sm text-muted-foreground">Password policies and 2FA settings</p>
              </div>
            </div>
            <button className="px-4 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors">Configure</button>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Key size={20} />
              </div>
              <div>
                <h4 className="font-medium">API Access</h4>
                <p className="text-sm text-muted-foreground">Manage API keys and webhooks for integration</p>
              </div>
            </div>
            <button className="px-4 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-muted transition-colors">Configure</button>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
              <Server size={16} className="text-primary"/>
              System Status
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity size={14} /> Server Health
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-sm font-medium text-emerald-500">Operational</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pb-3 border-b border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} /> Uptime
                </div>
                <div className="text-sm font-medium">99.98%</div>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Settings size={14} /> Version
                </div>
                <div className="text-sm font-medium font-mono text-muted-foreground">v2.4.1-stable</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Database size={14} /> Last Backup
                </div>
                <div className="text-sm font-medium">2 hours ago</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
