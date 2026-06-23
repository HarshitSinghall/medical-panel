import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  BellRing, Send, Clock, CheckCircle2, CalendarClock, MoreVertical,
  Pill, AlarmClockOff, MessageCircle,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import StatCard from '../components/ui/StatCard';
import { followups as seed } from '../data/mockData';
import { relativeDay, daysUntil, formatDate } from '../lib/utils';

const TABS = [
  { key: 'due', label: 'Due now', icon: BellRing },
  { key: 'scheduled', label: 'Scheduled', icon: CalendarClock },
  { key: 'sent', label: 'Sent', icon: Send },
  { key: 'confirmed', label: 'Reordered', icon: CheckCircle2 },
  { key: 'snoozed', label: 'Snoozed', icon: AlarmClockOff },
];

const statusMeta = {
  due: { variant: 'danger', label: 'Due' },
  scheduled: { variant: 'info', label: 'Scheduled' },
  sent: { variant: 'primary', label: 'Sent' },
  confirmed: { variant: 'success', label: 'Reordered' },
  snoozed: { variant: 'neutral', label: 'Snoozed' },
};

export default function Followups() {
  const [items, setItems] = useState(seed);
  const [tab, setTab] = useState('due');

  const counts = TABS.reduce((acc, t) => {
    acc[t.key] = items.filter((i) => i.status === t.key).length;
    return acc;
  }, {});

  const visible = items
    .filter((i) => i.status === tab)
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate));

  const send = (id) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'sent', sentAt: new Date().toISOString().slice(0, 10) } : i)));
    toast.success('WhatsApp refill reminder sent');
  };
  const sendAllDue = () => {
    const due = items.filter((i) => i.status === 'due').length;
    if (!due) return toast('No reminders are due', { icon: '✅' });
    setItems((prev) => prev.map((i) => (i.status === 'due' ? { ...i, status: 'sent', sentAt: new Date().toISOString().slice(0, 10) } : i)));
    toast.success(`Sent ${due} reminders`);
  };
  const snooze = (id) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'snoozed' } : i)));
    toast('Reminder snoozed for 7 days', { icon: '😴' });
  };

  return (
    <div className="space-y-5">
      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BellRing} label="Due today" value={counts.due} color="amber" />
        <StatCard icon={CalendarClock} label="Scheduled" value={counts.scheduled} color="blue" />
        <StatCard icon={Send} label="Sent this week" value={counts.sent} color="violet" />
        <StatCard icon={CheckCircle2} label="Reordered" value={counts.confirmed} color="emerald" />
      </div>

      {/* Tabs + bulk action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white rounded-xl border border-gray-200 p-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                tab === t.key ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <t.icon size={14} /> {t.label}
              <span className={`ml-0.5 text-[10px] px-1.5 py-0.5 rounded-full ${tab === t.key ? 'bg-primary-100' : 'bg-gray-100'}`}>
                {counts[t.key]}
              </span>
            </button>
          ))}
        </div>
        {tab === 'due' && counts.due > 0 && (
          <Button onClick={sendAllDue}>
            <Send size={15} /> Send all due ({counts.due})
          </Button>
        )}
      </div>

      {/* List */}
      <Card className="overflow-hidden">
        <div className="divide-y divide-gray-50">
          {visible.map((f, i) => {
            const overdue = f.status === 'due' && daysUntil(f.dueDate) < 0;
            return (
              <div
                key={f.id}
                className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors row-in"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <Avatar name={f.customer} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900 truncate">{f.customer}</p>
                  <p className="text-[12px] text-gray-400 flex items-center gap-1.5 truncate">
                    <Pill size={11} /> {f.medicine} · {f.supplyDays}-day supply
                  </p>
                </div>

                <div className="hidden md:block text-right">
                  <p className={`text-[12px] font-semibold ${overdue ? 'text-red-600' : 'text-gray-600'}`}>
                    {f.status === 'sent' ? `Sent ${relativeDay(f.sentAt)}` : `Runs out ${relativeDay(f.dueDate)}`}
                  </p>
                  <p className="text-[11px] text-gray-400">{formatDate(f.dueDate)}</p>
                </div>

                <Badge variant={statusMeta[f.status].variant}>
                  {overdue && <Clock size={11} />}
                  {statusMeta[f.status].label}
                </Badge>

                <div className="flex items-center gap-1">
                  {(f.status === 'due' || f.status === 'scheduled' || f.status === 'snoozed') && (
                    <Button size="sm" onClick={() => send(f.id)}>
                      <Send size={13} /> Send
                    </Button>
                  )}
                  {f.status === 'due' && (
                    <button
                      onClick={() => snooze(f.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                      title="Snooze 7 days"
                    >
                      <AlarmClockOff size={15} />
                    </button>
                  )}
                  {f.status === 'sent' && (
                    <button
                      onClick={() => toast.success(`Opening chat with ${f.customer}`)}
                      className="p-2 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                      title="Open WhatsApp chat"
                    >
                      <MessageCircle size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="text-center py-16">
              <BellRing size={28} className="mx-auto text-gray-200 mb-2" />
              <p className="text-sm text-gray-400">Nothing here right now</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
