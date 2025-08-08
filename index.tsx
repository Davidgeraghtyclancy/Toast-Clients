
import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      <div className="grid gap-4">
        <h2 className="text-lg font-semibold">Welcome</h2>
        <p className="text-sm text-gray-600">Choose a section to start.</p>
        <div className="flex gap-2">
          {['tickets','priorities','progress','weekly','assets','newsletters','pr'].map(t => (
            <Link key={t} className="rounded-xl border px-3 py-2 text-sm" href={`/${t}`}>{t}</Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
