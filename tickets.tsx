
import Layout from '../components/Layout';
import { useEffect, useState } from 'react';

export default function Tickets() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [form, setForm] = useState({ clientId: '', title: '', description: '', priority: 'MEDIUM', dueDate: '', tags: '' });

  useEffect(() => { fetch('/api/tickets').then(r => r.json()).then(setTickets); }, []);

  async function createTicket() {
    const body = { ...form, tags: form.tags ? form.tags.split(',').map(s => s.trim()) : [] };
    const res = await fetch('/api/tickets', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) {
      const t = await res.json();
      setTickets([t, ...tickets]);
      alert('Ticket created');
    } else {
      alert('Failed to create ticket');
    }
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow p-5">
          <h3 className="text-lg font-semibold mb-3">Raise a Ticket</h3>
          <div className="grid gap-3">
            <input className="border rounded-xl px-3 py-2" placeholder="Client ID" value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })} />
            <input className="border rounded-xl px-3 py-2" placeholder="Short title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <textarea className="border rounded-xl px-3 py-2" rows={4} placeholder="Describe the request" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            <div className="grid grid-cols-3 gap-3">
              <select className="border rounded-xl px-3 py-2" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
              <input type="date" className="border rounded-xl px-3 py-2" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
              <input className="border rounded-xl px-3 py-2" placeholder="Tags, comma separated" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
            </div>
            <button className="rounded-xl bg-black text-white px-3 py-2 text-sm" onClick={createTicket}>Submit</button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-5">
          <h3 className="text-lg font-semibold mb-3">Open Tickets</h3>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-gray-500 text-xs border-b">
              <th className="py-2">ID</th><th className="py-2">Title</th><th className="py-2">Priority</th><th className="py-2">Status</th><th className="py-2">Due</th>
            </tr></thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.id} className="border-b">
                  <td className="py-2">{t.id}</td>
                  <td className="py-2">{t.title}</td>
                  <td className="py-2">{t.priority}</td>
                  <td className="py-2">{t.status}</td>
                  <td className="py-2">{t.dueDate ? new Date(t.dueDate).toISOString().slice(0,10) : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
