import { Link } from 'react-router-dom';
import {
  Users, BellRing, Truck, MessageSquare, ArrowRight,
  TrendingUp, Clock, CheckCircle2, AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import {
  customers, followups, deliveries, messagesSeries, refillFunnel,
} from '../data/mockData';
import { relativeDay, daysUntil } from '../lib/utils';

export default function Dashboard() {
  const dueFollowups = followups
    .filter((f) => f.status === 'due')
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate));
  const upcoming = followups
    .filter((f) => f.status === 'scheduled')
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate))
    .slice(0, 4);
  const activeDeliveries = deliveries.filter(
    (d) => d.status === 'pending' || d.status === 'packed' || d.status === 'out_for_delivery'
  );

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-emerald-800 p-6 sm:p-8 text-white">
        <div className="relative z-10 max-w-lg">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Good day, Admin 👋</h1>
          <p className="mt-2 text-primary-100/90 text-sm sm:text-base">
            You have <span className="font-bold text-white">{dueFollowups.length} refill reminders due</span> and{' '}
            <span className="font-bold text-white">{activeDeliveries.length} active deliveries</span> today.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/followups" className="inline-flex items-center gap-2 bg-white text-primary-700 text-[13px] font-bold px-4 py-2.5 rounded-xl hover:bg-primary-50 transition-colors">
              <BellRing size={15} /> Review Follow-ups
            </Link>
            <Link to="/invoices" className="inline-flex items-center gap-2 bg-white/15 text-white text-[13px] font-bold px-4 py-2.5 rounded-xl hover:bg-white/25 transition-colors backdrop-blur-sm">
              Upload Invoice
            </Link>
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/[0.06] rounded-full" />
        <div className="absolute -bottom-16 -right-8 w-56 h-56 bg-white/[0.04] rounded-full" />
        <div className="absolute top-6 right-40 w-20 h-20 bg-white/[0.05] rounded-full" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Customers" value={customers.length * 47 + 12} change={8} color="primary" />
        <StatCard icon={BellRing} label="Reminders Due" value={dueFollowups.length} change={-3} color="amber" />
        <StatCard icon={Truck} label="Active Deliveries" value={activeDeliveries.length} change={12} color="blue" />
        <StatCard icon={MessageSquare} label="Messages (7d)" value="2,010" change={18} color="violet" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[15px] font-bold text-gray-900">WhatsApp Activity</h3>
              <p className="text-[12px] text-gray-400">Messages sent vs. customer replies</p>
            </div>
            <Badge variant="success"><TrendingUp size={12} /> +18% this week</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={messagesSeries} margin={{ left: -20, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="gSent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gRep" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12, boxShadow: '0 8px 24px -8px rgba(0,0,0,0.15)' }}
              />
              <Area type="monotone" dataKey="sent" stroke="#0d9488" strokeWidth={2.5} fill="url(#gSent)" name="Sent" />
              <Area type="monotone" dataKey="replies" stroke="#6366f1" strokeWidth={2.5} fill="url(#gRep)" name="Replies" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Refill funnel */}
        <Card className="p-6">
          <h3 className="text-[15px] font-bold text-gray-900">Refill Funnel</h3>
          <p className="text-[12px] text-gray-400 mb-5">Last 30 days</p>
          <div className="space-y-4">
            {refillFunnel.map((step, i) => {
              const pct = Math.round((step.value / refillFunnel[0].value) * 100);
              const tones = ['bg-primary-500', 'bg-blue-500', 'bg-emerald-500'];
              return (
                <div key={step.name}>
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="font-medium text-gray-600">{step.name}</span>
                    <span className="font-bold text-gray-900">{step.value}</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${tones[i]}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-[12px] text-gray-500">
              <span className="font-bold text-emerald-600">57%</span> of reminders converted to a reorder.
            </p>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Due now */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="text-[15px] font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-500" /> Reminders Due Now
            </h3>
            <Link to="/followups" className="text-[13px] font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {dueFollowups.map((f) => (
              <div key={f.id} className="flex items-center gap-3 px-6 py-3.5 hover:bg-gray-50/50 transition-colors">
                <Avatar name={f.customer} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{f.customer}</p>
                  <p className="text-[11px] text-gray-400 truncate">{f.medicine}</p>
                </div>
                <Badge variant="danger"><Clock size={11} /> {relativeDay(f.dueDate)}</Badge>
              </div>
            ))}
            {dueFollowups.length === 0 && (
              <p className="text-center text-[13px] text-gray-400 py-10">All caught up 🎉</p>
            )}
          </div>
        </Card>

        {/* Upcoming + deliveries quick */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="text-[15px] font-bold text-gray-900 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-primary-500" /> Upcoming Refills
            </h3>
            <Link to="/followups" className="text-[13px] font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
              Schedule <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {upcoming.map((f) => (
              <div key={f.id} className="flex items-center gap-3 px-6 py-3.5 hover:bg-gray-50/50 transition-colors">
                <Avatar name={f.customer} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{f.customer}</p>
                  <p className="text-[11px] text-gray-400 truncate">{f.medicine} · {f.supplyDays}-day supply</p>
                </div>
                <span className="text-[12px] font-medium text-gray-400 whitespace-nowrap">{relativeDay(f.dueDate)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
