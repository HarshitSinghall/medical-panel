import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const meta = {
  '/': { title: 'Dashboard' },
  '/customers': { title: 'Customers', subtitle: 'Your patient & customer relationships' },
  '/invoices': { title: 'Invoices', subtitle: 'Upload bills — auto-schedule refill reminders' },
  '/followups': { title: 'Follow-ups', subtitle: 'Refill reminders & adherence tracking' },
  '/deliveries': { title: 'Deliveries', subtitle: 'Orders & delivery tracking' },
  '/medicines': { title: 'Medicines', subtitle: 'Catalogue & stock information' },
  '/agent': { title: 'WhatsApp Agent', subtitle: 'AI automation & message activity' },
  '/knowledge': { title: 'Knowledge Base', subtitle: 'What your chatbot knows' },
};

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { title, subtitle } = meta[location.pathname] || { title: 'MedCRM' };

  return (
    <div className="min-h-screen bg-gray-50/80">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-[272px] min-h-screen flex flex-col">
        <Header title={title} subtitle={subtitle} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="fade-slide-in" key={location.pathname}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
