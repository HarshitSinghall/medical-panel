import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Truck, Package, Clock, CheckCircle2, XCircle, MapPin,
  Phone, Bike, IndianRupee, ChevronRight,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';
import StatCard from '../components/ui/StatCard';
import { deliveries as seed } from '../data/mockData';
import { inr } from '../lib/utils';

const STAGES = ['pending', 'packed', 'out_for_delivery', 'delivered'];
const stageMeta = {
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
  packed: { label: 'Packed', variant: 'info', icon: Package },
  out_for_delivery: { label: 'Out for delivery', variant: 'primary', icon: Bike },
  delivered: { label: 'Delivered', variant: 'success', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', variant: 'danger', icon: XCircle },
};

const FILTERS = ['all', 'pending', 'packed', 'out_for_delivery', 'delivered', 'cancelled'];

export default function Deliveries() {
  const [orders, setOrders] = useState(seed);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = orders.filter((o) => filter === 'all' || o.status === filter);
  const active = orders.filter((o) => ['pending', 'packed', 'out_for_delivery'].includes(o.status)).length;
  const delivered = orders.filter((o) => o.status === 'delivered').length;
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.amount, 0);

  const advance = (id) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id || o.status === 'delivered' || o.status === 'cancelled') return o;
        const next = STAGES[STAGES.indexOf(o.status) + 1];
        return { ...o, status: next };
      })
    );
    toast.success('Order status updated — customer notified on WhatsApp');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Truck} label="Active orders" value={active} color="blue" />
        <StatCard icon={CheckCircle2} label="Delivered today" value={delivered} color="emerald" />
        <StatCard icon={Package} label="Total orders" value={orders.length} color="primary" />
        <StatCard icon={IndianRupee} label="Revenue" value={inr(revenue)} color="violet" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-1 bg-white rounded-xl border border-gray-200 p-1 overflow-x-auto w-fit max-w-full">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-2 rounded-lg text-[12px] font-semibold whitespace-nowrap capitalize transition-colors cursor-pointer ${
              filter === f ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {f === 'all' ? 'All' : stageMeta[f].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((o, i) => {
          const meta = stageMeta[o.status];
          return (
            <Card
              key={o.id}
              className="p-5 hover:shadow-md transition-all cursor-pointer row-in"
              style={{ animationDelay: `${i * 40}ms` }}
              onClick={() => setSelected(o)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar name={o.customer} />
                  <div>
                    <p className="font-semibold text-gray-900">{o.customer}</p>
                    <p className="text-[12px] text-gray-400">{o.id} · {o.items} item{o.items > 1 ? 's' : ''}</p>
                  </div>
                </div>
                <Badge variant={meta.variant}><meta.icon size={11} /> {meta.label}</Badge>
              </div>

              <p className="text-[12px] text-gray-500 flex items-start gap-1.5 mb-3">
                <MapPin size={13} className="text-gray-400 shrink-0 mt-0.5" /> {o.address}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="font-bold text-gray-900 flex items-center gap-0.5"><IndianRupee size={13} />{o.amount}</span>
                <span className="text-[12px] text-gray-400">{o.eta}</span>
                {o.status !== 'delivered' && o.status !== 'cancelled' ? (
                  <Button size="sm" onClick={(e) => { e.stopPropagation(); advance(o.id); }}>
                    Advance <ChevronRight size={13} />
                  </Button>
                ) : (
                  <span className="text-[12px] font-semibold text-gray-300">—</span>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order ${selected?.id || ''}`} maxWidth="max-w-lg">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Avatar name={selected.customer} size="lg" />
              <div className="flex-1">
                <p className="font-bold text-gray-900">{selected.customer}</p>
                <p className="text-[12px] text-gray-400 flex items-center gap-1"><Phone size={11} /> {selected.phone}</p>
              </div>
              <Badge variant={stageMeta[selected.status].variant}>{stageMeta[selected.status].label}</Badge>
            </div>

            {/* Progress tracker */}
            {selected.status !== 'cancelled' && (
              <div className="flex items-center">
                {STAGES.map((st, idx) => {
                  const done = STAGES.indexOf(selected.status) >= idx;
                  return (
                    <div key={st} className="flex items-center flex-1 last:flex-none">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        {(() => { const I = stageMeta[st].icon; return <I size={14} />; })()}
                      </div>
                      {idx < STAGES.length - 1 && (
                        <div className={`h-1 flex-1 mx-1 rounded-full ${STAGES.indexOf(selected.status) > idx ? 'bg-primary-600' : 'bg-gray-100'}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-[13px]">
              <Row label="Address" value={selected.address} />
              <Row label="Items" value={`${selected.items}`} />
              <Row label="Amount" value={inr(selected.amount)} />
              <Row label="Payment" value={selected.payment} />
              <Row label="Rider" value={selected.rider || 'Not assigned'} />
              <Row label="ETA" value={selected.eta} />
            </div>

            {selected.status !== 'delivered' && selected.status !== 'cancelled' && (
              <Button className="w-full" onClick={() => { advance(selected.id); setSelected(null); }}>
                <Truck size={15} /> Advance to next stage
              </Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-gray-400 shrink-0">{label}</span>
      <span className="font-semibold text-gray-700 text-right">{value}</span>
    </div>
  );
}
