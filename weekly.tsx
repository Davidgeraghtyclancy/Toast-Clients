
import Layout from '../components/Layout';
import { useState } from 'react';

export default function WeeklyReport() {
  const [to, setTo] = useState('client@example.com');
  const [subject, setSubject] = useState('Weekly update');
  const [wins, setWins] = useState('');
  const [nextWeek, setNextWeek] = useState('');
  const [risks, setRisks] = useState('');
  const [links, setLinks] = useState('');

  async function send() {
    const res = await fetch('/api/reports/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, wins, nextWeek, risks, links })
    });
    if (res.ok) alert('Sent');
    else {
      const j = await res.json().catch(() => ({}));
      alert('Failed to send ' + (j.error || ''));
    }
  }

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow p-5">
        <h3 className="text-lg font-semibold mb-3">This week at a glance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-gray-500 mb-1">Wins</p>
            <textarea className="border rounded-xl px-3 py-2 w-full" rows={5} value={wins} onChange={e => setWins(e.target.value)} />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Next week</p>
            <textarea className="border rounded-xl px-3 py-2 w-full" rows={5} value={nextWeek} onChange={e => setNextWeek(e.target.value)} />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Risks or blockers</p>
            <textarea className="border rounded-xl px-3 py-2 w-full" rows={4} value={risks} onChange={e => setRisks(e.target.value)} />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Links</p>
            <textarea className="border rounded-xl px-3 py-2 w-full" rows={4} value={links} onChange={e => setLinks(e.target.value)} />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="border rounded-xl px-3 py-2" placeholder="Recipient email" value={to} onChange={e => setTo(e.target.value)} />
          <input className="border rounded-xl px-3 py-2" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
          <button className="rounded-xl border px-3 py-2" onClick={send}>Send to Client</button>
        </div>
      </div>
    </Layout>
  );
}
