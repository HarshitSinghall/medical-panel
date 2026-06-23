import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  Search, Plus, Pill, Package, AlertTriangle, Pencil, IndianRupee,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import StatCard from '../components/ui/StatCard';
import { medicines as seed } from '../data/mockData';
import { inr } from '../lib/utils';

const LOW_STOCK = 20;

const catColor = {
  Diabetes: 'info', Cardiac: 'danger', Thyroid: 'violet',
  Respiratory: 'primary', Supplements: 'success',
};

export default function Medicines() {
  const [list, setList] = useState(seed);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const filtered = useMemo(
    () =>
      list.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.salt.toLowerCase().includes(query.toLowerCase()) ||
          m.category.toLowerCase().includes(query.toLowerCase())
      ),
    [list, query]
  );

  const lowStock = list.filter((m) => m.stock <= LOW_STOCK).length;
  const totalValue = list.reduce((s, m) => s + m.stock * m.price, 0);

  const openEdit = (m) => { setEditing(m); setForm({ ...m }); };
  const save = () => {
    setList((prev) => prev.map((m) => (m.id === editing.id ? { ...form, stock: Number(form.stock), price: Number(form.price) } : m)));
    setEditing(null);
    toast.success('Medicine updated');
  };

  const inputCls = 'w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all';

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Pill} label="Medicines" value={list.length} color="primary" />
        <StatCard icon={AlertTriangle} label="Low stock" value={lowStock} color="amber" />
        <StatCard icon={Package} label="Units in stock" value={list.reduce((s, m) => s + m.stock, 0)} color="blue" />
        <StatCard icon={IndianRupee} label="Stock value" value={inr(totalValue)} color="violet" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2.5 border border-gray-200 flex-1 max-w-md">
          <Search size={16} className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicine, salt or category…"
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
          />
        </div>
        <Button onClick={() => toast.success('Add-medicine form would open here')}>
          <Plus size={16} /> Add medicine
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-left">
                <th className="px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Medicine</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Manufacturer</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Stock</th>
                <th className="px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((m, i) => (
                <tr key={m.id} className="hover:bg-primary-50/30 transition-colors row-in" style={{ animationDelay: `${i * 30}ms` }}>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                        <Pill size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{m.name}</p>
                        <p className="text-[12px] text-gray-400">{m.salt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <Badge variant={catColor[m.category] || 'neutral'}>{m.category}</Badge>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-gray-500 text-[13px]">{m.manufacturer}</td>
                  <td className="px-4 py-3.5">
                    <span className={`font-semibold ${m.stock <= LOW_STOCK ? 'text-red-600' : 'text-gray-700'}`}>{m.stock}</span>
                    {m.stock <= LOW_STOCK && (
                      <span className="ml-1.5 text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">LOW</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-gray-700">{inr(m.price)}</td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      onClick={() => openEdit(m)}
                      className="p-2 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-16">No medicines match your search</p>
        )}
      </Card>

      {/* Edit modal */}
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Medicine">
        {editing && (
          <div className="space-y-4">
            <Field label="Medicine name">
              <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field label="Salt / composition">
              <input className={inputCls} value={form.salt} onChange={(e) => setForm({ ...form, salt: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Category">
                <input className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </Field>
              <Field label="Manufacturer">
                <input className={inputCls} value={form.manufacturer} onChange={(e) => setForm({ ...form, manufacturer: e.target.value })} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Stock (units)">
                <input type="number" className={inputCls} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              </Field>
              <Field label="Price (₹)">
                <input type="number" className={inputCls} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </Field>
            </div>
            <div className="flex gap-3 pt-1">
              <Button className="flex-1" onClick={save}>Save changes</Button>
              <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
