
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center font-bold">AG</div>
            <div>
              <h1 className="text-xl font-semibold leading-tight">Agency Client Hub</h1>
              <p className="text-xs text-gray-500 -mt-0.5">Client, Sport London Group</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Link className="rounded-xl border px-3 py-2" href="/profile">Profile</Link>
          </div>
        </div>
        <nav className="mx-auto max-w-6xl px-4 pb-3 flex gap-2 overflow-x-auto text-sm">
          {['tickets','priorities','progress','weekly','assets','newsletters','pr'].map(t => (
            <Link key={t} href={`/${t}`} className="px-4 py-2 rounded-2xl border bg-white hover:shadow">{t.replace(/^(.)/, c => c.toUpperCase())}</Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">{children}</main>
      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-gray-500">© 2025 Your Agency, Client Hub MVP</div>
      </footer>
    </div>
  );
}
