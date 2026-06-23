import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Bot, MessageSquare, Zap, Phone, Settings2, CheckCircle2,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import StatCard from '../components/ui/StatCard';
import { agents as seed } from '../data/mockData';

const automationColor = {
  'Follow-ups': 'amber', 'Knowledge Base': 'info',
  'Deliveries': 'primary', 'Broadcast': 'violet',
};

export default function Agent() {
  const [agents, setAgents] = useState(seed);

  const toggle = (id) => {
    setAgents((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const status = a.status === 'active' ? 'inactive' : 'active';
        toast.success(`${a.name} ${status === 'active' ? 'activated' : 'paused'}`);
        return { ...a, status, lastActive: status === 'active' ? 'just now' : a.lastActive };
      })
    );
  };

  const activeCount = agents.filter((a) => a.status === 'active').length;
  const totalMessages = agents.reduce((s, a) => s + a.messages, 0);

  return (
    <div className="space-y-5">
      {/* Connection banner */}
      <Card className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
            <Phone size={22} className="text-emerald-600" />
          </div>
          <div>
            <p className="font-bold text-gray-900 flex items-center gap-2">
              WhatsApp Business connected
              <CheckCircle2 size={15} className="text-emerald-500" />
            </p>
            <p className="text-[13px] text-gray-400">+91 98765 00001 · MedStore Pharmacy</p>
          </div>
        </div>
        <Badge variant="success"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online</Badge>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={Bot} label="Active agents" value={`${activeCount}/${agents.length}`} color="primary" />
        <StatCard icon={MessageSquare} label="Messages handled" value={totalMessages.toLocaleString('en-IN')} color="violet" />
        <StatCard icon={Zap} label="Avg. response" value="1.2" suffix="sec" color="amber" />
      </div>

      {/* Agent cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((a, i) => (
          <Card key={a.id} className="p-5 row-in" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${a.status === 'active' ? 'bg-primary-50' : 'bg-gray-100'}`}>
                  <Bot size={20} className={a.status === 'active' ? 'text-primary-600' : 'text-gray-400'} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{a.name}</p>
                  <p className="text-[11px] text-gray-400">{a.id} · {a.lastActive}</p>
                </div>
              </div>
              {/* Toggle */}
              <button
                onClick={() => toggle(a.id)}
                className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${a.status === 'active' ? 'bg-primary-600' : 'bg-gray-300'}`}
                title={a.status === 'active' ? 'Pause agent' : 'Activate agent'}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${a.status === 'active' ? 'translate-x-5' : ''}`} />
              </button>
            </div>

            <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2 min-h-[40px]">{a.description}</p>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <Badge variant={automationColor[a.automation] || 'neutral'}>
                <Settings2 size={11} /> {a.automation}
              </Badge>
              <span className="text-[12px] text-gray-400">
                <span className="font-bold text-gray-700">{a.messages.toLocaleString('en-IN')}</span> messages
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
