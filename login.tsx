
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';

export default function Login() {
  const [email, setEmail] = useState('admin@youragency.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="bg-white p-6 rounded-2xl shadow w-full max-w-sm">
        <h1 className="text-xl font-semibold mb-2">Sign in</h1>
        <p className="text-sm text-gray-600 mb-4">Use the seeded admin to start.</p>
        <label className="text-sm">Email</label>
        <input className="w-full border rounded-xl px-3 py-2 mb-3" value={email} onChange={e => setEmail(e.target.value)} />
        <label className="text-sm">Password</label>
        <input type="password" className="w-full border rounded-xl px-3 py-2 mb-4" value={password} onChange={e => setPassword(e.target.value)} />
        <button
          className="w-full rounded-xl bg-black text-white py-2"
          onClick={async () => {
            setLoading(true);
            const res = await signIn('credentials', { redirect: false, email, password });
            setLoading(false);
            if (res?.ok) router.push('/');
            else alert('Login failed');
          }}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </div>
    </div>
  );
}
