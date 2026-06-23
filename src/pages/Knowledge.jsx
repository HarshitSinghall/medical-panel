import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  BookOpen, Plus, Pencil, Trash2, Bot, Clock, Search,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import { knowledgeArticles as seed } from '../data/mockData';
import { relativeDay } from '../lib/utils';

const catColor = {
  General: 'info', Policy: 'violet', Delivery: 'primary',
  Service: 'success',
};

const blank = { title: '', category: 'General', content: '' };

export default function Knowledge() {
  const [articles, setArticles] = useState(seed);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // article object or 'new'
  const [form, setForm] = useState(blank);

  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.content.toLowerCase().includes(query.toLowerCase())
  );

  const openNew = () => { setForm(blank); setEditing('new'); };
  const openEdit = (a) => { setForm({ ...a }); setEditing(a); };

  const save = () => {
    if (!form.title.trim()) return toast.error('Title is required');
    const today = new Date().toISOString().slice(0, 10);
    if (editing === 'new') {
      setArticles((prev) => [{ ...form, id: `KB-${String(prev.length + 1).padStart(3, '0')}`, updatedAt: today }, ...prev]);
      toast.success('Article added — chatbot knowledge updated');
    } else {
      setArticles((prev) => prev.map((a) => (a.id === editing.id ? { ...form, updatedAt: today } : a)));
      toast.success('Article saved — chatbot knowledge updated');
    }
    setEditing(null);
  };

  const remove = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    toast('Article removed', { icon: '🗑️' });
  };

  const inputCls = 'w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all';

  return (
    <div className="space-y-5">
      {/* Info banner */}
      <Card className="p-5 flex items-center gap-4 bg-gradient-to-r from-primary-50/60 to-transparent">
        <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
          <Bot size={20} className="text-primary-700" />
        </div>
        <p className="text-[13px] text-gray-600 leading-relaxed">
          Everything here is what your <span className="font-semibold text-gray-900">Customer Query Bot</span> uses to answer
          customers on WhatsApp. Edits go live instantly.
        </p>
      </Card>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2.5 border border-gray-200 flex-1 max-w-md">
          <Search size={16} className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
          />
        </div>
        <Button onClick={openNew}><Plus size={16} /> Add article</Button>
      </div>

      {/* Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((a, i) => (
          <Card key={a.id} className="p-5 group hover:shadow-md transition-all row-in" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                  <BookOpen size={15} className="text-primary-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-tight">{a.title}</p>
                  <Badge variant={catColor[a.category] || 'neutral'} className="mt-1">{a.category}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 cursor-pointer" title="Edit">
                  <Pencil size={14} />
                </button>
                <button onClick={() => remove(a.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 cursor-pointer" title="Delete">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2 mt-2">{a.content}</p>
            <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-3 pt-3 border-t border-gray-100">
              <Clock size={11} /> Updated {relativeDay(a.updatedAt)}
            </p>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-gray-400 py-16">No articles found</p>
      )}

      {/* Editor */}
      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add Article' : 'Edit Article'}
        maxWidth="max-w-lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Title</label>
            <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Delivery Information" />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Category</label>
            <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['General', 'Policy', 'Delivery', 'Service'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Content</label>
            <textarea
              rows={5}
              className={`${inputCls} resize-none`}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="What should the chatbot say about this topic?"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button className="flex-1" onClick={save}>Save & sync to bot</Button>
            <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
