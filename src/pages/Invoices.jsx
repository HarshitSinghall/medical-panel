import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Upload, FileText, Pill, CalendarClock, BellRing, CheckCircle2,
  Sparkles, ChevronRight, IndianRupee,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';
import { invoices } from '../data/mockData';
import { inr, formatDate, relativeDay } from '../lib/utils';

// Refill date = purchase date + supply duration; reminder fires 7 days earlier.
function refillInfo(invoiceDate, durationDays) {
  const refill = new Date(invoiceDate);
  refill.setDate(refill.getDate() + durationDays);
  const reminder = new Date(refill);
  reminder.setDate(reminder.getDate() - 7);
  return {
    refill: refill.toISOString().slice(0, 10),
    reminder: reminder.toISOString().slice(0, 10),
  };
}

export default function Invoices() {
  const [dragOver, setDragOver] = useState(false);
  const [selected, setSelected] = useState(null);

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    toast.success('Invoice received — AI is extracting medicines & durations…');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Upload + how it works */}
      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="text-[15px] font-bold text-gray-900 flex items-center gap-2 mb-1">
            <Upload size={16} className="text-primary-600" /> Upload Invoice
          </h3>
          <p className="text-[12px] text-gray-400 mb-4">PDF, image or CSV of a customer bill.</p>

          <label
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            className={`flex flex-col items-center justify-center w-full py-10 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
              dragOver ? 'border-primary-500 bg-primary-50/50' : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50/30'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mb-3 shadow-sm">
              <Upload size={24} className="text-primary-500" />
            </div>
            <span className="text-[13px] font-semibold text-gray-700">Drop invoice here</span>
            <span className="text-[12px] text-gray-400 mt-0.5">or click to browse</span>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.csv"
              className="hidden"
              onChange={() => toast.success('Invoice received — AI is extracting medicines & durations…')}
            />
          </label>
        </Card>

        <Card className="p-6">
          <h3 className="text-[13px] font-bold text-gray-900 flex items-center gap-2 mb-4">
            <Sparkles size={15} className="text-primary-600" /> How auto-reminders work
          </h3>
          <ol className="space-y-3">
            {[
              { icon: FileText, t: 'Read the bill', d: 'AI extracts each medicine, quantity & dosage.' },
              { icon: CalendarClock, t: 'Estimate supply', d: 'Calculates how many days the medicine will last.' },
              { icon: BellRing, t: 'Schedule reminder', d: 'WhatsApp reminder is queued 7 days before it runs out.' },
            ].map((s, i) => (
              <li key={i} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                  <s.icon size={15} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-gray-800">{s.t}</p>
                  <p className="text-[12px] text-gray-400">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Recent invoices */}
      <Card className="lg:col-span-2 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-[15px] font-bold text-gray-900">Recent Invoices</h3>
          <span className="text-[12px] text-gray-400">{invoices.length} this week</span>
        </div>
        <div className="divide-y divide-gray-50">
          {invoices.map((inv, i) => (
            <button
              key={inv.id}
              onClick={() => setSelected(inv)}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-primary-50/30 transition-colors text-left cursor-pointer row-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <Avatar name={inv.customer} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-gray-900 truncate">{inv.customer}</p>
                  <span className="text-[11px] text-gray-400">{inv.id}</span>
                </div>
                <p className="text-[12px] text-gray-400">
                  {inv.items.length} medicine{inv.items.length > 1 ? 's' : ''} · {formatDate(inv.date)}
                </p>
              </div>
              <div className="text-right hidden sm:block">
                <p className="font-bold text-gray-900 flex items-center gap-0.5 justify-end"><IndianRupee size={13} />{inv.total}</p>
                <Badge variant={inv.status === 'processed' ? 'success' : 'warning'}>
                  {inv.status === 'processed' ? 'Reminders set' : 'Processing'}
                </Badge>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </button>
          ))}
        </div>
      </Card>

      {/* Invoice detail */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Invoice ${selected?.id || ''}`} maxWidth="max-w-lg">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={selected.customer} />
                <div>
                  <p className="font-bold text-gray-900">{selected.customer}</p>
                  <p className="text-[12px] text-gray-400">{selected.phone}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-extrabold text-gray-900">{inr(selected.total)}</p>
                <p className="text-[12px] text-gray-400">{formatDate(selected.date)}</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Detected medicines & refill schedule</p>
              {selected.items.map((item, idx) => {
                const { refill, reminder } = refillInfo(selected.date, item.durationDays);
                return (
                  <div key={idx} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                        <Pill size={14} className="text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{item.medicine}</p>
                        <p className="text-[11px] text-gray-400">{item.qty} · {item.dosage}</p>
                      </div>
                      <Badge variant="info">{item.durationDays}-day supply</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="bg-gray-50 rounded-lg px-3 py-2">
                        <p className="text-[10px] text-gray-400 font-medium">Runs out</p>
                        <p className="text-[12px] font-semibold text-gray-700">{formatDate(refill)}</p>
                      </div>
                      <div className="bg-amber-50 rounded-lg px-3 py-2 border border-amber-100">
                        <p className="text-[10px] text-amber-600 font-medium flex items-center gap-1"><BellRing size={10} /> Reminder</p>
                        <p className="text-[12px] font-semibold text-amber-700">{relativeDay(reminder)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
              <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
              <p className="text-[12px] text-emerald-700 font-medium">
                Refill reminders are scheduled automatically. View them under Follow-ups.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
