import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import UsersDashboard from "./pages/Users";
import Models from "./pages/Models";
import Playground from "./pages/Playground";
import BillingPage from "./pages/Billing";
import LogsPage from "./pages/Logs";
import SettingsPage from "./pages/Settings";
import Sidebar from "./components/sidebar";

export default function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-[#0f172a]">
      {/* Sidebar */}
      <Sidebar activeItem={currentPage} onItemClick={setCurrentPage} />
      
      {/* Main Content Area */}
      <div className="md:ml-64">
        {currentPage === 'Dashboard' && < Dashboard/>}
        {currentPage === 'Users' && <UsersDashboard />}
        {currentPage === 'Models' && <Models />}
        {currentPage === 'Playground' && <Playground />}
        {currentPage === 'Billing' && <BillingPage />}
        {currentPage === 'Logs' && <LogsPage />}
        {currentPage === 'Settings' && <SettingsPage />}
      </div>
    </div>
  );
}