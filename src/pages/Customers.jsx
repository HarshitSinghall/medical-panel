import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  Search, Plus, Phone, MessageCircle, MapPin, Activity,
  TrendingUp, ShoppingBag, Filter,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';
import { customers } from '../data/mockData';
import { inr, formatDate, relativeDay } from '../lib/utils';

const statusBadge = {
  active: { variant: 'success', label: 'Active' },
  'at-risk': { variant: 'warning', label: 'At risk' },
  inactive: { variant: 'neutral', label: 'Inactive' },
};

export default function Customers() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const matchesQuery =
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.phone.includes(query) ||
        c.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesFilter = filter === 'all' || c.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2.5 border border-gray-200 flex-1 max-w-md">
          <Search size={16} className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, phone or condition…"
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white rounded-xl border border-gray-200 p-1">
            {['all', 'active', 'at-risk', 'inactive'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                  filter === f ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {f === 'at-risk' ? 'At risk' : f}
              </button>
            ))}
          </div>
          <Button onClick={() => toast.success('Add-customer form would open here')}>
            <Plus size={16} /> Add
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-left">
                <th className="px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Conditions</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Last order</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Adherence</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((c, i) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="hover:bg-primary-50/30 transition-colors cursor-pointer row-in"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={c.name} />
                      <div>
                        <p className="font-semibold text-gray-900">{c.name}</p>
                        <p className="text-[12px] text-gray-400">{c.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {c.tags.map((t) => (
                        <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-gray-500 text-[13px]">{relativeDay(c.lastOrder)}</td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${c.adherence >= 75 ? 'bg-emerald-500' : c.adherence >= 50 ? 'bg-amber-400' : 'bg-red-400'}`}
                          style={{ width: `${c.adherence}%` }}
                        />
                      </div>
                      <span className="text-[12px] font-semibold text-gray-600">{c.adherence}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant={statusBadge[c.status].variant}>{statusBadge[c.status].label}</Badge>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.success(`Opening WhatsApp chat with ${c.name}`); }}
                      className="p-2 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                      title="Message on WhatsApp"
                    >
                      <MessageCircle size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Filter size={28} className="mx-auto text-gray-200 mb-2" />
            <p className="text-sm text-gray-400">No customers match your search</p>
          </div>
        )}
      </Card>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Customer Profile" maxWidth="max-w-lg">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={selected.name} size="lg" />
              <div className="flex-1">
                <p className="text-lg font-bold text-gray-900">{selected.name}</p>
                <p className="text-[13px] text-gray-400">{selected.id} · {selected.age} yrs · {selected.gender}</p>
              </div>
              <Badge variant={statusBadge[selected.status].variant}>{statusBadge[selected.status].label}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Info icon={Phone} label="Phone" value={selected.phone} />
              <Info icon={MapPin} label="City" value={selected.city} />
              <Info icon={Activity} label="Conditions" value={selected.conditions} full />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Metric icon={ShoppingBag} label="Orders" value={selected.orders} />
              <Metric icon={TrendingUp} label="Spent" value={inr(selected.spent)} />
              <Metric icon={Activity} label="Adherence" value={`${selected.adherence}%`} />
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-[13px] text-gray-500">
              Customer since <span className="font-semibold text-gray-700">{formatDate(selected.joined)}</span>.
              Last order <span className="font-semibold text-gray-700">{relativeDay(selected.lastOrder)}</span>.
            </div>

            <div className="flex gap-3">
              <Button className="flex-1" onClick={() => { toast.success('WhatsApp chat opened'); }}>
                <MessageCircle size={16} /> Message
              </Button>
              <Button variant="secondary" className="flex-1" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Info({ icon: Icon, label, value, full }) {
  return (
    <div className={`bg-gray-50 rounded-xl px-3.5 py-2.5 ${full ? 'col-span-2' : ''}`}>
      <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1.5 mb-0.5">
        <Icon size={11} /> {label}
      </p>
      <p className="text-[13px] font-semibold text-gray-800">{value}</p>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="bg-primary-50/50 border border-primary-100 rounded-xl px-3 py-3 text-center">
      <Icon size={15} className="text-primary-600 mx-auto mb-1" />
      <p className="text-base font-extrabold text-gray-900">{value}</p>
      <p className="text-[11px] text-gray-400 font-medium">{label}</p>
    </div>
  );
}
