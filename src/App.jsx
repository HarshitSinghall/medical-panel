import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Invoices from './pages/Invoices';
import Followups from './pages/Followups';
import Deliveries from './pages/Deliveries';
import Medicines from './pages/Medicines';
import Agent from './pages/Agent';
import Knowledge from './pages/Knowledge';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '14px',
            padding: '14px 20px',
            fontSize: '14px',
            fontFamily: 'Inter, system-ui, sans-serif',
            boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)',
          },
          success: { iconTheme: { primary: '#0d9488', secondary: '#f0fdfa' } },
        }}
      />
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/followups" element={<Followups />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/agent" element={<Agent />} />
          <Route path="/knowledge" element={<Knowledge />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
