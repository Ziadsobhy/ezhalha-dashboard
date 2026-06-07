import { Switch, Route, Router } from "wouter";
import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/Layout";
import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UsersPage";
import ClientsPage from "@/pages/ClientsPage";
import ApplicationsPage from "@/pages/ApplicationsPage";
import ShipmentsPage from "@/pages/ShipmentsPage";
import FinancePage from "@/pages/FinancePage";
import SystemPage from "@/pages/SystemPage";
import PoliciesPage from "@/pages/PoliciesPage";

const queryClient = new QueryClient();

// Optional base path setup if served under a subpath
const base = import.meta.env.BASE_URL === "/" ? "" : import.meta.env.BASE_URL;

function App() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored ? stored === "dark" : true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router base={base}>
          <Layout isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)}>
            <Switch>
              <Route path="/" component={DashboardPage} />
              <Route path="/users" component={UsersPage} />
              <Route path="/clients" component={ClientsPage} />
              <Route path="/applications" component={ApplicationsPage} />
              <Route path="/shipments" component={ShipmentsPage} />
              <Route path="/shipments/tracking">
                {() => <div className="p-8">Shipment Tracking (Coming Soon)</div>}
              </Route>
              <Route path="/finance" component={FinancePage} />
              <Route path="/finance/invoices">
                {() => <div className="p-8">Invoices (Coming Soon)</div>}
              </Route>
              <Route path="/system" component={SystemPage} />
              <Route path="/system/logs">
                {() => <div className="p-8">System Logs (Coming Soon)</div>}
              </Route>
              <Route path="/policies" component={PoliciesPage} />
              <Route>
                <div className="p-8 text-center text-muted-foreground">Page Not Found</div>
              </Route>
            </Switch>
          </Layout>
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
